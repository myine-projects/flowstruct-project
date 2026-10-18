# Avaliação do StructFlow — 16/10/2026

## Parecer

O projeto é um MVP de criação de discursos religiosos e autoavaliação de liderança cristã. Existe uma base aproveitável: editor estruturado, exportação de PDF, autenticação e operações de discursos integradas ao Supabase. A retomada exige consolidar fluxos duplicados, revisar permissões do banco e recuperar as contas de infraestrutura. A existência do código não comprova o funcionamento dos serviços externos.

Análise do estado local, incluindo alterações ainda não commitadas. Nenhum código da aplicação foi alterado durante esta avaliação. Não foram enviados e-mails, criados usuários ou modificados dados remotos.

## E-mails e recuperação de acesso

| Evidência | Endereço | O que confirma |
| --- | --- | --- |
| `structflow/.env.local`: `EMAIL_USER` e `CONTACT_EMAIL` | `contact.structflow@gmail.com` | Conta configurada para envio SMTP e recebimento de contatos |
| `src/pages/api/contact.ts:44` e `src/components/ContactHome.tsx:161` | `contact.structflow@gmail.com` | Endereço de contato adotado pelo produto |
| Histórico Git, inclusive último commit | `hugogule@gmail.com` | E-mail de autoria de commits; não comprova titularidade da hospedagem |
| `src/components/ContactHome.tsx:156` | `contato@structflow.com` | Destino do link mailto, diferente do endereço mostrado; não comprova que a caixa exista |

**O endereço mais diretamente vinculado ao funcionamento do produto é `contact.structflow@gmail.com`.** Não foi possível confirmar o e-mail proprietário do Supabase, da hospedagem ou do domínio a partir dos arquivos locais.

