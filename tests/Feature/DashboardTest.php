<?php

use App\Models\Categoria;
use App\Models\Produto;
use App\Models\User;
use Inertia\Testing\AssertableInertia as Assert;

test('guests are redirected to the login page', function () {
    $response = $this->get(route('dashboard'));
    $response->assertRedirect(route('login'));
});

test('authenticated users can visit the dashboard', function () {
    $user = User::factory()->create();
    $this->actingAs($user);

    $response = $this->get(route('dashboard'));
    $response->assertOk();
});

test('o painel mostra o resumo do estoque', function () {
    $this->withoutVite();

    $categoria = Categoria::create(['nome' => 'Bebidas']);
    Produto::factory()->for($categoria)->create(['preco' => '10.00', 'estoque' => 3, 'ativo' => true]);
    Produto::factory()->for($categoria)->create(['preco' => '5.50', 'estoque' => 0, 'ativo' => false]);

    $this->actingAs(User::factory()->create())
        ->get(route('dashboard'))
        ->assertInertia(fn (Assert $page) => $page
            ->component('dashboard')
            ->where('resumo.total', 2)
            ->where('resumo.ativos', 1)
            ->where('resumo.sem_estoque', 1)
            ->where('resumo.valor_em_estoque', 30) // 10,00 × 3 + 5,50 × 0
            ->where('categorias.0.produtos_count', 2)
            ->has('produtos_sem_estoque', 1)
        );
});
