<?php

namespace App\Http\Requests;

use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class ProdutoRequest extends FormRequest
{
    /**
     * Quem pode enviar este formulário.
     * O middleware 'auth' das rotas já barra visitantes; regras por usuário ficam para a Policy (Etapa 7).
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Ajusta os dados ANTES de validar.
     * Checkbox desmarcado não é enviado pelo navegador: sem isto, 'ativo' nunca viraria false.
     */
    protected function prepareForValidation(): void
    {
        $this->merge([
            'ativo' => $this->boolean('ativo'),
        ]);
    }

    /**
     * Regras de validação (as mesmas para cadastrar e editar).
     *
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'categoria_id' => ['required', 'integer', 'exists:categorias,id'],
            'nome' => ['required', 'string', 'max:120'],
            'sku' => [
                'required',
                'string',
                'max:30',
                // na edição, ignora o próprio produto; no cadastro, route('produto') é null e nada é ignorado
                Rule::unique('produtos', 'sku')->ignore($this->route('produto')),
            ],
            'descricao' => ['nullable', 'string', 'max:1000'],
            'preco' => ['required', 'numeric', 'min:0', 'max:99999999.99'],
            'estoque' => ['required', 'integer', 'min:0'],
            'ativo' => ['boolean'],
        ];
    }

    /**
     * Nome amigável de cada campo, usado no :attribute das mensagens.
     *
     * @return array<string, string>
     */
    public function attributes(): array
    {
        return [
            'categoria_id' => 'categoria',
            'nome' => 'nome',
            'sku' => 'SKU',
            'descricao' => 'descrição',
            'preco' => 'preço',
            'estoque' => 'estoque',
        ];
    }

    /**
     * Mensagens em português.
     * 'regra' vale para todos os campos; 'campo.regra' vale só para aquele campo.
     *
     * @return array<string, string>
     */
    public function messages(): array
    {
        return [
            'required' => 'O campo :attribute é obrigatório.',
            'categoria_id.exists' => 'Selecione uma categoria válida.',
            'max' => 'O campo :attribute deve ter no máximo :max caracteres.',
            'sku.unique' => 'Já existe um produto com este SKU.',
            'preco.numeric' => 'O preço deve ser um número.',
            'preco.min' => 'O preço não pode ser negativo.',
            'preco.max' => 'O preço deve ser no máximo :max.',
            'estoque.integer' => 'O estoque deve ser um número inteiro.',
            'estoque.min' => 'O estoque não pode ser negativo.',
        ];
    }
}
