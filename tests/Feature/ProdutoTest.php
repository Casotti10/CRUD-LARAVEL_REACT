<?php

use App\Models\Categoria;
use App\Models\Produto;
use App\Models\User;
use Inertia\Testing\AssertableInertia as Assert;

/*
| Testes do CRUD de produtos.
| Cada teste roda num banco SQLite em memória, zerado (RefreshDatabase no tests/Pest.php).
| Rodar só estes: php artisan test --filter=Produto
*/

beforeEach(function () {
    // As páginas React não precisam ser compiladas pelo Vite para testar o backend
    $this->withoutVite();

    $this->categoria = Categoria::create(['nome' => 'Bebidas']);
});

// Dados válidos de um produto; cada teste muda só o que precisa
function dadosDoProduto(int $categoriaId, array $mudancas = []): array
{
    $dados = [
        'categoria_id' => $categoriaId,
        'nome' => 'Coca-Cola 2L',
        'sku' => 'BEB-001',
        'descricao' => 'Refrigerante',
        'preco' => '11.99',
        'estoque' => 20,
        'ativo' => '1',
    ];

    return array_merge($dados, $mudancas);
}

test('visitante não logado é mandado para o login', function () {
    $this->get(route('produtos.index'))->assertRedirect(route('login'));
});

test('lista os produtos com paginação de 10 em 10', function () {
    Produto::factory()->count(15)->for($this->categoria)->create();

    $this->actingAs(User::factory()->create())
        ->get(route('produtos.index'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('produtos/index')
            ->has('produtos.data', 10)
            ->where('produtos.total', 15)
            ->has('produtos.data.0.categoria')
        );
});

test('busca por nome e filtra por categoria', function () {
    $doces = Categoria::create(['nome' => 'Doces']);
    Produto::factory()->for($this->categoria)->create(['nome' => 'Coca-Cola 2L']);
    Produto::factory()->for($this->categoria)->create(['nome' => 'Guaraná 2L']);
    Produto::factory()->for($doces)->create(['nome' => 'Chocolate']);

    $usuario = User::factory()->create();

    $this->actingAs($usuario)
        ->get(route('produtos.index', ['busca' => 'coca']))
        ->assertInertia(fn (Assert $page) => $page
            ->has('produtos.data', 1)
            ->where('produtos.data.0.nome', 'Coca-Cola 2L')
            ->where('filtros.busca', 'coca')
        );

    $this->actingAs($usuario)
        ->get(route('produtos.index', ['categoria_id' => $doces->id]))
        ->assertInertia(fn (Assert $page) => $page
            ->has('produtos.data', 1)
            ->where('produtos.data.0.nome', 'Chocolate')
        );
});

test('cadastra um produto válido', function () {
    $this->actingAs(User::factory()->create())
        ->post(route('produtos.store'), dadosDoProduto($this->categoria->id))
        ->assertRedirect(route('produtos.index'))
        ->assertSessionHasNoErrors();

    $this->assertDatabaseHas('produtos', [
        'sku' => 'BEB-001',
        'nome' => 'Coca-Cola 2L',
        'ativo' => true,
    ]);
});

test('não cadastra com campos vazios e mostra erros em português', function () {
    $this->actingAs(User::factory()->create())
        ->post(route('produtos.store'), [])
        ->assertSessionHasErrors([
            'nome' => 'O campo nome é obrigatório.',
            'sku' => 'O campo SKU é obrigatório.',
            'categoria_id' => 'O campo categoria é obrigatório.',
            'preco' => 'O campo preço é obrigatório.',
        ]);

    expect(Produto::count())->toBe(0);
});

test('não aceita SKU repetido nem preço negativo', function () {
    Produto::factory()->for($this->categoria)->create(['sku' => 'BEB-001']);

    $this->actingAs(User::factory()->create())
        ->post(route('produtos.store'), dadosDoProduto($this->categoria->id, ['preco' => '-5']))
        ->assertSessionHasErrors([
            'sku' => 'Já existe um produto com este SKU.',
            'preco' => 'O preço não pode ser negativo.',
        ]);
});

test('mostra os detalhes e devolve 404 para produto que não existe', function () {
    $produto = Produto::factory()->for($this->categoria)->create();
    $usuario = User::factory()->create();

    $this->actingAs($usuario)
        ->get(route('produtos.show', $produto))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('produtos/show')
            ->where('produto.id', $produto->id)
            ->where('produto.categoria.nome', 'Bebidas')
        );

    $this->actingAs($usuario)->get('/produtos/99999')->assertNotFound();
});

test('edita mantendo o mesmo SKU e desmarca o ativo', function () {
    $produto = Produto::factory()->for($this->categoria)->create(['sku' => 'BEB-001', 'ativo' => true]);

    // Checkbox desmarcado: o campo "ativo" simplesmente não é enviado
    $dados = dadosDoProduto($this->categoria->id, ['nome' => 'Coca-Cola 600ml']);
    unset($dados['ativo']);

    $this->actingAs(User::factory()->create())
        ->put(route('produtos.update', $produto), $dados)
        ->assertRedirect(route('produtos.show', $produto))
        ->assertSessionHasNoErrors();

    $produto->refresh();

    expect($produto->nome)->toBe('Coca-Cola 600ml')
        ->and($produto->sku)->toBe('BEB-001')
        ->and($produto->ativo)->toBeFalse();
});

test('exclui um produto', function () {
    $produto = Produto::factory()->for($this->categoria)->create();

    $this->actingAs(User::factory()->create())
        ->delete(route('produtos.destroy', $produto))
        ->assertRedirect(route('produtos.index'));

    $this->assertDatabaseMissing('produtos', ['id' => $produto->id]);
});
