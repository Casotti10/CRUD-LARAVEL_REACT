import { Head } from '@inertiajs/react';
import ProdutoForm from '@/components/produtos/produto-form';
import { edit, index, show } from '@/routes/produtos';
import type { Categoria, Produto } from '@/types';

type Props = {
    produto: Produto;
    categorias: Categoria[];
};

export default function ProdutosEdit({ produto, categorias }: Props) {
    return (
        <>
            <Head title={`Editar ${produto.nome}`} />

            <div className="flex flex-col gap-6 p-4">
                <h1 className="text-2xl font-semibold">Editar produto</h1>

                <ProdutoForm categorias={categorias} produto={produto} />
            </div>
        </>
    );
}

// Função (e não objeto) porque o breadcrumb depende das props da página
ProdutosEdit.layout = ({ produto }: Props) => ({
    breadcrumbs: [
        { title: 'Produtos', href: index() },
        { title: produto.nome, href: show(produto) },
        { title: 'Editar', href: edit(produto) },
    ],
});
