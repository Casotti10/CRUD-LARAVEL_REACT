const moeda = new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
});

// "9.99" (texto vindo do Laravel) ou 9.99 → "R$ 9,99"
export function formatarPreco(preco: string | number): string {
    return moeda.format(Number(preco));
}
