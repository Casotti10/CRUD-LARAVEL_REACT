import { Link } from '@inertiajs/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { Paginado } from '@/types';

type PaginacaoProps = {
    paginacao: Paginado<unknown>;
};

export default function Paginacao({ paginacao }: PaginacaoProps) {
    if (paginacao.total === 0) {
        return null;
    }

    return (
        <nav className="flex flex-col items-center justify-between gap-3 sm:flex-row">
            <p className="text-sm text-muted-foreground">
                Mostrando {paginacao.from} a {paginacao.to} de {paginacao.total}{' '}
                resultados
            </p>

            <div className="flex items-center gap-2">
                {paginacao.prev_page_url ? (
                    <Button variant="outline" size="sm" asChild>
                        <Link href={paginacao.prev_page_url}>
                            <ChevronLeft /> Anterior
                        </Link>
                    </Button>
                ) : (
                    <Button variant="outline" size="sm" disabled>
                        <ChevronLeft /> Anterior
                    </Button>
                )}

                <span className="text-sm">
                    Página {paginacao.current_page} de {paginacao.last_page}
                </span>

                {paginacao.next_page_url ? (
                    <Button variant="outline" size="sm" asChild>
                        <Link href={paginacao.next_page_url}>
                            Próxima <ChevronRight />
                        </Link>
                    </Button>
                ) : (
                    <Button variant="outline" size="sm" disabled>
                        Próxima <ChevronRight />
                    </Button>
                )}
            </div>
        </nav>
    );
}
