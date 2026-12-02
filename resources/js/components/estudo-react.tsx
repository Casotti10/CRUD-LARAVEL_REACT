import {useState} from 'react';
import {Button} from '@/components/ui/button';

type SaudacaoProps = {
    nome: string;
    cargo?: string;
};

type Produto = {
    id: number;
    nome: string;
    preco: number;
    estoque: number;
};

const produtos: Produto[] = [
    {id: 1, nome: 'Coca-Cola 2L', preco: 9.99, estoque: 30},
    {id: 2, nome: 'Arroz Branco 5kg', preco: 26.50, estoque: 15},
    {id: 3, nome: 'Feijão Carioca 1kg', preco: 8.40, estoque: 40},
    {id: 4, nome: 'Café Torrado 500g', preco: 17.90, estoque: 22},
    {id: 5, nome: 'Azeite Extra Virgem 500ml', preco: 39.90, estoque: 10},
]

function Saudacao({nome, cargo = 'estagiário'}: SaudacaoProps) {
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


function ListaProdutos() {
    const [busca, setBusca] = useState('');

    const produtosFIltrados = ListaProdutos.filter((produto: { nome: string; }) =>
    produto.nome.toLowerCase().includes(busca.toLowerCase())

    return
    );
}

export default function EstudoReact() {
    return (
        <div className="flex flex-col gap-6 rounded-xl border border-sidebar-border/70 p-6 -bg-conic-120">
            <h2 className="text-xl font-semibold">
                Estudo de React (temporário)
            </h2>

            <Saudacao nome="Casotti"/>
            <Saudacao nome="Bruno" cargo="tech lead"/>

            <Contador/>
        </div>
    );
}
