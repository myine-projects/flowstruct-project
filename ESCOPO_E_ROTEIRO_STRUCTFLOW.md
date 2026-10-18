# StructFlow — escopo e roteiro do primeiro protótipo

Status: proposta inicial para orientar a implementação.
Data: 16 de outubro de 2026.

## Propósito

Ajudar pessoas a entender, construir e revisar textos com critérios claros, preservando sua própria voz.

O primeiro percurso atende jovens da igreja que precisam preparar um discurso e têm dificuldade para começar ou organizar as ideias. A experiência deve ajudá-los a encontrar uma mensagem própria, selecionar referências, escrever e ensaiar. O modelo religioso será uma proposta adaptável, sem apresentar o estilo do criador como regra universal.

**Resultado esperado:** um jovem consegue transformar um tema em um discurso que entende, reconhece como seu e se sente preparado para apresentar.

## Escopo e marcos

### Marco 1 — protótipo navegável

- Nova rota proposta: `/preparar`, preservando o editor atual para comparação.
- Percurso de seis etapas, com retorno livre e visão do texto completo.
- Início em branco ou a partir de um rascunho existente.
- Orientações e ideias editoriais preparadas por nós, sem depender de IA.
- Demonstração preenchida, claramente identificada, sobre oração.
- Salvamento local com indicação explícita de que o rascunho está neste navegador.
- Revisão orientada, prévia e modo de ensaio.
- Referências demonstrativas com fontes conferidas antes de sua inclusão. Não inventar citações para preencher a interface.

Não exige login ou alterações no banco para validar a experiência. A demonstração não deve sobrescrever o trabalho do usuário. O protótipo local não deve prometer sincronização entre dispositivos.

### Marco 2 — primeira versão integrada

- Conta, salvamento automático no Supabase e recuperação de rascunhos.
- Biblioteca inicial revisada e possibilidade de inserir uma referência própria.
- Exportação de PDF e cópia do texto.
- Isolamento dos dados por usuário, estados de erro e recuperação de falhas.
- Validação do percurso com jovens antes da ampliação.

### Depois da validação

- IA para desenvolver uma ideia e revisar clareza, mediante ação explícita do usuário.
- Modelos de redação com perguntas, referências e critérios próprios.
- Histórico de versões e recursos mais avançados de revisão.

Ficam fora desta primeira entrega: notas automáticas de redação, catálogo amplo de concursos, comunidade pública, pagamentos e expansão da autoavaliação de liderança.

## Princípios da experiência

1. Perguntas concretas antes de termos técnicos. Uma orientação principal por vez.
2. O usuário pode pular apoios opcionais e adaptar a estrutura.
3. Experiências pessoais, sentimentos e testemunhos são escritos pelo usuário e nunca exigidos.
4. Sugestões só entram no texto após aceitação. Nenhuma ação substitui silenciosamente o rascunho.
5. A referência escolhida permanece ligada à sua fonte; paráfrase e citação literal são distintas.
6. A revisão ensina e orienta. Não atribui nota à fé, ao testemunho ou à espiritualidade.
7. O celular deve permitir completar todo o percurso, inclusive revisar e ensaiar.

## Navegação comum

Topo com título do rascunho e estado de salvamento. Indicador de etapa, sem apresentar campos preenchidos como medida de qualidade. Ações “Voltar”, “Continuar” e “Ver meu discurso”. No celular, a prévia abre em uma área própria; no desktop, pode aparecer ao lado do editor.

Perguntas opcionais oferecem “Pular por enquanto”. Ao avançar com algo essencial em branco, explicar como isso ajudaria e permitir continuar o rascunho. Antes de exportar, mostrar pendências sem bloquear a decisão do autor.

Estados essenciais: vazio, exemplo aberto, salvando, salvo, falha ao salvar, rascunho recuperado e confirmação antes de substituir conteúdo. Durante o protótipo, usar “Salvo neste navegador”; na versão integrada, distinguir “Salvo na conta” de alterações ainda não sincronizadas.

## Roteiro das telas

### Entrada — “Vamos preparar sua mensagem?”

Texto: “Comece com o que você já tem. Vamos organizar suas ideias, uma etapa de cada vez.”

Ações:

- “Começar meu discurso”.
- “Já tenho um rascunho” — colar o texto e preservá-lo integralmente como versão inicial. Não prometer divisão automática em seções.
- “Explorar um exemplo” — abrir uma demonstração separada, sem alterar rascunhos existentes.
- “Continuar meu rascunho”, quando houver um salvo.

Ao importar, permitir usar o texto completo na etapa de escrita e consultar as etapas anteriores para aprimorá-lo. A organização manual em partes é opcional.

### 1. Minha ocasião

**Objetivo:** compreender o contexto sem criar um formulário longo.

- “Sobre o que você vai falar?” — tema livre; opção “Ainda estou escolhendo”.
- “Quanto tempo você tem?” — minutos ou “Ainda não sei”.
- “Quem vai ouvir?” — resposta opcional, com exemplos como congregação ou grupo de jovens.
- “Você recebeu alguma orientação?” — campo opcional para instruções ou uma referência indicada.

