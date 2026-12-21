import { Head, Link } from '@inertiajs/react';
import { CircleCheck, DollarSign, Package, PackageX } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { formatarPreco } from '@/lib/formatar';
import { dashboard } from '@/routes';
import { index, show } from '@/routes/produtos';
import type { Categoria, Produto } from '@/types';

type Props = {
    resumo: {
        total: number;
        ativos: number;
        sem_estoque: number;
        valor_em_estoque: number;
    };
    categorias: Categoria[];
    produtos_sem_estoque: Produto[];
};

export default function Dashboard({
    resumo,
    categorias,
    produtos_sem_estoque,
}: Props) {
    return (
        <>
            <Head title="Painel" />

            <div className="flex flex-col gap-6 p-4">
                <div>
                    <h1 className="text-2xl font-semibold">Painel</h1>
                    <p className="text-sm text-muted-foreground">
                        Resumo do estoque da loja
                    </p>
                </div>

                {/* 4 cartões: 1 coluna no celular, 2 no tablet, 4 no computador */}
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    <div className="rounded-xl border p-4">
                        <div className="flex items-center justify-between text-sm text-muted-foreground">
                            Produtos cadastrados <Package className="size-4" />
                        </div>
                        <p className="mt-2 text-3xl font-semibold">
                            {resumo.total}
                        </p>
                    </div>

                    <div className="rounded-xl border p-4">
                        <div className="flex items-center justify-between text-sm text-muted-foreground">
                            Ativos <CircleCheck className="size-4" />
                        </div>
                        <p className="mt-2 text-3xl font-semibold">
                            {resumo.ativos}
                        </p>
                    </div>

                    <div className="rounded-xl border p-4">
                        <div className="flex items-center justify-between text-sm text-muted-foreground">
                            Sem estoque <PackageX className="size-4" />
                        </div>
                        <p
                            className={
                                resumo.sem_estoque > 0
                                    ? 'mt-2 text-3xl font-semibold text-red-600'
                                    : 'mt-2 text-3xl font-semibold'
                            }
                        >
                            {resumo.sem_estoque}
                        </p>
                    </div>

                    <div className="rounded-xl border p-4">
                        <div className="flex items-center justify-between text-sm text-muted-foreground">
                            Valor em estoque <DollarSign className="size-4" />
                        </div>
                        <p className="mt-2 text-3xl font-semibold">
                            {formatarPreco(resumo.valor_em_estoque)}
                        </p>
                    </div>
                </div>

                <div className="grid gap-4 lg:grid-cols-2">
                    {/* Barras simples: largura = % dos produtos naquela categoria */}
                    <section className="rounded-xl border p-4">
                        <h2 className="mb-4 font-medium">
                            Produtos por categoria
                        </h2>

                        <ul className="flex flex-col gap-3">
                            {categorias.map((categoria) => {
                                const quantidade =
                                    categoria.produtos_count ?? 0;
                                const porcentagem =
                                    resumo.total > 0
                                        ? Math.round(
                                              (quantidade / resumo.total) * 100,
                                          )
                                        : 0;

                                return (
                                    <li key={categoria.id}>
                                        <div className="mb-1 flex justify-between text-sm">
                                            <span>{categoria.nome}</span>
                                            <span className="text-muted-foreground">
                                                {quantidade}
                                            </span>
                                        </div>
                                        <div className="h-2 rounded-full bg-muted">
                                            <div
                                                className="h-2 rounded-full bg-primary"
                                                style={{
                                                    width: `${porcentagem}%`,
                                                }}
                                            />
                                        </div>
                                    </li>
                                );
                            })}
                        </ul>
                    </section>

                    <section className="rounded-xl border p-4">
                        <h2 className="mb-4 font-medium">
                            Precisam de reposição
                        </h2>

                        {produtos_sem_estoque.length === 0 ? (
                            <p className="text-sm text-muted-foreground">
                                Nenhum produto com estoque zerado. 🎉
                            </p>
                        ) : (
                            <ul className="flex flex-col divide-y">
                                {produtos_sem_estoque.map((produto) => (
                                    <li
                                        key={produto.id}
                                        className="flex justify-between py-2 text-sm"
                                    >
                                        <Link
                                            href={show(produto)}
                                            className="font-medium hover:underline"
                                        >
                                            {produto.nome}
                                        </Link>
                                        <span className="text-muted-foreground">
                                            {produto.categoria?.nome}
                                        </span>
                                    </li>
                                ))}
                            </ul>
                        )}

                        <Button variant="outline" className="mt-4" asChild>
                            <Link href={index()}>Ver todos os produtos</Link>
                        </Button>
                    </section>
                </div>
            </div>
        </>
    );
}

Dashboard.layout = {
    breadcrumbs: [
        {
            title: 'Painel',
            href: dashboard(),
        },
    ],
};
