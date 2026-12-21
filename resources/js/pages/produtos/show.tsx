import { Head, Link } from '@inertiajs/react';
import { ArrowLeft, Pencil } from 'lucide-react';
import ExcluirProduto from '@/components/produtos/excluir-produto';
import ProdutoStatus from '@/components/produtos/produto-status';
import { Button } from '@/components/ui/button';
import { formatarPreco } from '@/lib/formatar';
import { edit, index, show } from '@/routes/produtos';
import type { Produto } from '@/types';

type Props = {
    produto: Produto;
};

export default function ProdutosShow({ produto }: Props) {
    return (
        <>
            <Head title={produto.nome} />

            <div className="flex max-w-3xl flex-col gap-6 p-4">
                <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-semibold">
                            {produto.nome}
                        </h1>
                        <p className="font-mono text-sm text-muted-foreground">
                            {produto.sku}
                        </p>
                    </div>

                    <div className="flex gap-2">
                        <Button variant="outline" asChild>
                            <Link href={edit(produto)}>
                                <Pencil /> Editar
                            </Link>
                        </Button>
                        <ExcluirProduto produto={produto} />
                    </div>
                </div>

                <dl className="grid gap-4 rounded-xl border p-6 sm:grid-cols-2">
                    <div>
                        <dt className="text-sm text-muted-foreground">
                            Categoria
                        </dt>
                        <dd className="font-medium">
                            {produto.categoria?.nome}
                        </dd>
                    </div>
                    <div>
                        <dt className="text-sm text-muted-foreground">
                            Status
                        </dt>
                        <dd>
                            <ProdutoStatus ativo={produto.ativo} />
                        </dd>
                    </div>
                    <div>
                        <dt className="text-sm text-muted-foreground">Preço</dt>
                        <dd className="font-medium">
                            {formatarPreco(produto.preco)}
                        </dd>
                    </div>
                    <div>
                        <dt className="text-sm text-muted-foreground">
                            Estoque
                        </dt>
                        <dd
                            className={
                                produto.estoque === 0
                                    ? 'font-medium text-red-600'
                                    : 'font-medium'
                            }
                        >
                            {produto.estoque} unidades
                        </dd>
                    </div>
                    <div className="sm:col-span-2">
                        <dt className="text-sm text-muted-foreground">
                            Descrição
                        </dt>
                        <dd>{produto.descricao ?? '—'}</dd>
                    </div>
                </dl>

                <Button variant="ghost" className="self-start" asChild>
                    <Link href={index()}>
                        <ArrowLeft /> Voltar para a lista
                    </Link>
                </Button>
            </div>
        </>
    );
}

// Função (e não objeto) porque o breadcrumb usa o nome do produto
ProdutosShow.layout = ({ produto }: Props) => ({
    breadcrumbs: [
        { title: 'Produtos', href: index() },
        { title: produto.nome, href: show(produto) },
    ],
});
