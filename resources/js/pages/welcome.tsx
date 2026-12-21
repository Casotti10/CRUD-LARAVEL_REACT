import { Head, Link, usePage } from '@inertiajs/react';
import { Boxes, PackageSearch, ShieldCheck } from 'lucide-react';
import AlternarTema from '@/components/alternar-tema';
import AppLogoIcon from '@/components/app-logo-icon';
import { Button } from '@/components/ui/button';
import { dashboard, login, register } from '@/routes';

// Página pública (rota "/"): apresenta o sistema e leva para o login
export default function Welcome() {
    const { auth, name } = usePage().props;

    return (
        <>
            <Head title="Bem-vindo" />

            <div className="min-h-svh bg-emerald-50 dark:bg-neutral-950">
                <header className="mx-auto flex max-w-5xl items-center justify-between p-6">
                    <div className="flex items-center gap-2">
                        <AppLogoIcon className="size-8 fill-current text-emerald-600 dark:text-emerald-400" />
                        <span className="text-lg font-semibold">{name}</span>
                    </div>

                    <nav className="flex items-center gap-2">
                        <AlternarTema />
                        {auth.user ? (
                            <Button asChild>
                                <Link href={dashboard()}>Ir para o painel</Link>
                            </Button>
                        ) : (
                            <>
                                <Button variant="ghost" asChild>
                                    <Link href={login()}>Entrar</Link>
                                </Button>
                                <Button asChild>
                                    <Link href={register()}>Criar conta</Link>
                                </Button>
                            </>
                        )}
                    </nav>
                </header>

                <main className="mx-auto flex max-w-5xl flex-col gap-12 px-6 py-16">
                    <div className="max-w-2xl">
                        <h1 className="text-4xl leading-tight font-bold sm:text-5xl">
                            Controle os produtos da sua{' '}
                            <span className="text-emerald-600 dark:text-emerald-400">
                                loja
                            </span>{' '}
                            sem planilha.
                        </h1>
                        <p className="mt-4 text-lg text-muted-foreground">
                            Cadastro, busca, estoque e categorias num sistema
                            simples, feito com Laravel, React e MySQL.
                        </p>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-3">
                        <div className="rounded-xl border bg-white p-6 dark:bg-neutral-900">
                            <Boxes className="mb-3 text-emerald-600" />
                            <h2 className="font-medium">Cadastro completo</h2>
                            <p className="text-sm text-muted-foreground">
                                Nome, SKU, categoria, preço, estoque e status.
                            </p>
                        </div>
                        <div className="rounded-xl border bg-white p-6 dark:bg-neutral-900">
                            <PackageSearch className="mb-3 text-emerald-600" />
                            <h2 className="font-medium">Busca e filtros</h2>
                            <p className="text-sm text-muted-foreground">
                                Encontre por nome ou categoria, com paginação.
                            </p>
                        </div>
                        <div className="rounded-xl border bg-white p-6 dark:bg-neutral-900">
                            <ShieldCheck className="mb-3 text-emerald-600" />
                            <h2 className="font-medium">Acesso protegido</h2>
                            <p className="text-sm text-muted-foreground">
                                Só usuários logados e verificados entram.
                            </p>
                        </div>
                    </div>
                </main>
            </div>
        </>
    );
}
