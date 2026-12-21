<?php

namespace App\Http\Controllers;

use App\Http\Requests\ProdutoRequest;
use App\Models\Categoria;
use App\Models\Produto;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class ProdutoController extends Controller
{
    /**
     * Lista os produtos, com busca por nome, filtro por categoria e paginação.
     */
    public function index(Request $request): Response
    {
        // Lê os filtros da URL: /produtos?busca=coca&categoria_id=2
        $busca = $request->string('busca')->trim()->toString();
        $categoriaId = $request->integer('categoria_id'); // vazio vira 0 (= todas as categorias)

        // Começa a consulta (ainda não executa nada no banco)
        $query = Produto::query()->with('categoria:id,nome');

        if ($busca !== '') {
            $query->where('nome', 'like', "%{$busca}%");
        }

        if ($categoriaId > 0) {
            $query->where('categoria_id', $categoriaId);
        }

        // Só aqui o SQL é executado: 10 por página, mais novos primeiro
        $produtos = $query->latest('id')->paginate(10)->withQueryString();

        return Inertia::render('produtos/index', [
            'produtos' => $produtos,
            'categorias' => $this->categorias(),
            'filtros' => [
                'busca' => $busca,
                'categoria_id' => $categoriaId,
            ],
        ]);
    }

    /**
     * Mostra o formulário de cadastro.
     */
    public function create(): Response
    {
        return Inertia::render('produtos/create', [
            'categorias' => $this->categorias(),
        ]);
    }

    /**
     * Valida e salva um produto novo.
     */
    public function store(ProdutoRequest $request): RedirectResponse
    {
        $produto = Produto::create($request->validated());

        Inertia::flash('toast', ['type' => 'success', 'message' => "Produto \"{$produto->nome}\" cadastrado."]);

        return to_route('produtos.index');
    }

    /**
     * Mostra os detalhes de um produto.
     */
    public function show(Produto $produto): Response
    {
        $produto->load('categoria:id,nome');

        return Inertia::render('produtos/show', [
            'produto' => $produto,
        ]);
    }

    /**
     * Mostra o formulário de edição.
     */
    public function edit(Produto $produto): Response
    {
        return Inertia::render('produtos/edit', [
            'produto' => $produto,
            'categorias' => $this->categorias(),
        ]);
    }

    /**
     * Valida e atualiza um produto existente.
     */
    public function update(ProdutoRequest $request, Produto $produto): RedirectResponse
    {
        $produto->update($request->validated());

        Inertia::flash('toast', ['type' => 'success', 'message' => "Produto \"{$produto->nome}\" atualizado."]);

        return to_route('produtos.show', $produto);
    }

    /**
     * Exclui um produto.
     */
    public function destroy(Produto $produto): RedirectResponse
    {
        $produto->delete();

        Inertia::flash('toast', ['type' => 'success', 'message' => "Produto \"{$produto->nome}\" excluído."]);

        return to_route('produtos.index');
    }

    /**
     * Categorias para os selects (só id e nome, em ordem alfabética).
     *
     * @return Collection<int, Categoria>
     */
    private function categorias(): Collection
    {
        return Categoria::query()->orderBy('nome')->get(['id', 'nome']);
    }
}