Ajuda para escolher tema: oferecer poucas ideias acompanhadas de uma pergunta, como “Oração — o que você aprendeu sobre conversar com Deus?”. São sugestões editoriais, sem atribuí-las a fontes religiosas.

**Saída:** contexto da ocasião e duração desejada, quando conhecida.

### 2. Minha mensagem

**Objetivo:** encontrar um foco.

Pergunta principal: “Se as pessoas lembrarem de uma coisa, o que você gostaria que fosse?”

Apoios opcionais:

- “Por que esse tema importa para você?”
- “O que você espera que as pessoas compreendam ou façam?”
- “Ainda não sei” — mostrar três perguntas de reflexão, sem preencher a resposta pelo usuário.

Exemplo editorial sobre oração: “Quero compartilhar como reservar um momento para orar pode nos ajudar a refletir sobre nossas escolhas.” Identificar como exemplo editável, não como afirmação pessoal do usuário.

**Saída:** uma frase com a mensagem central, sempre editável.

### 3. Minhas ideias

**Objetivo:** reunir material antes de exigir uma sequência pronta.

Texto: “Anote do seu jeito. Você pode organizar e melhorar depois.”

Cartões opcionais:

- “Algo que aprendi”.
- “Uma pergunta que quero explorar”.
- “Uma experiência que quero compartilhar”.
- “Uma aplicação para o dia a dia”.
- “Outra ideia”.

Cada cartão contém uma ideia curta e pode ser editado, removido ou reordenado. Evitar quantidade mínima artificial. No cartão de experiência: “Escolha algo que se sinta confortável em compartilhar. Você pode pular esta parte.”

**Saída:** ideias do usuário, independentes das seções do discurso.

### 4. Minhas referências

**Objetivo:** encontrar apoio confiável e compreender sua relação com a mensagem.

Opções: explorar biblioteca, adicionar referência própria ou continuar sem referências por enquanto.

Cada item da biblioteca apresenta título, tipo, autoria quando aplicável, localização na fonte, link original e uma descrição editorial curta. Uma citação literal só aparece após conferência do texto. A marca “Fonte conferida” se aplica à referência revisada, não a uma interpretação produzida pelo usuário ou por IA.

Ao selecionar: “Como essa referência se conecta à sua mensagem?”. Guardar separadamente a fonte e o comentário pessoal. Selecionar uma referência não a insere automaticamente no discurso.

Para referência própria, aceitar identificação, link opcional e anotações; indicar “Adicionada por você” e não tratá-la como conferida.

**Saída:** referências selecionadas com comentários do autor.

### 5. Meu discurso

**Objetivo:** transformar o material reunido em texto contínuo.

Estrutura inicial sugerida:

- **Abertura:** “Como você quer apresentar o assunto e sua mensagem?”
- **Desenvolvimento:** começar com dois pontos editáveis, permitindo adicionar, remover e reorganizar. “O que você quer explicar aqui?” e “Como isso se conecta à mensagem principal?”.
- **Conclusão:** “O que você gostaria de deixar com quem ouviu?”. Convite à ação e testemunho são possibilidades opcionais.

Ideias e referências ficam disponíveis em uma área de consulta. O usuário escolhe onde utilizá-las. A seleção de uma fonte pode inserir sua identificação, mas não inventa a explicação do autor.

Ajuda inicial sem IA: perguntas de desenvolvimento e exemplos curtos de transição, como “Essa ideia também se relaciona com…”. Não exigir escritura, citação e experiência em cada ponto.

Alternar entre edição por partes e prévia contínua. Para rascunhos importados, permitir editar o texto inteiro sem exigir conversão automática; manter um único conteúdo canônico por modo para evitar versões divergentes.

**Saída:** discurso editável e sequência escolhida pelo usuário.

### 6. Minha preparação

**Objetivo:** revisar e praticar, com critérios compreensíveis.

Separar verificações objetivas de perguntas para o autor:

| Verificação objetiva | Reflexão do autor |
| --- | --- |
| Há texto nas partes utilizadas? | Minha mensagem principal está clara? |
| Existem referências selecionadas ainda sem identificação suficiente? | Expliquei a relação entre a referência e a mensagem? |
| Qual é a contagem de palavras? | As ideias se conectam? |
| Há partes vazias no rascunho? | Este texto soa como eu falaria? |

Apresentar duração aproximada como estimativa ajustável, calculada por palavras e ritmo escolhido. Esse cálculo não considera integralmente pausas e leitura de referências. Um cronômetro de ensaio, iniciado pelo usuário, oferece uma medida mais útil para seu próprio ritmo. Não atribuir precisão ou qualidade à estimativa.

Modo de ensaio: texto legível, controle de tamanho de fonte e cronômetro com iniciar, pausar e reiniciar. Não depende de microfone ou gravação.

