import {useState} from 'react';
import {Button} from '@/components/ui/button';
import {Checkbox} from '@/components/ui/checkbox';
import {Input} from '@/components/ui/input';
import {Label} from '@/components/ui/label';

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

type ItemProdutoProps = {
    produto: Produto;
};

const produtos: Produto[] = [
    {id: 1, nome: 'Coca-Cola 2L', preco: 9.99, estoque: 30},
    {id: 2, nome: 'Arroz Branco 5kg', preco: 26.5, estoque: 15},
    {id: 3, nome: 'Feijão Carioca 1kg', preco: 8.4, estoque: 40},
    {id: 4, nome: 'Café Torrado 500g', preco: 17.9, estoque: 22},
    {id: 5, nome: 'Azeite Extra Virgem 500ml', preco: 39.9, estoque: 10},
    {id: 6, nome: 'Leite', preco: 4.29, estoque: 0},
];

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

function normalizar(texto: string) {
    return texto
        .toLowerCase()
        .normalize('NFD') // separa a letra do acento: "ã" → "a" + "~"
        .replace(/[\u0300-\u036f]/g, '') // remove os acentos soltos
        .replace(/[^a-z0-9]/g, ''); // remove espaço, hífen e qualquer símbolo
}

function ItemProduto({produto}: ItemProdutoProps) {   //desenha um item da lista
    const semEstoque = produto.estoque === 0;

    return (
        <li className="flex items-center justify-between rounded-md border p-3">
            <span className={semEstoque ? 'text-red-600' : ''}>
                {produto.nome}
                {semEstoque && ' (sem estoque)'}
            </span>
            <span className="font-medium">
                R$ {produto.preco.toFixed(2).replace('.', ',')}
            </span>
        </li>
    );
}

function ListaProdutos() {
    const [busca, setBusca] = useState('');
    const [soComEstoque, setSoComEstoque] = useState(false);

    const produtosFiltrados = produtos.filter(
        (produto) =>
            normalizar(produto.nome).includes(normalizar(busca)) &&
            (!soComEstoque || produto.estoque > 0),
    );

    return (
        <div className="flex flex-col gap-3">
            <h3 className="text-lg font-semibold">Lista de produtos</h3>

            <Input
                type="text"
                placeholder="Buscar produto..."
                value={busca}
                onChange={(e) => setBusca(e.target.value)}
            />

            <div className="flex items-center gap-2">
                <Checkbox
                    id="so-com-estoque"
                    checked={soComEstoque}
                    onCheckedChange={(checked) =>
                        setSoComEstoque(checked === true)
                    }
                />
                <Label htmlFor="so-com-estoque">Só com estoque</Label>
            </div>

            <p className="text-sm text-muted-foreground">
                {produtosFiltrados.length} de {produtos.length} produtos
            </p>

            {produtosFiltrados.length === 0 ? (
                <p className="text-sm text-muted-foreground">
                    Nenhum produto encontrado.
                </p>
            ) : (
                <ul className="flex flex-col gap-2">
                    {produtosFiltrados.map((produto) => (
                        <ItemProduto key={produto.id} produto={produto}/>
                    ))}
                </ul>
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

            <Saudacao nome="Casotti"/>
            <Saudacao nome="Bruno" cargo="tech lead"/>

            <Contador/>

            <ListaProdutos/>
        </div>
    );
}
