# Reestruturação do StructFlow

## Direção

Consolidar a preparação guiada de discursos como experiência principal. Azul como identidade, fundo claro, textos legíveis, orientações opcionais e autoria do usuário. A implementação atual não usa IA. Redação e concursos entram futuramente como modelos específicos, sem ampliar o escopo desta primeira entrega.

## Organização desejada

| Área | Função | Situação |
| --- | --- | --- |
| Início `/` | Explicar a proposta e abrir a preparação | Reformulada nesta entrega |
| Preparar `/preparar` | Tema, estrutura, escrita, revisão, ensaio e exportação | Fluxo existente convertido para azul |
| Meus discursos | Guardar vários textos, retomar e exportar | Próxima entrega; hoje existe um rascunho local e um painel antigo separado |
| Biblioteca | Referências verificáveis e modelos de apoio | Biblioteca pequena dentro do preparador; página própria ainda precisa ser consolidada |

Não anunciar sincronização de conta nem coleção de rascunhos antes de implementá-las. A página inicial informa a limitação atual de um rascunho por navegador.

## Inventário e destino das páginas

| Rotas atuais | Encaminhamento |
| --- | --- |
| `/`, `/preparar` | Base visual e percurso principal nesta primeira entrega |
| `/create`, `/speech/create`, `/create1`, `/create2`, `/create3` | Editores antigos/variantes. Consolidar no preparador depois de definir migração dos formatos. Preservar acesso por enquanto |
| `/dashboard`, `/dashboard1` | Unificar em Meus discursos. `dashboard1` consulta `speeches` e `speech_categories`; não confundir esses registros com o rascunho local |
| `/speech/edit/[id]`, `/speech/view/[id]` | Preservar leitura/edição dos registros existentes até migrar o formato com segurança |
| `/templates`, `/resources`, `/examples`, `/guide` | Consolidar modelos, exemplos e referências na Biblioteca. Revisar fontes antes de reaproveitar citações da página antiga de recursos |
| `/signin`, `/signup`, `/auth`, `/profile`, `/welcome` | Unificar acesso e perfil, mantendo autenticação existente durante a transição |
| `/about`, `/contact`, `/privacy`, `/terms` | Atualizar texto e visual depois de fixar navegação e comportamento de armazenamento |
| `/blog`, `/develop` | Rever conteúdo e retirar promessas com datas antigas; não são o caminho principal |
| `/autoAvaliacoes`, `/autoAvaliacao-lideranca`, `/resultado-lider-avaliacao` | Avaliar como módulo separado: não fazem parte da preparação guiada de discursos |
| `/api/contact`, `/api/hello` | Preservar contato; avaliar necessidade do endpoint de exemplo em limpeza posterior |
| `/_app`, `/_document` | Infraestrutura. Home e preparador usam layout independente; páginas antigas mantêm AuthProvider e layout legado |

## Primeira entrega

- Tokens compartilhados `--sf-*` em `globals.css`: azul principal, hover, texto, texto secundário, bordas, fundo e superfícies.
- Preparador e companheiro usam a mesma paleta azul, inclusive estados ativos, painéis e prévia.
- Home substitui a lista de lançamentos de 2025 por proposta, percurso real, recursos disponíveis e chamada para preparar/continuar.
- Acesso aos discursos antigos mantido no rodapé; nenhuma tabela, registro ou chave de rascunho alterada.
- Header das páginas antigas aponta a ação principal de criação para `/preparar`; links diretos antigos continuam funcionando.

## Próximas entregas

1. Meus discursos: definir armazenamento de múltiplos rascunhos e migrar o rascunho local sem perda, com recuperação e exportação.
2. Biblioteca: reutilizar fontes verificadas do preparador, filtros e modelos; evitar duplicar catálogos.
3. Conta/sincronização: definir esquema e permissões por usuário, validar RLS e migração dos discursos antigos antes de conectar o novo editor.
4. Aplicar layout comum às páginas restantes e só então remover duplicações e criar redirecionamentos.

## Conferência

Verificar home e preparador em desktop/celular, foco de teclado, todas as chamadas para ação, menus antigos, preservação de rascunhos e impressão sem interface. Inspeção visual pendente enquanto não houver navegador conectado. Não tratar essa primeira entrega como reestruturação concluída de todas as páginas.
