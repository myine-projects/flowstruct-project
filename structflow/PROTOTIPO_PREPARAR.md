# Primeiro protótipo: preparar uma mensagem

Acesse `/preparar` depois de iniciar o projeto com `npm run dev`.

Após o teste do usuário em 17/10/2026, o percurso foi reduzido a quatro etapas: tema e tempo, escrever a abertura, desenvolver as ideias e concluir/ensaiar. A entrada pede apenas tema e tempo opcional. A pergunta sobre a ideia a reforçar aparece junto da conclusão; a conexão pessoal aparece como sugestão opcional junto da abertura. O texto começa na segunda etapa. Cada campo de escrita compõe diretamente uma parte do discurso; a prévia acompanha o conteúdo e destaca as partes da etapa atual. No celular, o acesso à prévia permanece na barra fixa.

Respostas anteriores sobre mensagem, motivação, público e orientações não são apagadas. Quando existentes, ficam em “Anotações preservadas do rascunho anterior”, nos apoios do desenvolvimento. As orientações dos modelos são consultadas também para rascunhos já salvos, sem alterar seus parágrafos.

## Estruturas sugeridas pelo tempo

Ao informar minutos inteiros de 1 a 120, o modelo religioso oferece três bases: até 5 minutos (uma ideia central), de 6 a 8 (uma ideia com história/exemplo) e a partir de 9 (duas ideias conectadas). As durações maiores escalam a terceira base; ela continua sendo uma sugestão editável, não um requisito de quantidade de citações.

Para 10 minutos, a proposta distribui: abertura 1 min; escritura e explicação 2 min; história/exemplo 2 min; segunda referência e explicação 2 min; aplicação e bênçãos 2 min; resumo e encerramento 1 min. A soma dos tempos atribuídos é igual à duração escolhida. A orientação sobre bênçãos pede conexão explícita com a fonte, sem inventar promessas.

“Usar esta estrutura” cria as partes em branco e exibe seus tempos no editor. Alterar o campo de minutos apenas atualiza a proposta; não muda o discurso automaticamente. Se houver texto, a tela apresenta as partes resultantes antes da aplicação. Todos os trechos existentes mantêm conteúdo, nome e ordem; novas partes entram vazias. Partes extras preservadas ficam sem tempo atribuído, com aviso para redistribuir no ensaio. Textos importados recebem o roteiro como consulta e não são divididos automaticamente.

Os tempos aplicados são persistidos junto ao rascunho. Os 14 testes de lógica incluem limites das faixas, soma dos tempos, recuperação após salvar, mudanças de duração e preservação de textos personalizados e importados.

Ideias e referências são apoios opcionais dentro do desenvolvimento. Uma anotação só passa ao discurso quando o usuário escolhe o trecho e aciona a inserção. O texto existente é preservado. O exemplo explica pergunta → resposta em forma de parágrafo → função no discurso.

A tela inicial permite importar um texto, continuar o rascunho local ou explorar uma demonstração sobre oração. A demonstração usa um estado separado e não substitui o rascunho pessoal. Textos importados abrem diretamente na escrita e permanecem inteiros.

## Implementação

- `src/lib/writing.ts`: modelos versionados, referências, formato do rascunho, recuperação validada e geração de texto. O modelo argumentativo é interno e exercita a mesma configuração do editor.
- `src/hooks/useWritingDraft.ts`: armazenamento local, recuperação, isolamento da demonstração e aviso de falha de salvamento.
- `src/components/writing/`: editor, prévia, biblioteca, revisão, cronômetro e estilos responsivos.
- `src/pages/preparar.tsx`: rota do protótipo. `_app.tsx` dispensa o layout e o provedor de autenticação nessa rota para permitir o percurso sem login.

Chave de armazenamento: `structflow.preparar.v1`. O marcador `flowVersion: 2` distingue o novo percurso. Rascunhos sem esse marcador recebem uma etapa equivalente na leitura, sem alterar texto, ordem, ideias ou referências. O editor antigo continua disponível em `/create`, com seu armazenamento original. O protótipo guarda um rascunho pessoal por navegador; iniciar outro exige confirmação. Não há sincronização por conta, IA ou exportação PDF nesta entrega. A cópia do texto e o modo de ensaio estão disponíveis.

As referências iniciais são Alma 37:37, Tiago 1:5 e Mosias 2:17. Os links e o conteúdo pertinente foram conferidos no site oficial da Igreja em 16/10/2026 durante a implementação. As descrições exibidas são editoriais, sem transcrição de citações. Referências próprias recebem identificação distinta de fontes conferidas.

## Verificação

Executar os testes de dados com:

```sh
node --test tests/writing.test.cjs
```

Os seis testes passaram e cobrem preservação literal do texto importado, ordem e conteúdo da prévia, modelo alternativo, independência da demonstração, dados inválidos e referências/URLs alteradas. TypeScript, lint e build de produção passaram. O build mediu 149 kB de JavaScript inicial em `/preparar`. Houve somente os avisos de depreciação de `punycode` já observados no projeto. A rota respondeu HTTP 200 em desenvolvimento.

O ambiente não disponibilizou navegador conectado para executar a inspeção visual e as interações. Antes de disponibilizar para jovens, conferir manualmente:

