import { Badge } from '@/components/ui/badge';

type ProdutoStatusProps = {
    ativo: boolean;
};

// Etiqueta "Ativo" / "Inativo", usada na lista, nos cards do celular e nos detalhes
export default function ProdutoStatus({ ativo }: ProdutoStatusProps) {
    if (ativo) {
        return <Badge>Ativo</Badge>;
    }

    return <Badge variant="secondary">Inativo</Badge>;
}
