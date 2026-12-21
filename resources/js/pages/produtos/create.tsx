import { Head } from '@inertiajs/react';
import ProdutoForm from '@/components/produtos/produto-form';
import { create, index } from '@/routes/produtos';
import type { Categoria } from '@/types';

type Props = {
    categorias: Categoria[];
};

export default function ProdutosCreate({ categorias }: Props) {
    return (
        <>
            <Head title="Novo produto" />

            <div className="flex flex-col gap-6 p-4">
                <h1 className="text-2xl font-semibold">Novo produto</h1>

                <ProdutoForm categorias={categorias} />
            </div>
        </>
    );
}

ProdutosCreate.layout = {
    breadcrumbs: [
        { title: 'Produtos', href: index() },
        { title: 'Novo', href: create() },
    ],
};
