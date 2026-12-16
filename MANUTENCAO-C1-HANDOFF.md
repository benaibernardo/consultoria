# Manutenção Legado — C.1 | 16/12/2026

Base oficial: snapshot/webapp-legado-v15, 387c11102eec377d1a72db47e056b7d62c61c559.
Branch experimental: teste/legado-v15-cl01-historico.
Code.gs: commit 28649ef0071fdf4c414dc9705fc51d4bd3070c25, blob fbed2259fd962b097e28c61cf7a7fbd5df1b3939.
Prévia visual fiel ao candidato: previa-cl01-cl02-cl04-c1.html, commit 0ee199a3425751bebb74ccdc2a09e97ff3afc251, blob 958802a83cdfaa102f42fd10486388a2d6e227e7.
Baixar o HTML e abrir no navegador. RPC simulado, sem rede, sem produção, dados fictícios. Script de interface verificado como igual ao candidato, salvo o armazenamento isolado.

## Entregas
CL-01: identidade, histórico, referências translúcidas compatíveis com unidade, data discreta; opção C aprovada (Plus Jakarta Sans e Outfit).
CL-02: marcar série intermediária manualmente aciona descanso; botão de avanço não aciona duas vezes; última série não recebe descanso intermediário; grupos preservam descanso após rodada. PostRest continua separado.
CL-04: nome e prescrição maiores, títulos 14px, unidades 12px, valores 16px, data 11px; feedback e PSE colorida no card, sem modal adicional. Registro permanece confirmado pelo servidor, com payload estável para retry. Para sequência, PSE/nota continuam no último exercício e representam a sequência, sem alteração de contrato de dados.
CL-03: pagamento Asaas ainda não alterado.
CL-05: diagnóstico preliminar e roteiro de medição; não foi confirmada causa de latência.

## Verificações
41 verificações originais CL-01 e 29 de referências translúcidas foram aprovadas nas etapas anteriores; não foram reexecutadas integralmente no C.1.
19/19 novas verificações: registro bloqueado antes de concluir séries, descanso manual, última série, desmarcar, avanço sem duplicidade, descanso zero, série única, sequência, retry, conclusão, modal removido, texto incentivador, ausência de mock no Code.gs e destino sanitizado.
Sintaxe servidor/interface validada. Manifesto inalterado. Prévia e candidato têm mesma lógica de interface. Falta executar navegador real, regressão completa, modo escuro, mobile, PSE/observação persistidos após recarregar, erro/retry real simulado e integração com GAS de teste. Revisar especialmente abertura/recolhimento do card e postRest após recarregar, e visibilidade do feedback ao restaurar grupos. Não publicar antes de aprovação visual e integração.

## CL-05: desempenho
Comparar v15 original e C.1 na mesma conexão/dispositivo, mesma quantidade de exercícios e registros sintéticos. Medir ao menos 5 aberturas frias/quentes por variante, mediana e dispersão: tempo até treino visível, histórico, marcar série, confirmação de gravação, troca de exercício, número/duração de RPC, tamanho transferido/comprimido, renderização e long tasks. Usar DevTools Network/Performance e painel de execuções GAS em projeto restrito de ensaio. Instrumentar somente tempo/operação/contagem, sem tokens, e-mails, nomes ou conteúdo de treino. Separar espera de servidor de tempo de renderização. Priorizar reduzir chamadas redundantes, leitura de colunas/linhas desnecessárias e custo de carregar fontes. Preservar validação de acesso, isolamento, confirmação e idempotência. Não voltar à gravação sem confirmação só para parecer rápido.
HTML sanitizado original: 535307 caracteres. C.1: 738742 caracteres (aumentou principalmente porque Plus Jakarta Sans está em TTF incorporado, não significa latência proporcional). Avaliar WOFF2/subset licenciado com português, peso variável necessário, comparar antes/depois; não usar fonte externa se comprometer isolamento. Não realizar migração GitHub/Firebase antes do diagnóstico.

## Limpeza: inventário, não exclusão
main 2a9031b0b2e1ebd640aad67bfd42673e9a074757: index.html referencia apresentacao.css, logo, foto e cinco screenshots; apresentacao.css referencia Archivo-latin.woff2. Manter esses recursos (e licença) enquanto página pública depender deles. t/index.html depende de t/abrir-treino.js, manter rota. alunos/anamnese/gerador/portal são páginas de entrada/redirecionamento; confirmar usos externos antes de remover. webapp.html é versão antiga, candidato a arquivamento APÓS verificar links/rotas e referências externas. Não deletar por nome ou idade. Code.gs e appsscript.json são fonte de implantação sanitizada no snapshot/branch, não confundir com arquivos do Pages.
Prévias e relatórios de teste pertencem à branch de teste, não ao pacote de implantação. Conservar evidência até validação e rollback; após aprovação, arquivar branch e entregar pacote contendo apenas fonte GAS/manifesto e dependências realmente usadas. Não excluir main/snapshot/branches automaticamente. CSS do modal antigo ainda existe, candidato a remoção após verificação de cobertura e regressão. Revisar código legado sobrescrito, dependências, fontes duplicadas, URLs antigas e arquivos mortos com referências estáticas/dinâmicas antes de eliminar. Não mover recursos em produção até autorização específica.

## Handoff Codex (após aprovação visual)
GPT-6.2 Médio; Alto para bugs persistentes ou auditoria crítica. Começar da branch indicada. Preservar produção, main, snapshot e planilha real. Usar Apps Script/Sheets fictícios e restritos, confirmar fonte oficial. Executar comparação visual C.1, testes completos e medição CL-05. Corrigir somente regressões e gargalos demonstrados. Depois CL-03 em ensaio separado, PIX prioritário e cartão secundário via configuração autorizada, sem URL/pagamento real em teste. Propor lista de arquivos com razão e evidência de dependências antes de exclusão. Publicação é decisão separada.
