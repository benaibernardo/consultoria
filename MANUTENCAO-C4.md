# C.4 — refinamento visual final
Branch experimental: teste/legado-v15-cl01-historico.
Base: C.3, 84e7c539aa50d0e2e596e1cc0d20156beab90e46.
Código: 614486dec327022915586db8ef68d55491e5f182 (blob 610b049335661006eaf5995ee7b73b85ef0b3b7d).
Prévia: previa-c4-validacao.html, 9fa28bfc02781a09f3ecc82425f8b424f95a1295.

Ajustes aprovados para implementação em teste: remover destaque/moldura do cabeçalho e da área de campos, manter divisões horizontais leves e ícones, acinzentar linhas concluídas, destacar exercício registrado com nome riscado e confirmação. Trimestral: R$ 417 total, equivalente a R$ 139/mês e economia de R$ 33 em três meses, comparado ao mensal de R$ 150. Não alterar valores, destinos, lógica de pagamento, histórico, descanso, grupos ou registro.

Validação: 18 verificações de estrutura, lógica preservada e pagamento aprovadas; comparação adicional do servidor inicialmente falhou por método de substituição de string no teste, depois passou com comparação direta de todas as linhas exceto getStudentPage_. Portanto 19 verificações aprovadas após correção do teste. Sintaxe válida, servidor idêntico à C.3, prévia com mesma interface e mock isolado. Ainda não executado em navegador real. Testar manualmente estados de conclusão, desmarcação, modo escuro, bi-set/tri-set, telas pequenas e pagamentos. Prévia não contém links reais do Asaas. Verificar condições comerciais antes da publicação.

Main e manifesto intactos. Nenhuma publicação, cobrança ou exclusão de arquivo operacional. Após aprovação visual, encerrar refinamento, seguir CL-05 e CL-06 e regressão integral no Codex conforme MANUTENCAO-C1-HANDOFF.md e MANUTENCAO-C3.md. GPT-6.2 Médio recomendado. Não migrar arquitetura nem publicar sem autorização específica.
