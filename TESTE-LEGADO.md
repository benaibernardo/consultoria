# Consultoria Legado — candidato de teste (16/12/2026)

## Fonte e escopo
- Base: `main`, commit `2a9031b0b2e1ebd640aad67bfd42673e9a074757`, arquivo `webapp.html`.
- Candidato: `webapp-teste.html`, commit `e2606a9b99136b059e257dcca7c2385ed5bb5862`.
- O original `webapp.html` permanece inalterado. Não publicar este arquivo, nem mesclar a branch automaticamente.
- Abra o HTML baixado do GitHub em um navegador. A aluna e os dados são fictícios; a API e a cobrança são simuladas, o estado é mantido apenas em memória. Recarregar a página reinicia o cenário. Fontes, ícones e bibliotecas visuais do original podem carregar de CDN.

## Decisões
- PIX em cima e cartão de crédito abaixo, identificado como Asaas; sem frase impondo preferência. Manter na futura versão real o link mensal Asaas já existente no original, confirmado pelo responsável.
- Carga anterior é referência separada, não preenche o registro atual.
- Confirmar cada série explicitamente. Descanso entre séries conforme prescrição; sem cronômetro entre séries se descanso zero ou série final. Preservado o comportamento original de descanso ao concluir exercício para avaliação.
- Confirmar gravação antes de marcar exercício como feito; não reenviar ao finalizar treino. Falha mantém valores disponíveis durante a sessão fictícia.

## Testes realizados
- Parse do JavaScript: OK.
- Oito checagens estáticas de isolamento e estrutura: OK (sem endpoint de produção, link de cobrança, fetch nativo, localStorage real ou redirecionamento, seis botões de pagamento, template de séries, CSP sem conexões).
- 13/13 verificações automatizadas do núcleo extraído do candidato, com objetos DOM/URL simulados: 1–4 séries, descanso zero, conclusão repetida, ordem, recuperação por aluna/exercício, registro vazio mais recente, ausência de correspondência, falha de gravação, retry idempotente, nova sessão, consulta isolada.
- Confirmada a manutenção do SHA original na branch main e do blob de webapp.html na branch de teste.

## Teste manual
1. Abra a aba Plano (estrela). Veja mensal e trimestral, PIX e cartão; os cliques mostram apenas simulação.
2. Abra Força & Carga e Remada baixa. Confira referências 15 kg / 12 e 17 kg / 10; campos atuais vazios. Conclua série 1 (60 s); conclua série 2 após descanso; conclua exercício e consulte Histórico.
3. Teste Agachamento (3 séries), Supino (1), Prancha (sem intervalo/carga externa) e Ponte de glúteos (4).
4. Use Simular falha ao salvar, conclua as séries, tente FEITO; verifique que os campos continuam acessíveis. Restaure gravação e tente novamente.
5. Finalize o treino, confira as referências da próxima sessão e a ausência de registros duplicados.

## Pendências antes de produção (GPT/Codex)
- Teste visual responsivo, navegador real e integração ponta a ponta ainda não executados.
- Confirmar versão publicada, schema de IDs do treino, formato de resposta e upsert do Apps Script; verificar registros reais ausentes sem alterá-los.
- Persistência real com chaves estáveis por aluna, treino, exercício e sessão; reconciliação de dados antigos sem ID/e-mail; comportamento após reabrir e trocar dispositivo; segurança de identificação, retries e falhas reais.
- Validar a regra de descanso entre exercícios e o comportamento de desfazer uma conclusão já salva. O candidato bloqueia reabertura após gravação; não é uma decisão definitiva.
- Separar código de demonstração das alterações de produção. Integrar somente após testes com base fictícia e autorização específica. Não migrar para a Consultoria 2.0.

Próximo passo: testar manualmente o candidato e registrar feedback; depois usar GPT ou Codex para ajustes e integração real conforme acessos necessários.
