# StructFlow

Preparação guiada de discursos: tema e tempo, abertura, ideias, conclusão, ensaio e exportação em PDF. Sem login e sem banco de dados — os discursos ficam no navegador de quem escreve.

## Rodar

```sh
npm install
npm run dev      # http://localhost:3000
npm test         # testes de dados (node --test)
npm run lint
npm run build
```

## O que está no ar

| Rota | Função |
| --- | --- |
| `/` | Apresentação e entrada |
| `/preparar` | Preparador em quatro etapas, exemplo guiado, ensaio, PDF e impressão |
| `/meus-discursos` | Lista local: continuar, duplicar, excluir, PDF, cópia de segurança e restauração |
| `/guide`, `/examples`, `/resources`, `/blog`, `/about`, `/contact`, `/privacy`, `/terms` | Páginas de conteúdo da versão anterior, ainda com o visual antigo |
| `/autoAvaliacoes` e relacionadas | Autoavaliação de liderança (módulo separado) |

## Versão anterior

Login, painel, templates e editores antigos dependiam de um projeto Supabase que não existe mais. O código está em `src/legacy/pages` (fora das rotas) e os endereços antigos são redirecionados em `next.config.ts`. Para reativar, é preciso criar um novo projeto Supabase, recriar tabelas e políticas e mover as páginas de volta para `src/pages`.

## Publicar

O preparador não precisa de variáveis de ambiente. Na Vercel, importe o repositório e defina **Root Directory** como `structflow`. As variáveis `EMAIL_*` e `CONTACT_EMAIL` só são necessárias para o formulário de `/contact`.

## Onde está cada coisa

- `src/lib/writing.ts` — modelos, formato do rascunho, estrutura por tempo e validação.
- `src/lib/speechLibrary.ts` — coleção local, duplicação, exclusão, cópia de segurança.
- `src/hooks/useWritingDraft.ts` — salvamento, conflitos entre abas e modo de exemplo.
- `src/components/writing/` — editor, companheiro, tempos e exportação.
