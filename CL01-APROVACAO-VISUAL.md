# CL-01 — aprovação visual de referências translúcidas

Base oficial: snapshot/webapp-legado-v15, 387c11102eec377d1a72db47e056b7d62c61c559.
Candidato funcional Code.gs: 795fe5c56477e0900c0cee2ae73f8bf57a650deb (inalterado nesta etapa).
Branch: teste/legado-v15-cl01-historico.

## Comparação para aprovação
- A: previa-v15-cl01.html, 8760dbb2a293812c4d8a5c94efd256e81af2d068 — referência antes do ajuste de densidade visual.
- B: previa-cl01-b-placeholders.html, 2bd63a4d987dac0fcc27ec9b889691afbd2ad805 — Archivo e referências dentro dos campos.
- C: previa-cl01-c-tipografia.html, 01333e79e7761bc4dec19f9b2c829821cbded2e2 — mesma lógica de B, Plus Jakarta Sans para interface e Outfit para títulos/números.
Baixar HTML e abrir localmente. Somente dados fictícios, RPC simulado, armazenamento em memória, bloqueio de conexões e pagamentos. Sem publicação.

## Escopo
- Valores anteriores como placeholder, nunca como value, rascunho ou desempenho atual. Travessão sem referência segura.
- Data/origem uma vez por exercício. Histórico completo permanece em sua aba; texto legado ambíguo não é convertido.
- Referência aparece somente com unidade compatível; segundos sem identificação de execução/carga não são inferidos. Preservar os valores atuais ao trocar unidade conforme comportamento original.
- Métodos especiais: correspondência por rótulo e unidade, sem presumir redução como carga inicial.
- B e C têm JS idêntico. C contém as fontes variáveis originais do Google Fonts e licenças SIL OFL; para futura integração avaliar tamanho e subconjuntos de caracteres.
- Não alterar descanso, pagamentos nem redesenhar telas nesta etapa.

## Validação
26/26 verificações adicionais: formatos, séries, números decimais, zero, unidades incompatíveis, ambiguidades, Drop-set, Back-off, Rest-Pause, uso de placeholder e serialização preservada. Mais três verificações de markup: valor atual vazio, preenchido e unidade incompatível. As 41 verificações anteriores da CL-01 permanecem registradas no chat; não foram reexecutadas integralmente nesta rodada. Sintaxe dos scripts validada; B/C JS idêntico. Navegador real e integração Apps Script ainda pendentes.

## Próximo passo
Benai escolhe B ou C após inspeção visual, inclusive contraste em modo escuro. Só então incorporar ao candidato Code.gs (transferir as alterações em guidePriorFields, guidePriorPlaceholder, guideSeriesMethodMarkup, renderExercise, guideSeriesField, guideEditSeries e CSS; não transferir o mock nem banner).
Handoff ao Codex para refinamento, regressão e integração em projeto Apps Script e planilha fictícios. Verificar atualizações de referências após gravação, reabertura, isolamento de entregas, métodos especiais, telas pequenas e falhas de gravação. Não publicar sem aprovação específica. Manter main, snapshot, implantação e planilha real preservados.
