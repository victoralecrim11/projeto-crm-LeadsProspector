# Tarefas — qualidade comercial do Site Builder

## 1. Rodapé sem atendimento vazio
Dependências: nenhuma. Escopo: pequeno.
Arquivos: `src/site-builder/sections/footer/index.tsx`, `tests/services/footerConversion.test.ts`, baseline de renderização.
- [x] Omitir coluna e título Atendimento no modo final quando não houver contatos válidos.
- [x] Preservar contatos confirmados e o aviso de canais em confirmação no modo demonstração.
- [x] Ajustar colunas conforme blocos presentes, sem espaço reservado vazio.
Verificação automatizada concluída: 5 testes focados, 425 na suíte completa, lint e build aprovados. Inspeção visual do incremento em desktop/mobile ainda pendente.

## 2. Abertura com ação útil
Dependência: tarefa 1. Escopo: médio; identificar variante do hero e seus testes antes da edição.
- [x] Usar contato confirmado quando disponível; sem contato, permitir navegação para seção existente, sem simular reserva ou WhatsApp.
- [x] Manter nome e descrição rastreáveis ao negócio; não inferir horários, especialidades ou diferenciais.
- [x] Preservar a mesma ação no preview e no HTML exportado.
Arquivos prováveis: variantes de hero, `contactLinks`, testes de renderização/exportação.
Verificação: cenários com/sem contato, teclado, 390/1440 px e exportação.

## Checkpoint após tarefas 1–2
- [x] Suíte e build aprovados; revisão visual do mesmo projeto nos dois tamanhos.
- [x] Evidências registradas sem afirmar homologação PAIRED.

## 3. Conteúdo e dados pendentes
Dependência: tarefa 2. Escopo: médio, dividido por editor e geração se necessário.
- [x] Editor identifica contato/endereço ausentes e conteúdo sugerido que precisa de confirmação.
- [x] Sugerir texto mais conciso sem remover fatos verificados ou rótulos de revisão.
- [x] Exportação final conserva gates; demonstração apresenta pendências sem inventar dados.
Arquivos prováveis: editor existente, `publicationGates`, testes `demoExport`.
Verificação: persistência após reload, demonstração/final e ausência de contatos fictícios.

Verificação de 16/12/2026 (build local, Edge headless): CTA em 390/1440 px nos cenários WhatsApp, telefone, e-mail, serviços e sobre; mesma ação na prévia e no ZIP de demonstração (WhatsApp, telefone, e-mail, sobre); sugestão de concisão persistiu após salvar e recarregar; gates cobertos por testes automatizados; rodapé da Tarefa 1 inspecionado com e sem contato. Sem teste dedicado de navegação por teclado; sem homologação PAIRED.

## 4. Comparação visual e próximo marco
Dependência: tarefa 3 e referência Stitch acessível da mesma geração. Escopo: revisão delimitada por nicho.
- [ ] Comparar fonte, prévia e exportação nos tamanhos desktop/mobile.
- [ ] Registrar diferenças e resultado PAIRED/PARTIAL real, sem alterar gates.
- [ ] Atualizar dependências do Site Studio antes de iniciar sua implementação.
Arquivos: relatórios em `docs/`, plano existente do Site Studio e fixtures somente quando justificadas.
Verificação: evidências rastreáveis; não substituir validação ao vivo por fixtures.

Situação em 16/12/2026: **bloqueada**. A geração Farroupilha de 14/10 (projeto Stitch `15578640122578686644`, PARTIAL/COHERENCE_FAILED) existe, mas as capturas salvas expiraram (HTTP 403) e o projeto não abre sem login na conta Google dona dele. Detalhes em `docs/STITCH-TAREFA-4-2026-12-16.md`.

## Registro do backlog
- [x] Reconciliar commits da sessão e geração Farroupilha com a memória histórica.
- [x] Registrar melhorias observadas e sequência, sem duplicar roadmap de features futuras.
- [x] Reconciliar numeração histórica das fases de mídia antes de executá-las. (16/12: fonte canônica é `openspec/changes/site-builder-media-pipeline/tasks.md`: C.0 e C.1 concluídas, C.2 mídia do negócio, C.3 ilustração por IA, C.4 otimização. Não existe C.5 definida.)
