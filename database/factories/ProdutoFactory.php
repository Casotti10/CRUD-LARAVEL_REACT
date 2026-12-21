<?php

namespace Database\Factories;

use App\Models\Produto;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Produto>
 */
class ProdutoFactory extends Factory
{
    public function definition(): array
    {
        return [
            // sentence(3, false) devolve sempre texto, já com maiúscula: "Lorem ipsum dolor." (o rtrim tira o ponto)
            'nome' => rtrim(fake()->sentence(3, false), '.'),
            'sku' => strtoupper(fake()->unique()->bothify('???-####')),
            'descricao' => fake()->optional()->sentence(),
            'preco' => fake()->randomFloat(2, 1, 500),
            'estoque' => fake()->numberBetween(0, 200),
            'ativo' => fake()->boolean(85),
        ];
    }
}
