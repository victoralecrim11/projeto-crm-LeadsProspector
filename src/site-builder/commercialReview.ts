import type { GeneratedSiteBlueprint, LeadSiteContext } from "./types";
import { confirmedContactLinks } from "./contactLinks";

export function commercialReviewNotes(blueprint: GeneratedSiteBlueprint, context: LeadSiteContext): string[] {
  const notes: string[] = [];
  if (!confirmedContactLinks(context).length) notes.push("Contato ausente ou inválido: confirme telefone, WhatsApp ou e-mail nos dados do lead antes de publicar.");
  const address = context.contact.address.trim();
  if (!address || address.toLocaleLowerCase("pt-BR") === context.business.city.trim().toLocaleLowerCase("pt-BR")) {
    notes.push("Endereço completo não informado. Confirme com o negócio se ele deve aparecer no site.");
  }
  const pending = blueprint.services.filter(service => service.source === "ai_suggestion").length;
  if (pending) notes.push(`${pending} serviço(s) sugerido(s): revise e confirme cada um na seção Serviços.`);
  if (blueprint.about.description.trim().split(/\s+/u).length > 100) {
    notes.push("Texto Sobre extenso: revise repetições e preserve endereço, horários e outros fatos confirmados.");
  }
  return notes;
}

/** Remove somente parágrafos idênticos; nenhuma informação única é resumida. */
export function suggestConciseAbout(text: string): string | null {
  const paragraphs = text.split(/\n\s*\n/u).map(part => part.trim()).filter(Boolean);
  const unique = [...new Set(paragraphs)];
  return unique.length < paragraphs.length ? unique.join("\n\n") : null;
}