Para recuperar a caixa Gmail, usar o [fluxo oficial de recuperação do Google](https://accounts.google.com/signin/recovery) e informar esse endereço. O Google pode solicitar verificações de identidade. Veja as [instruções oficiais](https://support.google.com/accounts/answer/7682439?hl=pt-BR).

O arquivo local contém uma credencial SMTP com aparência de senha de aplicativo. Ela não deve ser usada como senha de entrada do Gmail. Após recuperar o acesso, revogar a credencial antiga, criar outra se necessário e atualizar o ambiente local e o ambiente de produção. [Documentação sobre senhas de app](https://support.google.com/accounts/answer/185833?hl=pt-BR).

Identificadores úteis para localizar os serviços:

- GitHub: https://github.com/hugolalmeida/flowstruct-project
- Referência Supabase: `axkbvobmykfvreltuzvg`.
- URL configurada: `https://axkbvobmykfvreltuzvg.supabase.co`.
- Não encontrei configuração local de implantação que confirme conta ou URL de produção. Os SVGs e o texto padrão de Vercel no README não são prova de implantação na Vercel.

## Arquitetura e funcionalidades

Aplicação em `structflow/`, com Next.js 15.1.6, React 19.0.0, TypeScript em modo estrito e Pages Router. Tailwind e componentes Radix fazem a apresentação; React Hook Form controla o editor; React PDF produz documentos e Chart.js apresenta resultados. Supabase fornece autenticação e acesso ao banco. Nodemailer implementa o formulário de contato em uma API do Next.js.

| Área | Implementação encontrada | Limite observado |
| --- | --- | --- |
| Conteúdo institucional | Home, guia, recursos, exemplos, blog, sobre, termos e privacidade | Predominantemente conteúdo estático; termos e privacidade muito resumidos |
| Autenticação | Cadastro por e-mail, login OTP e tela de verificação | Há implementações divergentes entre contexto, telas e helpers |
| Editor | `/create` reexporta `/speech/create`; título, introdução, tópicos e conclusão | Template fixo; não lê a escolha recebida na URL |
| Rascunho local | Salvamento em localStorage | Chave única compartilhada entre contas no mesmo navegador |
| Discursos persistidos | Inserção, listagem, visualização, edição e exclusão no Supabase | Depende de tabelas e políticas não versionadas no repositório |
| Dashboard | `/dashboard1` lista discursos, filtra e pagina | `/dashboard` continua sendo uma versão antiga e recebe o usuário após OTP |
| Templates | Consulta `speech_templates` e mostra estrutura | Selecionar template não altera o editor atual |
| Sugestões | Consulta discursos marcados como sugestões e categorias | UUIDs de template e de duas categorias fixos no código; não há integração com IA encontrada |
| Autoavaliação | Oito temas, 51 perguntas, escala até 4, gráfico e relatório PDF | Sem histórico persistido; respostas transmitidas pela URL |
| Perfil | Exibe nome, e-mail e nível | Não oferece edição na tela atual |
| Contato | Formulário integrado ao endpoint SMTP | Sem controle de frequência e com validação insuficiente |

Tabelas referenciadas: `profiles`, `speeches`, `speech_templates`, `categories` e `speech_categories`. Não foram encontrados arquivos SQL/migrações que permitam reconstruir e auditar essas estruturas e suas políticas.

## Achados prioritários

### Alta — possível travamento de autenticação

`src/contexts/AuthContext.tsx:64` registra callback assíncrono em `onAuthStateChange` e aguarda consultas ao próprio Supabase. Esse padrão pode provocar deadlock em versões com o mecanismo de lock usado pelo SDK instalado. Sintoma possível: login, carregamento de perfil ou consultas ficam aguardando indefinidamente. A análise identifica o padrão; não reproduziu uma sessão real. Separar a atualização de estado do carregamento do perfil em um efeito fora do callback. [Orientação oficial do Supabase](https://supabase.com/docs/guides/troubleshooting/why-is-my-supabase-api-call-not-returning-PGzXw0).

### Alta — permissões e níveis precisam ser conferidos no banco

`AuthContext.tsx:184–215` permite enviar atualizações de perfil e nível pelo navegador. A criação de perfil também aproveita `user_metadata.user_level`. Não se deve confiar nesses valores para privilégios pagos ou administrativos. Isso só constitui uma escalada de privilégios efetiva se as regras do banco também permitirem a alteração ou confiarem nesses metadados; as políticas reais não foram inspecionadas.

`src/middleware/withAuth.tsx` é um HOC de cliente, não middleware de servidor do Next.js, e não encontrei utilização dele nas páginas. A verificação de nível ainda renderiza o componente antes de concluir o redirecionamento. A proteção efetiva dos dados precisa estar nas políticas RLS e nos controles de colunas/funções do banco. [Documentação oficial de RLS](https://supabase.com/docs/guides/database/postgres/row-level-security).

### Alta — fluxo de login aponta para dashboard incompleto

`src/pages/auth.tsx:50` redireciona para `/dashboard`, cuja lista é estática e cujo botão de criação não tem ação. O cabeçalho, o perfil e as páginas de discursos usam `/dashboard1`, que consulta os dados reais. Unificar o destino e remover a versão obsoleta da navegação.

### Alta — dependência operacional de contas e credencial SMTP

É necessário recuperar o Gmail configurado e substituir a credencial SMTP antiga. Não foi validado se a credencial ainda funciona. `.env.local` está ignorado pelo Git e não apareceu entre os arquivos atualmente rastreados; isso não prova ausência em todo o histórico ou em outros compartilhamentos.

### Média — seleção de template ignorada

`src/pages/templates.tsx:117` envia `/create?template=...`. A rota reexporta o editor que não lê essa query e salva sempre com o UUID de `SUGGESTION_TEMPLATE_ID` (`src/pages/speech/create.tsx:305`). O template escolhido não determina a estrutura nem o template salvo. Buscar e validar o template selecionado e usá-lo no formulário e na persistência.

### Média — resultados não validam dados recebidos

`src/pages/resultado-lider-avaliacao.tsx:32` executa `JSON.parse` diretamente sobre a query. Uma URL malformada pode quebrar a renderização. Não há validação de valores, intervalo, perguntas obrigatórias ou formato. Valores manipulados podem gerar percentuais inválidos. Sem respostas, a tela calcula zeros como se fossem resultados. Validar os dados e apresentar estado de avaliação ausente/inválida.

As respostas são serializadas na URL em `autoAvaliacao-lideranca.tsx:237`, ficando no histórico e nos links compartilhados. Para persistência e privacidade, transportar um identificador de avaliação e armazenar as respostas com controle de acesso. As perguntas estão duplicadas entre a página e `types/assessment.ts`, criando risco de divergência entre formulário e cálculo. A média geral dá peso igual a cada tema, apesar de terem quantidades diferentes de perguntas; confirmar se essa regra é intencional.

### Média — rascunho local compartilhado entre contas

`src/pages/speech/create.tsx:51` usa `speech-form-data` sem identificação de usuário. Uma pessoa pode encontrar o rascunho de outra ao trocar de conta no mesmo navegador. Separar rascunhos por conta e definir a política de preservação ao sair. O salvamento atual também cria um novo registro a cada submissão, em vez de continuar um rascunho já salvo.

### Média — exclusão parcial e desempenho do dashboard

`src/pages/dashboard1.tsx` busca todos os discursos e faz uma consulta adicional de categorias por discurso. A paginação é feita no cliente, sem reduzir o volume consultado. Preferir relacionamento em uma consulta e paginação no banco.

A exclusão remove vínculos de categorias primeiro, ignora o erro dessa etapa e depois apaga o discurso. Sem transação/cascade, pode haver remoção parcial. As exclusões filtram IDs sem incluir `user_id`, reforçando a necessidade de RLS correta. Após excluir, o total de páginas não é recalculado.

### Média — formulário de contato aceita dados insuficientemente validados

`src/pages/api/contact.ts` verifica apenas se os três campos existem. Faltam checagem de tipos, formato de e-mail, limites e controle de frequência. `message.replace` pode lançar exceção antes do try se a mensagem não for string. Dados são interpolados no HTML sem escape, permitindo alterar o conteúdo da mensagem recebida. Implementar validação no servidor, escape e proteção contra abuso. Corrigir também o link mailto divergente do endereço exibido em `ContactHome.tsx:156`.

### Média — cadastro de perfis pode falhar silenciosamente

O cadastro tenta inserir perfil antes de confirmar que existe sessão, o que pode ser recusado pelo RLS quando confirmação de e-mail é exigida. O listener também tenta criar perfil, criando dois caminhos concorrentes. Algumas respostas com `error` não são verificadas. Centralizar a criação de perfil, garantir unicidade de `user_id` e tratar falhas explicitamente.

O produto promete link mágico e pede token em telas diferentes. É necessário conferir os templates de e-mail, URLs permitidas e comportamento de confirmação no painel do Supabase. Esses detalhes não estão disponíveis no repositório.

### Baixa/média — manutenção e apresentação

- `/create1`, `/create2`, `/create3`, `/dashboard` e `/dashboard1` coexistem como rotas públicas. Em `create1.tsx:371` e `create3.tsx:212`, o submit apenas faz `console.log`; são versões que podem confundir o usuário.
- `useTemplates.ts` não aparece sendo consumido; a página de templates repete a consulta com comportamento de fallback diferente.
- `CustomHead.tsx` injeta o script do AdSense duas vezes e remove tags internas de CSS do Next.js pelo DOM. Remover essa manipulação e centralizar publicidade.
- Há sequências de caracteres corrompidas em textos e emojis que merecem revisão de UTF-8.
- PDF de autoavaliação depende de fontes externas; downloads devem ser validados em navegador e com falha de rede.
- O build mediu aproximadamente 653 kB de JavaScript inicial no editor e 688 kB nos resultados, contra cerca de 139–149 kB em páginas simples. Carregar a geração de PDF apenas quando necessária pode reduzir esse custo; medir novamente depois da alteração.
- README ainda descreve o template inicial; falta mapa de tabelas, configuração de autenticação, variáveis de ambiente de exemplo e procedimento real de implantação.
- Não foram encontrados testes automatizados ou pipeline de CI nos arquivos do projeto examinados.
- `BUILD_TROUBLESHOOTING.md` recomenda encerrar todos os processos Node; isso pode interromper outros projetos. Identificar apenas os processos deste projeto.

## Dependências e segurança

Instalados localmente: Next.js 15.1.6, React 19.0.0, Supabase JS 2.49.1 e Nodemailer 6.10.0. Planejar atualização após preservar o estado atual e validar os fluxos principais.

Há avisos oficiais de segurança posteriores à versão do Next.js instalada. Não se deve inferir que toda vulnerabilidade se aplica a este projeto: ele usa Pages Router; o [aviso de dezembro de 2025](https://nextjs.org/blog/security-update-2025-12-11) explicitamente exclui Pages Router daqueles problemas de RSC. A atualização deve considerar os avisos aplicáveis e versões corrigidas vigentes, sem tratar esse aviso antigo como inventário completo. Não foi realizada auditoria completa de dependências transitivas.

## Estado do repositório e verificações

- Último commit local: `a21d8d2`, de 05/04/2025. Essa data não mede a idade das mudanças ainda não commitadas.
- Antes desta avaliação havia 49 entradas alteradas/não rastreadas no status do Git, incluindo arquivos importantes de funcionalidades novas. Preservar e revisar antes de qualquer reset, limpeza ou sincronização.
- `tsc --noEmit --incremental false`: aprovado.
- `npm run lint`: aprovado, sem avisos ou erros.
- `npm run build`: aprovado, com compilação e geração das 30 páginas estáticas concluídas. Houve avisos de depreciação do módulo `punycode`, sem falha do build.
- Não foram validados em sessão autenticada: envio SMTP, login OTP, tabelas e RLS, salvamento/edição/exclusão remotos e exportação visual dos PDFs.
- Não foram confirmados: disponibilidade atual do Supabase, domínio, implantação e contas proprietárias desses serviços.

## Ordem de retomada sugerida

1. Recuperar `contact.structflow@gmail.com`, revogar a credencial SMTP antiga e localizar as contas de Supabase/hospedagem. Usar `hugogule@gmail.com` como pista adicional, não como titularidade comprovada.
2. Preservar as alterações locais e criar um ponto de recuperação no Git após revisão.
3. Inspecionar e versionar esquema, políticas RLS e regras de atualização de nível no Supabase; obter backup autorizado do banco.
4. Consolidar login/cadastro, carregamento de perfil e dashboard; validar o ciclo completo com uma conta de teste.
5. Fazer o template selecionado controlar o editor; remover rotas experimentais da versão publicada.
6. Corrigir armazenamento do rascunho, validação da autoavaliação e validação/controle de abuso do contato.
7. Atualizar dependências de forma controlada e validar build, PDF e telas em dispositivos diferentes.
8. Documentar configuração e implantação e adicionar testes dos fluxos de maior risco: autenticação, isolamento entre usuários, persistência e cálculo dos resultados.
