import { Form, Link } from '@inertiajs/react';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { Spinner } from '@/components/ui/spinner';
import { index, store, update } from '@/routes/produtos';
import type { Categoria, Produto } from '@/types';

type ProdutoFormProps = {
    categorias: Categoria[];
    produto?: Produto; // sem produto = cadastro; com produto = edição
};

export default function ProdutoForm({ categorias, produto }: ProdutoFormProps) {
    const editando = produto !== undefined;

    return (
        <Form
            {...(editando ? update.form(produto) : store.form())}
            options={{ preserveScroll: true }}
            className="grid max-w-3xl gap-6 md:grid-cols-2"
        >
            {({ errors, processing }) => (
                <>
                    <div className="grid gap-2 md:col-span-2">
                        <Label htmlFor="nome">Nome</Label>
                        <Input
                            id="nome"
                            name="nome"
                            defaultValue={produto?.nome}
                            placeholder="Ex.: Coca-Cola 2L"
                            aria-invalid={errors.nome ? true : undefined}
                        />
                        <InputError message={errors.nome} />
                    </div>

                    <div className="grid gap-2">
                        <Label htmlFor="sku">SKU</Label>
                        <Input
                            id="sku"
                            name="sku"
                            defaultValue={produto?.sku}
                            placeholder="Ex.: BEB-001"
                            aria-invalid={errors.sku ? true : undefined}
                        />
                        <InputError message={errors.sku} />
                    </div>

                    <div className="grid gap-2">
                        <Label htmlFor="categoria_id">Categoria</Label>
                        <Select
                            name="categoria_id"
                            defaultValue={
                                produto
                                    ? String(produto.categoria_id)
                                    : undefined
                            }
                        >
                            <SelectTrigger
                                id="categoria_id"
                                className="w-full"
                                aria-invalid={
                                    errors.categoria_id ? true : undefined
                                }
                            >
                                <SelectValue placeholder="Selecione..." />
                            </SelectTrigger>
                            <SelectContent>
                                {categorias.map((categoria) => (
                                    <SelectItem
                                        key={categoria.id}
                                        value={String(categoria.id)}
                                    >
                                        {categoria.nome}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                        <InputError message={errors.categoria_id} />
                    </div>

                    <div className="grid gap-2">
                        <Label htmlFor="preco">Preço (R$)</Label>
                        <Input
                            id="preco"
                            name="preco"
                            type="number"
                            step="0.01"
                            min="0"
                            defaultValue={produto?.preco}
                            placeholder="0,00"
                            aria-invalid={errors.preco ? true : undefined}
                        />
                        <InputError message={errors.preco} />
                    </div>

                    <div className="grid gap-2">
                        <Label htmlFor="estoque">Estoque</Label>
                        <Input
                            id="estoque"
                            name="estoque"
                            type="number"
                            step="1"
                            min="0"
                            defaultValue={produto?.estoque ?? 0}
                            aria-invalid={errors.estoque ? true : undefined}
                        />
                        <InputError message={errors.estoque} />
                    </div>

                    <div className="grid gap-2 md:col-span-2">
                        <Label htmlFor="descricao">Descrição (opcional)</Label>
                        <textarea
                            id="descricao"
                            name="descricao"
                            rows={4}
                            defaultValue={produto?.descricao ?? ''}
                            aria-invalid={errors.descricao ? true : undefined}
                            className="rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-xs outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 aria-invalid:border-destructive"
                        />
                        <InputError message={errors.descricao} />
                    </div>

                    <div className="flex items-center gap-2 md:col-span-2">
                        <Checkbox
                            id="ativo"
                            name="ativo"
                            value="1"
                            defaultChecked={produto?.ativo ?? true}
                        />
                        <Label htmlFor="ativo">
                            Produto ativo (aparece para venda)
                        </Label>
                    </div>

                    <div className="flex gap-2 md:col-span-2">
                        <Button type="submit" disabled={processing}>
                            {processing && <Spinner />}
                            {editando
                                ? 'Salvar alterações'
                                : 'Cadastrar produto'}
                        </Button>
                        <Button variant="ghost" asChild>
                            <Link href={index()}>Cancelar</Link>
                        </Button>
                    </div>
                </>
            )}
        </Form>
    );
}
