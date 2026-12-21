import { Form } from '@inertiajs/react';
import { Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogTitle,
    DialogTrigger,
} from '@/components/ui/dialog';
import { Spinner } from '@/components/ui/spinner';
import { destroy } from '@/routes/produtos';
import type { Produto } from '@/types';

type ExcluirProdutoProps = {
    produto: Produto;
};

export default function ExcluirProduto({ produto }: ExcluirProdutoProps) {
    return (
        <Dialog>
            <DialogTrigger asChild>
                <Button variant="destructive" size="sm">
                    <Trash2 /> Excluir
                </Button>
            </DialogTrigger>

            <DialogContent>
                <DialogTitle>Excluir “{produto.nome}”?</DialogTitle>
                <DialogDescription>
                    O produto será apagado do banco de dados. Esta ação não pode
                    ser desfeita.
                </DialogDescription>

                <Form {...destroy.form(produto)}>
                    {({ processing }) => (
                        <DialogFooter className="gap-2">
                            {/* type="button": dentro de um form, botão sem type é submit (e excluiria!) */}
                            <DialogClose asChild>
                                <Button type="button" variant="secondary">
                                    Cancelar
                                </Button>
                            </DialogClose>

                            <Button
                                type="submit"
                                variant="destructive"
                                disabled={processing}
                            >
                                {processing && <Spinner />}
                                Excluir
                            </Button>
                        </DialogFooter>
                    )}
                </Form>
            </DialogContent>
        </Dialog>
    );
}