1. Escolher um tema e escrever a abertura no passo seguinte; verificar que a resposta já aparece como texto na prévia. Completar as quatro etapas e navegar de volta sem perder conteúdo.
2. Recarregar, continuar o rascunho e verificar o texto e a etapa recuperados.
3. Explorar e editar o exemplo, sair e confirmar que o texto pessoal permanece intacto.
4. Importar um texto com parágrafos e conferir que a prévia e a cópia preservam o conteúdo.
5. Adicionar, reordenar e remover ideias/partes; cancelar a substituição de um rascunho.
6. Buscar fontes, adicionar referência própria e conferir seus links e comentários.
7. Ajustar ritmo e tamanho do texto, iniciar/pausar/reiniciar o cronômetro.
8. Conferir teclado, foco e layout em celular e desktop.
9. Simular armazenamento indisponível e verificar aviso de falha e possibilidade de copiar o texto.
10. Recuperar um rascunho da versão de seis etapas, conferir suas anotações nos apoios do desenvolvimento e inserir uma delas no trecho escolhido, preservando os parágrafos anteriores.

Em 17/10/2026, os dez testes de dados passaram, incluindo quatro novos casos para migração de etapas, identificação de partes reordenadas, inserção explícita de anotações e preservação de rascunhos importados. TypeScript, lint e build passaram; o novo percurso resultou em 151 kB de JavaScript inicial. A inspeção visual continua pendente por ausência de navegador conectado.

### Meus discursos

A rota `/meus-discursos` lista discursos locais por última edição e permite criar, continuar, duplicar, excluir com confirmação e baixar PDF individualmente. Não há sincronização entre dispositivos nem integração com os registros antigos do Supabase; o acesso à versão anterior permanece separado.

`structflow.discourses.v1` armazena a coleção e o identificador ativo. Na primeira leitura, o rascunho de `structflow.preparar.v1` é validado e copiado para a coleção. A chave antiga é mantida como cópia de segurança e não é relida depois que a coleção existe, mesmo vazia. Coleções inválidas e falhas de armazenamento interrompem operações sem sobrescrever o conteúdo existente.

Criar outro discurso guarda o atual antes de abrir o novo. Duplicar gera um identificador independente e preserva estrutura e texto. O modo de exemplo permanece separado. Alterações no mesmo discurso por outra aba pausam o salvamento para evitar substituir a outra versão. O título e o texto continuam disponíveis para exportar.

Logo original `logoMain.png` restaurada na home, no preparador e em Meus discursos. Testes cobrem migração única, exclusão sem reaparecimento, independência das cópias e falhas de gravação. Conferência visual e teste interativo no navegador permanecem pendentes.

### Download em PDF e impressão

“Ver texto completo” e a etapa final oferecem Baixar PDF e Imprimir. Ambos usam somente título e corpo, na ordem atual das partes; anotações, referências não inseridas, exemplos e controles não entram. Textos importados mantêm o corpo integral. Os botões ficam desabilitados sem texto.

O PDF é gerado no navegador com a dependência existente `@react-pdf/renderer`, carregada somente ao solicitar o download. Usa A4, margens, texto com quebra entre páginas e numeração no rodapé; falhas permitem tentar novamente ou imprimir. A impressão abre o diálogo do navegador com uma folha limpa via CSS de impressão. Cabeçalhos e rodapés adicionados pelo navegador podem ser desmarcados nesse diálogo.

Verificação: geração de um PDF longo com acentos em memória passou. Conferência visual do PDF e do diálogo de impressão continua pendente por ausência de navegador conectado. Exportação para Word ainda não está implementada.

### Tempo por parte

Abaixo de cada campo, a duração estimada usa o número de palavras e o ritmo selecionado (80–180 palavras/minuto, inicialmente 120). Quando existe tempo sugerido, mostra a diferença e orienta a revisar repetições ou aprofundar explicação e aplicação, sem exigir preencher o tempo. Trechos vazios são identificados sem recomendação de aumentar texto.

O painel “Tempo do discurso e ritmo de fala” reúne todas as partes na ordem atual e permite ajustar o ritmo durante qualquer etapa de escrita. Textos importados recebem uma única estimativa. O título é excluído da contagem de fala. Se a duração desejada mudou desde a aplicação da estrutura, o painel informa que os tempos sugeridos ainda pertencem à estrutura anterior. As estimativas não substituem o ensaio e não contabilizam pausas.

### Ligações entre as partes

Cada parte com uma sucessora oferece a ajuda recolhível “Como conectar com a próxima parte?”, abaixo do campo de escrita. Ela mostra os nomes dos trechos na ordem atual, uma orientação e um exemplo editorial sobre oração para adaptar. Reordenar, renomear ou remover partes atualiza a ligação; a última parte não oferece uma transição. Partes próprias recebem uma orientação geral. Nenhuma frase é inserida automaticamente. Textos importados permanecem inteiros, sem transições artificiais entre seções.

### Companheiro de escrita — painel na borda

Um pequeno robô acompanha todas as etapas de preparação do discurso em um painel fixo no canto inferior direito, incluindo revisão e ensaio. As perguntas e os caminhos de ajuda mudam conforme a etapa, com orientações prontas, sem IA. Na abertura, o botão “Me ajuda a começar” revela três caminhos: pergunta, situação ou apresentação direta do tema. Os exemplos são identificados como exemplos sobre oração para adaptar; escolher um caminho não altera o discurso.

É possível recolher o painel, mantendo o botão do robô visível na borda, e abri-lo novamente. Essa preferência fica na chave local `structflow.companion.hidden`, separada do rascunho, e é respeitada ao mudar de etapa. Escape também recolhe o painel e devolve o foco ao botão. Textos importados recebem o apoio mantendo a edição integral. O campo de escrita e a navegação permanecem disponíveis sem interagir com o personagem. Em telas pequenas, o painel tem altura limitada e rolagem própria.

Conferência visual pendente: testar os três caminhos, recolher a ajuda, ocultar/mostrar, recarregar para conferir a preferência e navegar por teclado em celular e desktop. Confirmar que nenhuma escolha insere ou substitui texto.

Não publicar como versão integrada antes de validar autenticação, RLS, isolamento por conta e migração dos rascunhos conforme o documento de escopo.