Ações finais: “Voltar para ajustar”, “Ensaiar”, “Copiar texto” e, no marco integrado, “Baixar PDF”.

## Base técnica proposta

Separar o modelo de escrita, o rascunho e a apresentação. A tela não deve conhecer campos fixos como escritura ou experiência pessoal para conseguir renderizar qualquer modelo.

| Entidade | Responsabilidade |
| --- | --- |
| Modelo de escrita | Identidade, versão, etapas, perguntas, estrutura inicial, orientações e critérios de revisão |
| Rascunho | Modelo e versão utilizados, contexto, respostas, ideias, seções, ordem e estado de salvamento |
| Referência | Tipo, título, autoria, localização, fonte, trecho opcional e registro de conferência |
| Referência selecionada | Vínculo com a fonte e comentário do usuário, separado do texto original |

Usar IDs estáveis para etapas e seções. Novas versões de modelo não devem reorganizar rascunhos antigos silenciosamente. O conteúdo existente de `speeches` deve continuar legível; uma migração será desenhada antes de mudar o esquema remoto.

No protótipo, modelos e rascunhos podem ser locais. Para validar flexibilidade, criar uma configuração interna de redação argumentativa com introdução, argumentos e conclusão, sem implementações específicas de ENEM ou promessas de avaliação oficial. Esse segundo modelo é um teste de arquitetura, não uma nova frente de lançamento.

Na integração, corrigir os fluxos de autenticação e dashboard identificados na análise, definir RLS e separar rascunhos por usuário. Não reutilizar a chave global de armazenamento do editor antigo. Se o armazenamento local estiver indisponível, avisar que não foi salvo e oferecer cópia do texto.

## Biblioteca e IA

A biblioteca inicial prioriza poucos temas e referências úteis, com conferência manual e acesso ao original. Temas candidatos: oração, fé, serviço e gratidão. A lista final depende da revisão das fontes. Registrar quem conferiu e quando, sem expor dados pessoais do revisor ao público.

O primeiro recurso de IA terá ações delimitadas: “Faça perguntas para desenvolver esta ideia” e “Sugira uma revisão mantendo meu jeito de falar”. O usuário verá a sugestão antes de aceitá-la. O texto original deve ser preservado para desfazer.

Antes dessa integração, definir provedor, custos, limites de uso e quais dados serão enviados, com atenção ao público jovem. Segredos ficam no servidor. O envio será provocado por uma ação explícita, com indicação do trecho usado. Citações geradas não recebem marca de conferência automaticamente; experiências e testemunhos nunca são atribuídos ao autor pela ferramenta.

## Critérios de aceite do protótipo

- É possível completar as seis etapas em celular e desktop, por teclado e com rótulos claros nos campos.
- O usuário pode voltar e editar sem perder o conteúdo nem ter sugestões reaplicadas automaticamente.
- É possível começar com rascunho próprio e preservar seu texto integral.
- Pular experiência pessoal ou testemunho não bloqueia a conclusão.
- Ideias, referências e texto final permanecem distinguíveis; toda referência oferecida pela biblioteca tem fonte acessível e conferida.
- A prévia respeita a ordem escolhida e não inclui instruções ou campos vazios como conteúdo final.
- Reabrir a página recupera o rascunho local quando o armazenamento está disponível; falhas de salvamento são visíveis.
- Abrir a demonstração ou começar outro discurso não apaga trabalho existente sem confirmação.
- Copiar o discurso e usar o modo de ensaio funcionam sem login.
- A duração aparece como estimativa; a revisão não declara que o texto foi validado doutrinariamente ou recebeu avaliação oficial.
- O modelo interno de redação pode alterar perguntas e partes por configuração, sem duplicar o editor.

## Validação com usuários

Convidar inicialmente cinco pessoas do público pretendido, com acompanhamento apropriado quando forem menores. Usar temas de prática e não solicitar relatos pessoais sensíveis. Não é necessário gravar as sessões.

Tarefa: preparar uma mensagem curta partindo de um tema escolhido. Observar onde pedem ajuda, voltam etapas, abandonam campos ou não compreendem as orientações.

Perguntas finais:

- “Em qual momento você soube o que queria dizer?”
- “Qual parte ajudou e qual atrapalhou?”
- “O discurso ficou com seu jeito de falar?”
- “Você se sente preparado para ensaiar?”

Registrar conclusões como aprendizado exploratório, sem generalizar uma amostra pequena. O protótipo está pronto para integração quando o percurso pode ser concluído sem condução constante e as principais dificuldades observadas foram tratadas.

## Próxima entrega

Implementar o protótipo `/preparar` com componentes reutilizáveis, modelo religioso local, rascunho persistido no navegador e demonstração isolada. Conferir fontes antes de preencher a biblioteca demonstrativa. Verificar o percurso visualmente e executar TypeScript, lint e build. A integração com contas, banco, PDF e IA virá nos marcos descritos acima.
