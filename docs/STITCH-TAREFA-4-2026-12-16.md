# Tarefa 4 - comparacao Stitch x previa x exportacao

Data: 16/12/2026. Resultado: **parcial**. As telas do Stitch foram inspecionadas na conta dona e a causa do `COHERENCE_FAILED` foi identificada. A comparacao com previa e ZIP do mesmo lead no CRM nao foi feita. Nenhuma geracao nova foi solicitada e nenhum gate foi alterado.

## Geracao analisada

- Restaurante Farroupilha, 14/10/2026, `designProductionId` `719e4c45-6122-46ea-8431-643c0eac7828`.
- Projeto Stitch `15578640122578686644`. Desktop `aed2f1168a2549ffa354b322ccc78a1d` (1280x5348); mobile `48b140bb72f542288f1430b6e7525546` (390 px).
- Resultado persistido pelo job: `PARTIAL` / `COHERENCE_FAILED` (`section membership mismatch`), com desktop `hero, location` e mobile `hero, about, services, contact, location`.

## Achado

O desktop tem as cinco secoes. Ids no HTML da tela (View Code no Stitch):

| Secao semantica | `id` no desktop | Reconhecido antes da correcao |
|---|---|---|
| hero | (sem id, contem o `h1`) | sim |
| about | `filosofia` | nao |
| services | `experiencias` | nao |
| contact | `reservas` | nao |
| location | `localizacao` | sim |

`extractStitchVisuals` so reconhece ids presentes em `sectionAliases`. A divergencia de secoes foi, portanto, um falso negativo do leitor. A correcao adiciona os tres aliases e um teste de regressao.

O status desta geracao continua `PARTIAL`: a correcao nao reprocessa jobs antigos, e outras verificacoes de coerencia ainda precisam passar numa nova execucao antes de qualquer `PAIRED`.

## Conteudo do Stitch sem origem no lead

O lead (OSM `node/353134374`) nao tem telefone, endereco, horario nem equipe. A tela desktop inclui, entre outros:

- nome "Terraco Botanico" (o negocio e Farroupilha);
- telefone `tel:+551130628840`;
- horario "Aberto hoje das 19h as 23h30";
- "Mariana Silveira, Chef Executiva";
- "+60 rotulos vivos catalogados".

Esses dados nao podem chegar a previa publicavel nem ao ZIP.

## Pendente

1. Apos o merge da correcao, reprocessar ou refazer a geracao deste lead (pode consumir cota do Stitch) e registrar o status real.
2. Comparar Stitch x previa x ZIP do mesmo lead em 390 e 1440 px, incluindo a ausencia do conteudo inventado listado acima.