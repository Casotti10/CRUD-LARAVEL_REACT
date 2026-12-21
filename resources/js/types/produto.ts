export type Categoria = {
    id: number;
    nome: string;
    produtos_count?: number; // só vem quando o controller usa withCount('produtos')
};

export type Produto = {
    id: number;
    categoria_id: number;
    nome: string;
    sku: string;
    descricao: string | null;
    preco: string; // o cast 'decimal:2' do model manda texto: "9.99"
    estoque: number;
    ativo: boolean;
    created_at: string;
    updated_at: string;
    categoria?: Categoria; // só vem quando o controller carrega com with()/load()
};

// O que o paginate() do Laravel envia (só os campos que usamos)
export type Paginado<T> = {
    data: T[];
    current_page: number;
    last_page: number;
    from: number | null;
    to: number | null;
    total: number;
    prev_page_url: string | null;
    next_page_url: string | null;
};
