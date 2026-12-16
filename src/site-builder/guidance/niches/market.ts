import { referenceBriefSchema, type ReferenceBrief } from '../../contracts/index.js';

// Curated research, checked 2026-12-16. Only reusable patterns, never lead data.
const research = {
  dentistry: {
    references: [
      { url: 'https://www.hellotend.com/site/home', reason: 'CTA de agendamento repetido, serviços separados, localização acessível.' },
      { url: 'https://www.swiss-smile.com/', reason: 'Busca por unidade e acesso ao atendimento na arquitetura de navegação.' },
      { url: 'https://www.implart.com.br/', reason: 'Referência brasileira: hierarquia de especialidades e identificação profissional; não reutilizar alegações.' },
    ],
    patterns: ['Contato direto no Hero e no fechamento.', 'Separar especialidades de credenciais verificadas.', 'Hierarquia clara e leitura confortável; composição clínica com espaço negativo.'],
    avoid: ['Não transferir serviços, resultados, prêmios ou depoimentos das referências.', 'Não prometer resultados clínicos.', 'Não afirmar posicionamento premium como fato do lead.'],
  },
  restaurant: {
    references: [
      { url: 'https://www.evvai.com.br/', reason: 'Navegação curta; acesso a reservas; apresentação editorial do menu.' },
      { url: 'https://www.restaurantemani.com.br/', reason: 'Gastronomia, ambiente e identidade em percursos distintos; reservas recorrentes.' },
      { url: 'https://lasai.com.br/', reason: 'Narrativa, menu e reserva em sequência; galeria separada.' },
    ],
    patterns: ['Composição editorial com título amplo e ritmo assimétrico.', 'Menu confirmado antes de narrativa longa; contato para reserva no fechamento.', 'Ambiente e gastronomia dependem de imagens reais autorizadas, pendentes para Fase C.'],
    avoid: ['Não copiar pratos, preços, chef, prêmios ou horários.', 'Não simular reserva confirmada em um link de contato.', 'Não inventar ambiente ou fotografias reais.'],
  },
  barbershop: {
    references: [
      { url: 'https://www.murdocklondon.com/', reason: 'Apresentação direta de serviços de barbearia, tom clássico e agendamento claro.' },
      { url: 'https://www.fellowbarber.com/', reason: 'Estética contemporânea urbana, agendamento separado por cidade e serviços em página própria.' },
      { url: 'https://www.barbeariacorleone.com.br/', reason: 'Referência brasileira: identidade vintage de barbearia clássica, lista de serviços e unidades; não inventar filiais.' },
    ],
    patterns: [
      'Contraste escuro ou neutro quente com foco em serviços essenciais e agendamento.',
      'Tipografia de títulos robusta ou geométrica; tipografia de corpo limpa e legível.',
      'Destaque para cuidados masculinos, atmosfera de acolhimento e facilidade de contato direto.',
    ],
    avoid: [
      'Não inventar barbeiros, fotos de cortes realizados ou preços que o lead não informou.',
      'Não transferir promoções ou marcas de produtos das referências para o lead.',
      'Não simular agendamento com backend sem confirmação de integração.',
    ],
  },
} as const;
export type PilotNiche = keyof typeof research;
export function marketReferenceKey(niche: string, subNiche = 'unspecified', positioning = 'premium-design', version = 1) {
  return JSON.stringify([niche, subNiche, positioning, version]);
}
const researchedAt = '2026-12-16T13:00:00.000Z';
let staleWarningShown = false;
export function isMarketReferenceStale(now = new Date()): boolean {
  return now.getTime() - Date.parse(researchedAt) > 90 * 86400000;
}
export function getMarketReference(niche: string, now = new Date()): ReferenceBrief {
  // Pesquisa antiga não pode impedir a geração de sites: avisa uma vez e segue com as referências curadas.
  if (!staleWarningShown && isMarketReferenceStale(now)) {
    staleWarningShown = true;
    console.warn(`[market] Referências de mercado desatualizadas (pesquisa de ${researchedAt.slice(0, 10)}, mais de 90 dias). Revisar a curadoria.`);
  }
  
  if (niche in research) {
    return referenceBriefSchema.parse({ version: 1, id: `${niche}-market-v1`, niche, researchedAt, ...research[niche as PilotNiche] });
  }

  // Fallback for non-pilot niches
  return referenceBriefSchema.parse({
    version: 1,
    id: `${niche}-market-v1`,
    niche,
    researchedAt,
    references: [{ url: 'https://example.com/reference', reason: 'Referência genérica estrutural para layout padrão.' }],
    patterns: ['Priorizar estrutura limpa e profissional.', 'Apresentar informações de forma clara e acessível.', 'Garantir chamadas para ação objetivas.'],
    avoid: ['Não copiar conteúdo de terceiros.', 'Não inventar serviços ou qualificações não confirmadas.', 'Não exagerar em elementos visuais desnecessários.'],
  });
}
