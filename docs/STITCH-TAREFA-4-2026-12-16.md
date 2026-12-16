# Tarefa 4 - comparacao Stitch x previa x exportacao

Data: 16/12/2026. Resultado: **concluida por replay**. A causa do `COHERENCE_FAILED` foi identificada e corrigida (PR #25), e Stitch, previa e ZIP do mesmo lead foram comparados (secao "Replay apos a correcao"). Nenhuma geracao nova foi solicitada e nenhum gate foi alterado.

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

## Replay apos a correcao (main `00786eb`)

As duas telas existentes foram baixadas por `get_screen` (leitura, sem geracao) e o replay rodou sobre uma copia temporaria de `.stitch/runtime`, com timestamps renovados so na copia por causa do TTL de 60 min. O job original nao foi alterado.

| Verificacao | Resultado |
|---|---|
| Secoes lidas no desktop, leitor corrigido | `hero, about, services, contact, location` |
| Consumidor real, artefatos antigos | `PARTIAL` (`section membership mismatch`) |
| Consumidor real, secoes desktop relidas | `PAIRED`, 3 alternativas |
| Previa demo x `index.html` do ZIP demo | identicos byte a byte |
| Conteudo inventado pelo Stitch nos 7 arquivos do ZIP | nenhum dos termos verificados |
| Links `tel:`, `mailto:`, `wa.me` | nenhum |
| Overflow horizontal em 390 e 1440 px | 0 px nos dois |

O site foi montado de forma deterministica (`blueprintFromDesign` + `constrainBlueprint`, modo demo, sem servicos sugeridos); a etapa de texto por LLM nao foi executada.

## Diferencas Stitch x site do CRM

- Mantidos: paleta terracota, Playfair Display nos titulos, hero dividido no desktop.
- Sem fotos: o CRM usa bloco de cor e inicial do nome (imagens do Stitch nao sao assets licenciados).
- Sem secao de servicos: o lead nao tem servicos confirmados.
- Contato e localizacao aparecem como "em confirmacao", sem formulario, mapa ou horario.

## Pendencia visual encontrada

- Em 390 px ha um vazio de cerca de 100 px entre o bloco colorido do hero e a linha "Restaurante em Belo Horizonte".