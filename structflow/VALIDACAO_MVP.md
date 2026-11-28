# Validação do MVP — 18/10/2026

## Correções desta rodada

- O modo de exemplo agora guarda o rascunho pessoal separadamente da última versão salva. Uma edição que falhou ao salvar não passa a ser considerada salva ao abrir o exemplo.
- Aviso de saída por links quando há texto não salvo, inclusive durante a consulta ao exemplo. A proteção ao fechar/recarregar a aba considera o rascunho pessoal.
- Gravação com comparação da versão esperada: uma edição antiga não substitui uma versão diferente nem recria um discurso removido. Eventos de armazenamento continuam pausando a edição conflitante.
- Navegação por âncoras não remonta toda a página apenas por mudar o fragmento da URL.

## Evidências automatizadas

- 21 testes de dados passaram: recuperação, migração, duplicação independente, exclusão, preservação de texto importado, estruturas, transições, tempo e conflitos entre versões.
- Build de produção passou, incluindo lint e TypeScript. Home, preparador e Meus discursos responderam HTTP 200 no servidor de produção local.
- Teste de geração de PDF em memória: texto curto em uma página e texto longo (120 parágrafos) em seis páginas; assinatura PDF válida nos dois casos.
- A geração em memória não valida fonte, recorte, espaçamento ou paginação visual.

## Bloqueios de validação visual

O inventário de automação retornou nenhum navegador ou aplicativo conectado. Não foi possível executar testes de clique, teclado, viewport móvel, download no navegador ou diálogo de impressão. Poppler também não está disponível no PATH para renderizar o PDF.

## Roteiro de teste interativo pendente

Usar discursos descartáveis, sem apagar a coleção pessoal para testar.

1. Criar um discurso, preencher as quatro etapas, recarregar e conferir título, texto, ordem e etapa.
2. Criar um segundo discurso, voltar a Meus discursos e conferir que o primeiro permanece intacto.
3. Duplicar o primeiro, editar a cópia e confirmar que o original não mudou. Cancelar uma exclusão e depois excluir somente a cópia.
4. Abrir o exemplo, alterá-lo e sair: o discurso pessoal deve reaparecer intacto.
5. Abrir o mesmo discurso descartável em duas abas; editar em uma e verificar que a outra pausa o salvamento. Conferir também exclusão em uma aba com edição aberta na outra.
6. Em perfil de teste separado, simular falha de armazenamento. Conferir aviso de salvamento, exportação do texto e cancelamento da saída por links. Testar botões voltar/avançar do navegador separadamente; a proteção por clique não cobre toda navegação programática.
7. Testar 360 px e desktop: logo, menu, companheiro recolhido/aberto, rolagem dos painéis, campos, teclado e foco.
8. Baixar e abrir PDF com acentos, título longo e várias páginas. Conferir começo/fim do texto, quebras e numeração; imprimir sem controles do editor.
9. Pedir a algumas pessoas que preparem um discurso sem explicação prévia. Anotar onde precisaram de ajuda.

Situação: base automatizada aprovada nesta rodada; piloto ainda depende da validação interativa e visual. A coleção local não substitui cópias exportadas e não sincroniza entre dispositivos.
