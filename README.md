# mysql-gestor — Gestor de Produtos

Sistema de gerenciamento de produtos de uma pequena loja: cadastro, busca, edição, exclusão e controle de estoque.
Projeto de estudo feito com **Laravel 13 + React 19 (Inertia.js) + Tailwind CSS 4 + MySQL 8.4**.

## Funcionalidades

- Login, cadastro de usuário e verificação de e-mail (Laravel Fortify, vindo do starter kit)
- Painel com o resumo do estoque (total, ativos, sem estoque, valor em estoque, produtos por categoria)
- CRUD de produtos: listar, cadastrar, ver detalhes, editar e excluir (com confirmação)
- Busca por nome, filtro por categoria e paginação (10 por página)
- Validação no servidor com mensagens em português, erros abaixo de cada campo
- Mensagens de sucesso (toast), botões com estado de carregamento
- Layout responsivo (tabela no computador, cards no celular) e botão para alternar tema claro/escuro

## Tecnologias

| Camada           | Tecnologia                                                      |
| ---------------- | --------------------------------------------------------------- |
| Backend          | PHP 8.4+, Laravel 13, Eloquent, Form Requests                   |
| Ponte front/back | Inertia.js v3 + Laravel Wayfinder (rotas tipadas no TypeScript) |
| Frontend         | React 19 + TypeScript, componentes do starter kit (Radix UI)    |
| Estilo           | Tailwind CSS 4                                                  |
| Banco            | MySQL 8.4 (Docker)                                              |
| Testes           | Pest (SQLite em memória), PHPStan, Pint, `vp check`, `tsc`      |

## Como rodar localmente (Windows)

Pré-requisitos: [Laravel Herd](https://herd.laravel.com) (PHP 8.4+ e Composer), Docker Desktop, Node.js 22+ e Git.

```powershell
# 1. Clonar dentro da pasta do Herd (vira https://crud.test)
cd C:\Users\<voce>\Herd
git clone https://github.com/Casotti10/CRUD-LARAVEL_REACT.git crud
cd crud

# 2. Banco MySQL e caixa de e-mail falsa (só na primeira vez)
docker run -d --name mysql-gestor -e MYSQL_ROOT_PASSWORD=<sua-senha> -e MYSQL_DATABASE=gestor_produtos -p 3306:3306 -v mysql-gestor-data:/var/lib/mysql mysql:8.4
docker run -d --name mailpit -p 1025:1025 -p 8025:8025 axllent/mailpit

# 3. Configuração
copy .env.example .env        # depois coloque a senha do MySQL em DB_PASSWORD
composer install
php artisan key:generate
php artisan migrate --seed    # cria as tabelas + 5 categorias + 50 produtos de exemplo
npm install

# 4. Rodar (deixe este terminal aberto)
composer run dev
```

Abra **https://crud.test** (no Herd, ative o HTTPS do site: `herd secure crud`), clique em **Criar conta** e confirme o e-mail em **http://localhost:8025** (Mailpit).

Nas próximas vezes, basta: `docker start mysql-gestor mailpit` e `composer run dev`.

## Comandos úteis

| Comando                            | Para que serve                                       |
| ---------------------------------- | ---------------------------------------------------- |
| `composer run dev`                 | servidor do Vite + geração das rotas do Wayfinder    |
| `php artisan test`                 | roda os testes automáticos (Pest)                    |
| `composer lint`                    | formata o PHP (Pint)                                 |
| `composer types:check`             | análise estática do PHP (PHPStan)                    |
| `npm run check:fix`                | lint + formatação do front                           |
| `npm run types:check`              | checagem do TypeScript                               |
| `composer ci:check`                | tudo o que o GitHub Actions roda                     |
| `php artisan migrate:fresh --seed` | ⚠️ apaga o banco local e recria com dados de exemplo |

## Estrutura principal

```text
routes/web.php                           rotas (Route::resource('produtos', ...))
app/Http/Controllers/ProdutoController   as 7 ações do CRUD
app/Http/Controllers/DashboardController números do painel
app/Http/Requests/ProdutoRequest         regras de validação + mensagens
app/Models/Produto, Categoria            models Eloquent e relacionamento
database/migrations, seeders, factories  estrutura e dados de exemplo
resources/js/pages/produtos/*.tsx        telas: index, create, show, edit
resources/js/components/produtos/*.tsx   formulário, botão de excluir, status
lang/pt_BR/                              mensagens do Laravel em português
tests/Feature/ProdutoTest.php            testes do CRUD
```

## Integração contínua

A cada push na `main` e em todo Pull Request, o GitHub Actions (`.github/workflows/tests.yml`) sobe um MySQL, instala tudo, gera o build e roda `composer ci:check` (lint, tipos, PHPStan e testes).
