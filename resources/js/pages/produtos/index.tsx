import { Form, Head, Link } from '@inertiajs/react';
import { Pencil, Plus, Search } from 'lucide-react';
import Paginacao from '@/components/paginacao';
import ExcluirProduto from '@/components/produtos/excluir-produto';
import ProdutoStatus from '@/components/produtos/produto-status';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { formatarPreco } from '@/lib/formatar';
import { create, edit, index, show } from '@/routes/produtos';
import type { Categoria, Paginado, Produto } from '@/types';

type Props = {
    produtos: Paginado<Produto>;
    categorias: Categoria[];
    filtros: {
        busca: string;
        categoria_id: number; // 0 = todas
    };
};

export default function ProdutosIndex({
    produtos,
    categorias,
    filtros,
}: Props) {
    const temFiltro = filtros.busca !== '' || filtros.categoria_id > 0;

    return (
        <>
            <Head title="Produtos" />

            <div className="flex flex-col gap-6 p-4">
                {/* Cabeçalho: título + botão de cadastro */}
                <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-semibold">Produtos</h1>
                        <p className="text-sm text-muted-foreground">
                            Cadastre, edite e acompanhe o estoque da loja
                        </p>
                    </div>

                    <Button asChild>
                        <Link href={create()}>
                            <Plus /> Novo produto
                        </Link>
                    </Button>
                </div>

                {/* Filtros: formulário GET → /produtos?busca=...&categoria_id=... */}
                <Form
                    {...index.form()}
                    className="flex flex-col gap-2 sm:flex-row"
                >
                    {({ processing }) => (
                        <>
                            <Input
                                name="busca"
                                defaultValue={filtros.busca}
                                placeholder="Buscar por nome..."
                                className="sm:max-w-xs"
                            />

                            <select
                                name="categoria_id"
                                defaultValue={filtros.categoria_id}
                                aria-label="Filtrar por categoria"
                                className="h-9 rounded-md border border-input bg-background px-3 text-sm shadow-xs"
                            >
                                <option value="0">Todas as categorias</option>
                                {categorias.map((categoria) => (
                                    <option
                                        key={categoria.id}
                                        value={categoria.id}
                                    >
                                        {categoria.nome}
                                    </option>
                                ))}
                            </select>

                            <div className="flex gap-2">
                                <Button
                                    type="submit"
                                    variant="secondary"
                                    disabled={processing}
                                >
                                    <Search /> Buscar
                                </Button>

                                {temFiltro && (
                                    <Button variant="ghost" asChild>
                                        <Link href={index()}>Limpar</Link>
                                    </Button>
                                )}
                            </div>
                        </>
                    )}
                </Form>

                {produtos.data.length === 0 && (
                    <p className="rounded-xl border border-dashed p-8 text-center text-muted-foreground">
                        Nenhum produto encontrado.
                    </p>
                )}

                {/* Celular: um card por produto (some a partir de md) */}
                {produtos.data.length > 0 && (
                    <div className="grid gap-3 md:hidden">
                        {produtos.data.map((produto) => (
                            <div
                                key={produto.id}
                                className="flex flex-col gap-3 rounded-xl border p-4"
                            >
                                <div className="flex items-start justify-between gap-2">
                                    <div>
                                        <Link
                                            href={show(produto)}
                                            className="font-medium hover:underline"
                                        >
                                            {produto.nome}
                                        </Link>
                                        <p className="text-xs text-muted-foreground">
                                            {produto.categoria?.nome} ·{' '}
                                            <span className="font-mono">
                                                {produto.sku}
                                            </span>
                                        </p>
                                    </div>
                                    <ProdutoStatus ativo={produto.ativo} />
                                </div>

                                <div className="flex justify-between text-sm">
                                    <span>{formatarPreco(produto.preco)}</span>
                                    <span
                                        className={
                                            produto.estoque === 0
                                                ? 'font-medium text-red-600'
                                                : ''
                                        }
                                    >
                                        Estoque: {produto.estoque}
                                    </span>
                                </div>

                                <div className="flex justify-end gap-2">
                                    <Button variant="outline" size="sm" asChild>
                                        <Link href={edit(produto)}>
                                            <Pencil /> Editar
                                        </Link>
                                    </Button>
                                    <ExcluirProduto produto={produto} />
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {/* Computador: tabela (escondida no celular) */}
                {produtos.data.length > 0 && (
                    <div className="hidden overflow-x-auto rounded-xl border md:block">
                        <table className="w-full text-sm">
                            <thead className="bg-muted/50 text-left">
                                <tr>
                                    <th className="p-3 font-medium">Nome</th>
                                    <th className="p-3 font-medium">
                                        Categoria
                                    </th>
                                    <th className="p-3 font-medium">SKU</th>
                                    <th className="p-3 text-right font-medium">
                                        Preço
                                    </th>
                                    <th className="p-3 text-right font-medium">
                                        Estoque
                                    </th>
                                    <th className="p-3 font-medium">Status</th>
                                    <th className="p-3 text-right font-medium">
                                        Ações
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {produtos.data.map((produto) => (
                                    <tr
                                        key={produto.id}
                                        className="border-t hover:bg-muted/30"
                                    >
                                        <td className="p-3">
                                            <Link
                                                href={show(produto)}
                                                className="font-medium hover:underline"
                                            >
                                                {produto.nome}
                                            </Link>
                                        </td>
                                        <td className="p-3">
                                            {produto.categoria?.nome}
                                        </td>
                                        <td className="p-3 font-mono text-xs">
                                            {produto.sku}
                                        </td>
                                        <td className="p-3 text-right">
                                            {formatarPreco(produto.preco)}
                                        </td>
                                        <td
                                            className={
                                                produto.estoque === 0
                                                    ? 'p-3 text-right font-medium text-red-600'
                                                    : 'p-3 text-right'
                                            }
                                        >
                                            {produto.estoque}
                                        </td>
                                        <td className="p-3">
                                            <ProdutoStatus
                                                ativo={produto.ativo}
                                            />
                                        </td>
                                        <td className="p-3">
                                            <div className="flex justify-end gap-2">
                                                <Button
                                                    variant="outline"
                                                    size="sm"
                                                    asChild
                                                >
                                                    <Link href={edit(produto)}>
                                                        <Pencil /> Editar
                                                    </Link>
                                                </Button>
                                                <ExcluirProduto
                                                    produto={produto}
                                                />
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}

                <Paginacao paginacao={produtos} />
            </div>
        </>
    );
}

ProdutosIndex.layout = {
    breadcrumbs: [
        {
            title: 'Produtos',
            href: index(),
        },
    ],
};
