<?php

namespace App\Http\Controllers;

use App\Models\Categoria;
use App\Models\Produto;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    /**
     * Painel inicial: números do estoque e produtos sem estoque.
     *
     * Este controller tem um método só (__invoke), porque a rota faz uma única coisa.
     */
    public function __invoke(): Response
    {
        $total = Produto::count();
        $ativos = Produto::where('ativo', true)->count();
        $semEstoque = Produto::where('estoque', 0)->count();

        // SUM(preco * estoque) calculado pelo próprio MySQL
        $valorEmEstoque = (float) Produto::sum(DB::raw('preco * estoque'));

        // Cada categoria com a quantidade de produtos (vira o campo produtos_count)
        $categorias = Categoria::withCount('produtos')->orderBy('nome')->get();

        // Os 5 primeiros produtos com estoque zerado (para repor)
        $produtosSemEstoque = Produto::with('categoria:id,nome')
            ->where('estoque', 0)
            ->orderBy('nome')
            ->limit(5)
            ->get();

        return Inertia::render('dashboard', [
            'resumo' => [
                'total' => $total,
                'ativos' => $ativos,
                'sem_estoque' => $semEstoque,
                'valor_em_estoque' => $valorEmEstoque,
            ],
            'categorias' => $categorias,
            'produtos_sem_estoque' => $produtosSemEstoque,
        ]);
    }
}
