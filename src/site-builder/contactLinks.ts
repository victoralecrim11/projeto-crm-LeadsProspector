import type { GeneratedSiteBlueprint, LeadSiteContext } from "./types.js";
import { phoneDigits, whatsappDigits } from "./context.js";

export interface ConfirmedContactLink {
  kind: "phone" | "whatsapp" | "email";
  href: string;
  label: string;
}

export function confirmedContactLinks(context: LeadSiteContext): ConfirmedContactLink[] {
  const links: ConfirmedContactLink[] = [];
  const phone = phoneDigits(context.contact.phone);
  const whatsapp = whatsappDigits(context.contact.whatsapp);
  if (phone) links.push({ kind: "phone", href: "tel:+" + phone, label: context.contact.phone });
  if (whatsapp) links.push({ kind: "whatsapp", href: "https://wa.me/" + whatsapp, label: "Conversar no WhatsApp" });
  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(context.contact.email)) {
    links.push({ kind: "email", href: "mailto:" + context.contact.email, label: context.contact.email });
  }
  return links;
}

export function resolveCtaHref(blueprint: GeneratedSiteBlueprint, context: LeadSiteContext): string {
  const links = confirmedContactLinks(context);
  if (blueprint.hero.ctaType === "contact") return blueprint.sections.contact && links.length ? "#contact" : "";
  return links.find((link) => link.kind === blueprint.hero.ctaType)?.href ?? "";
}

/** Resolve uma ação útil sem transformar navegação em conversão comercial. */
export function resolveHeroAction(blueprint: GeneratedSiteBlueprint, context: LeadSiteContext) {
  const requested = resolveCtaHref(blueprint, context);
  if (requested) return { href: requested, label: blueprint.hero.ctaText || 'Entrar em contato', commercial: true };
  const links = confirmedContactLinks(context);
  const contact = links.find(link => link.kind === 'whatsapp')
    ?? links.find(link => link.kind === 'phone') ?? links.find(link => link.kind === 'email');
  if (contact) return {
    href: contact.href,
    label: contact.kind === 'whatsapp' ? 'Conversar no WhatsApp' : contact.kind === 'phone' ? 'Ligar agora' : 'Enviar e-mail',
    commercial: true,
  };
  if (blueprint.sections.services && blueprint.services.length) return { href: '#services', label: 'Conhecer os serviços', commercial: false };
  if (blueprint.sections.about) return { href: '#about', label: 'Conhecer o negócio', commercial: false };
  return null;
}
