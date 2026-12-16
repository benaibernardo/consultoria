# Consultoria Legado — WebApp das alunas, versão 15

Snapshot da implantação que recebe os links individuais das alunas. Em 16/12/2026, a rota `t/abrir-treino.js` da `main` apontava para o mesmo endereço `/exec` exibido em **Gerenciar implantações**. A versão ativa era a **15**, publicada em 02/12/2026 às 15h45, horário de Brasília. A implantação executa como a conta responsável e permite abrir a página sem login Google. O código individual é validado no servidor antes de acessar os dados.

- Projeto **Consultoria Legado — Gravação das duas alunas**. [Editor do projeto](https://script.google.com/home/projects/1x8livKA8cn0XxT7TaIF2OEZFvE0YbaYCZHR4Lt2XbOM2R3s4MIu2b2nD/edit)
- Endereço-base da implantação. [WebApp em produção](https://script.google.com/macros/s/AKfycby0NAGinuGR8NuE7O-UnX4WLX7y7cDRrcYOPnqGye_SVHW9Mk-pTPTrtI3gPawS0WQRbA/exec)
- Rota de origem conferida no GitHub. [Atalho público de treino](https://github.com/benaibernardo/consultoria/blob/main/t/abrir-treino.js)

## Arquivos e dependências

- `Code.gs` corresponde a **Código.gs** no histórico do Apps Script. Contém `doGet`, a API `studentRequest`, a validação de acesso, o histórico e a renovação. `getStudentPage_` contém a página HTML, CSS e JavaScript como uma string JSON. As fontes Archivo e Outfit e a biblioteca de QR Code estão embutidas com suas licenças.
- `appsscript.json` é o manifesto da versão 15, com V8, fuso `America/Sao_Paulo` e escopo do Google Sheets. Os arquivos foram copiados do histórico da versão 15 com finais de linha LF. O manifesto foi preservado.
- O servidor usa Apps Script e Google Sheets. `schemas_` e `renewalTable_` definem as abas e cabeçalhos exigidos. A planilha usa a aba `_ControleMigracao` para validar seu marcador. O navegador usa o serviço `google.script` para falar com o servidor. Não há instalação de dependências para a inspeção local.
- Os valores de renovação são lidos de Script Properties. As chaves incluem `RENEWAL_ENABLED`, `RENEWAL_AVULSO_PIX`, `RENEWAL_MENSAL_PIX`, `RENEWAL_MENSAL_URL` e `RENEWAL_CARD_IDS`. As propriedades e seus valores não integram o snapshot.

## Diferenças do original

O identificador da planilha em `book_` ficou vazio para impedir gravação acidental em produção. As três chaves do cadastro fixo de treinos migrados foram substituídas por identificadores fictícios, preservando as modalidades. O número fixo do WhatsApp foi removido. A cópia contém código e configuração de execução, sem conteúdo das planilhas, códigos individuais ou credenciais.

| Arquivo | SHA-256 com finais LF |
|---|---|
| `Code.gs` original | `29a657169998ce7b3bbc99bbdefe285ee2f8787c5e2ee10c519f016e774c13d3` |
| `Code.gs` nesta branch | `838bca6cf0c0f22fff28c487f245520935fa048638adb51c2355f4cce1d1c863` |
| `appsscript.json` original e nesta branch | `19242aad4bcf4237333b908e54457da92101ab6d894a9c2cfa18073a9fbdf4f3` |

## Teste e publicação futura

1. Use `node --check --input-type=commonjs < Code.gs` em um shell que aceite redirecionamento de entrada. No PowerShell, use `Get-Content -Raw Code.gs | node --check --input-type=commonjs`. Para ler a página embutida, localize a linha `function getStudentPage_(){return ...;}` e decodifique a string retornada com `JSON.parse`. A página isolada no navegador precisa de uma simulação do serviço `google.script` para testar chamadas ao servidor.
2. Para testar o fluxo completo, crie **um projeto Apps Script e uma planilha de teste separados**, copie os dois arquivos e preencha o ID da planilha de teste em `book_`. Reproduza os cabeçalhos definidos no código e configure `_ControleMigracao!A2` com o marcador esperado. Use treinos, acessos e pagamentos fictícios. Configure a implantação de teste para acesso restrito ao responsável. Para simular pagamento, use valores fictícios em um ambiente isolado, sem enviar cobrança real.
3. Confira acesso e gravação com uma ficha fictícia em computador e celular. Para cada mudança, salve o resultado, a revisão do Git e as pendências no handoff. Mantenha a versão 15 como referência para comparar o comportamento existente.
4. Com aprovação para publicar, releia a implantação e a versão ativas, compare o código revisado com o código ativo e confirme o destino de gravação e a configuração de produção diretamente no projeto. Crie uma versão e atualize a implantação existente para conservar os links. Confira a abertura e o histórico. Em caso de regressão, volte a implantação para a versão anterior confirmada no início da publicação. [Gerenciar implantações](https://developers.google.com/apps-script/concepts/deployments) · [Testar um WebApp](https://developers.google.com/apps-script/guides/web)

## Pautas para o ChatGPT

- **Histórico e recuperação de cargas anteriores.** Começar por `studentHistoryLoads`, `guideHistoryLoad` e `renderHistoryUI`. Conferir registros legados e a identificação do exercício incluindo série e unidade.
- **Descanso automático entre séries.** Revisar `guideToggleSeries`, `advanceGuidedSeries` e `openGuidedTimer`. Testar série intermediária, última série e exercícios em sequência.
- **PIX e cartão de crédito via Asaas.** Revisar `renewalStudentRequest_` e a tela de renovação. Manter o PIX visualmente prioritário e o cartão como opção clara. Usar apenas dados fictícios no teste.

Pela Diretriz Global de Desenvolvimento Híbrido v1.0, partir deste snapshot para planejamento, revisão e propostas no ChatGPT. Ao voltar para o Work para integrar, testar ou publicar, informar a branch e o commit exatos, decisões aprovadas, arquivos alterados, testes, pendências e próximo passo. Esta branch é somente a referência inicial para desenvolvimento.
