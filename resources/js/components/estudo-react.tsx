import { useState } from 'react';
import { Button } from '@/components/ui/button';

type SaudacaoProps = {
    nome: string;
    cargo?: string;
};

function Saudacao({ nome, cargo = 'estagiário' }: SaudacaoProps) {
    // React chama a função com um objeto de props
    return (
        <p className="text-lg">
            Olá, <strong>{nome}</strong>! Você é {cargo}
        </p>
    );
}

function Contador() {
    const [quantidade, setQuantidade] = useState(0);

    return (
        <div className="flex items-center gap-3">
            <Button
                variant="outline"
                onClick={() => setQuantidade(quantidade - 1)}
                disabled={quantidade === 0}
            >
                -
            </Button>
            <span className="w-8 text-center text-xl font-semibold">
                {quantidade}
            </span>
            <Button
                variant="outline"
                onClick={() => setQuantidade(quantidade + 1)}
            >
                +
            </Button>
            {quantidade >= 10 && (
                <span className="text-sm text-red-600">Estoque alto!</span>
            )}
        </div>
    );
}

export default function EstudoReact() {
    return (
        <div className="flex flex-col gap-6 rounded-xl border border-sidebar-border/70 p-6 dark:border-sidebar-border">
            <h2 className="text-xl font-semibold">
                Estudo de React (temporário)
            </h2>

            <Saudacao nome="Ana" />
            <Saudacao nome="Bruno" cargo="tech lead" />

            <Contador />
        </div>
    );
}
