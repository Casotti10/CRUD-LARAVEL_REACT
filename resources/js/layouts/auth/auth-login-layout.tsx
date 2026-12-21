import { Link, usePage } from '@inertiajs/react';
import AlternarTema from '@/components/alternar-tema';
import AppLogoIcon from '@/components/app-logo-icon';
import { home } from '@/routes';
import type { AuthLayoutProps } from '@/types';

// Layout só da tela de login: texto + ilustração à esquerda, card à direita
export default function AuthLoginLayout({
    children,
    title,
    description,
}: AuthLayoutProps) {
    const { name } = usePage().props;

    return (
        <div className="relative min-h-svh overflow-hidden bg-emerald-50 dark:bg-neutral-900">
            {/* Botão de tema no canto superior direito (z-10: fica por cima do resto da tela) */}
            <div className="absolute top-4 right-4 z-10">
                <AlternarTema />
            </div>

            {/* Círculos decorativos do fundo (não recebem clique) */}
            <div className="pointer-events-none absolute -top-64 -right-64 size-[900px] rounded-full bg-emerald-100/70 dark:bg-emerald-950/30" />
            <div className="pointer-events-none absolute -top-40 -right-40 size-[600px] rounded-full bg-emerald-200/40 dark:bg-emerald-900/20" />

            <div className="relative mx-auto grid min-h-svh max-w-6xl items-center gap-12 px-6 py-10 lg:grid-cols-2">
                {/* Lado esquerdo: só aparece a partir de telas grandes (lg) */}
                <section className="hidden flex-col gap-6 lg:flex">
                    <h1 className="text-5xl leading-tight font-bold text-neutral-900 dark:text-white">
                        Gestão de produtos <br />
                        da sua{' '}
                        <span className="text-emerald-600 dark:text-emerald-400">
                            loja.
                        </span>
                    </h1>
                    <p className="text-lg text-neutral-600 dark:text-neutral-300">
                        Cadastre produtos, controle o estoque e acompanhe tudo
                        num só lugar.
                    </p>

                    <IlustracaoPrateleira />

                    <p className="text-xs text-neutral-500">
                        © {new Date().getFullYear()} {name} — projeto de estudo
                        (Laravel + React)
                    </p>
                </section>

                {/* Lado direito: o card com o formulário (children) */}
                <section className="mx-auto w-full max-w-md rounded-2xl border bg-white p-8 shadow-sm dark:bg-background">
                    <Link
                        href={home()}
                        className="mb-6 flex items-center justify-center gap-2"
                    >
                        <AppLogoIcon className="size-9 fill-current text-emerald-600 dark:text-emerald-400" />
                        <span className="text-xl font-semibold">{name}</span>
                    </Link>

                    <div className="mb-6 text-center">
                        <h2 className="text-lg font-medium">{title}</h2>
                        <p className="text-sm text-muted-foreground">
                            {description}
                        </p>
                    </div>

                    {children}
                </section>
            </div>
        </div>
    );
}

// Desenho simples feito com retângulos: uma prateleira com caixas
function IlustracaoPrateleira() {
    return (
        <svg
            viewBox="0 0 400 200"
            className="w-full max-w-md text-emerald-600 dark:text-emerald-400"
            aria-hidden="true"
        >
            {/* prateleiras */}
            <rect
                x="20"
                y="90"
                width="360"
                height="8"
                rx="4"
                className="fill-neutral-300 dark:fill-neutral-700"
            />
            <rect
                x="20"
                y="180"
                width="360"
                height="8"
                rx="4"
                className="fill-neutral-300 dark:fill-neutral-700"
            />

            {/* caixas de cima */}
            <rect
                x="40"
                y="40"
                width="60"
                height="50"
                rx="6"
                fill="currentColor"
            />
            <rect
                x="110"
                y="55"
                width="45"
                height="35"
                rx="6"
                fill="currentColor"
                opacity="0.6"
            />
            <rect
                x="165"
                y="30"
                width="70"
                height="60"
                rx="6"
                fill="currentColor"
                opacity="0.35"
            />
            <rect
                x="290"
                y="50"
                width="55"
                height="40"
                rx="6"
                fill="currentColor"
                opacity="0.8"
            />

            {/* caixas de baixo */}
            <rect
                x="60"
                y="125"
                width="80"
                height="55"
                rx="6"
                fill="currentColor"
                opacity="0.45"
            />
            <rect
                x="150"
                y="140"
                width="50"
                height="40"
                rx="6"
                fill="currentColor"
            />
            <rect
                x="250"
                y="115"
                width="65"
                height="65"
                rx="6"
                fill="currentColor"
                opacity="0.7"
            />
            <rect
                x="325"
                y="145"
                width="40"
                height="35"
                rx="6"
                fill="currentColor"
                opacity="0.3"
            />
        </svg>
    );
}
