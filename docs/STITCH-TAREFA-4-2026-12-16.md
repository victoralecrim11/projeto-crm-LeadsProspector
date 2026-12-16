# Tarefa 4 - comparação Stitch x prévia x exportação

Data: 16/12/2026. Resultado: **não executada (bloqueada por acesso à fonte)**. Nenhuma geração nova foi feita e nenhum gate foi alterado.

## O que existe

- Geração real do restaurante Farroupilha, 14/10/2026, `designProductionId` `719e4c45-6122-46ea-8431-643c0eac7828`.
- Projeto Stitch `15578640122578686644`. Tela desktop `aed2f1168a2549ffa354b322ccc78a1d`; tela mobile principal `48b140bb72f542288f1430b6e7525546`.
- Resultado registrado pelo job: `PARTIAL` / `COHERENCE_FAILED` (`section membership mismatch`).
- Seções reconhecidas: desktop `hero, location`; mobile `hero, about, services, contact, location`. Fontes iguais nos dois (Playfair Display + Plus Jakarta Sans).

## O que impede a comparação visual

- Os `screenshotReference` salvos em `.stitch/runtime` retornam HTTP 403.
- O projeto em stitch.google.com responde "doesn't exist or isn't shared with you" sem login.

## Para retomar

1. Abrir o projeto logado na conta dona e exportar as telas desktop e mobile acima (ou deixar o navegador logado para o agente capturar).
2. Exportar o ZIP de demonstração do mesmo lead no CRM.
3. Comparar em 390 e 1440 px e registrar o resultado. A divergência de seções acima já impede PAIRED para esta geração; uma captura permite documentar as diferenças, não promover o resultado.