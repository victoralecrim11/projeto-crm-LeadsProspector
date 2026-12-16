import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { CommercialReviewNotice } from "../../src/components/editor/CommercialReviewNotice";
import test from "node:test";
import assert from "node:assert/strict";
import { blueprint, context } from "../fixtures/siteFixture";
import { commercialReviewNotes, suggestConciseAbout } from "../../src/site-builder/commercialReview";
import { resolveHeroAction } from "../../src/site-builder/contactLinks";
import { renderSiteDocument } from "../../src/site-builder/renderer/SiteRenderer";
import { evaluatePublicationReadiness } from "../../src/site-builder/publicationGates";

test("abertura navega apenas para seções existentes sem liberar publicação comercial", () => {
  assert.deepEqual(resolveHeroAction(blueprint, context), { href: "#about", label: "Conhecer o negócio", commercial: false });
  assert.equal(resolveHeroAction({ ...blueprint, sections: { ...blueprint.sections, about: false } }, context), null);
  const services = { ...blueprint, services: [{ title: "Serviço", description: "", source: "known" as const }], sections: { ...blueprint.sections, services: true } };
  assert.equal(resolveHeroAction(services, context)?.href, "#services");
  const readiness = evaluatePublicationReadiness({ blueprint, context, contentReviewed: true });
  assert.equal(readiness.canExport, false);
  assert.equal(readiness.gates.find(gate => gate.id === "cta-conversion")?.status, "FAIL");
  for (const variant of ["minimal", "split", "full-bleed"] as const) {
    const html = renderSiteDocument({ ...blueprint, visual: { ...blueprint.visual, hero: variant } }, context);
    assert.match(html, /class="cta" href="#about"/);
    assert.match(html, /id="about"/);
    assert.doesNotMatch(html, /href="tel:|wa\.me|href="mailto:/);
  }
});

test("ação automática prioriza contato válido e não reutiliza promessa do canal ausente", () => {
  const contacts = { ...context, contact: { ...context.contact, phone: "3133333333", email: "contato@example.com" } };
  const requested = { ...blueprint, hero: { ...blueprint.hero, ctaType: "whatsapp" as const, ctaText: "Reservar no WhatsApp" } };
  assert.deepEqual(resolveHeroAction(requested, contacts), { href: "tel:+553133333333", label: "Ligar agora", commercial: true });
  for (const [phone, href] of [
    ["(31) 99999-9999", "tel:+5531999999999"],
    ["+55 31 3333-3333", "tel:+553133333333"],
    ["553133333333", "tel:+553133333333"],
    ["+1 415 555 2671", "tel:+14155552671"],
  ]) {
    assert.equal(resolveHeroAction(requested, { ...contacts, contact: { ...contacts.contact, phone } })?.href, href, phone);
  }
  assert.equal(resolveHeroAction(blueprint, { ...contacts, contact: { ...contacts.contact, whatsapp: "31999999999" } })?.label, "Conversar no WhatsApp");
  assert.equal(resolveHeroAction(blueprint, { ...contacts, contact: { ...contacts.contact, phone: "123" } })?.href, "mailto:contato@example.com");
});

test("orientações identificam dados ausentes e não confirmam serviços automaticamente", () => {
  const suggested = { ...blueprint, services: [{ title: "Almoço", description: "A confirmar", source: "ai_suggestion" as const }] };
  const notes = commercialReviewNotes(suggested, context);
  assert.equal(notes.length, 3);
  assert.match(notes.join(" "), /Contato ausente|Endereço completo|1 serviço/);
  assert.equal(suggested.services[0].source, "ai_suggestion");
  const complete = { ...context, contact: { ...context.contact, email: "contato@example.com", address: "Rua A, 123" } };
  assert.deepEqual(commercialReviewNotes(blueprint, complete), []);
});

test("concisão remove somente duplicatas exatas e preserva fatos únicos", () => {
  const facts = "Fundado em 1985. Aberto às 18h.";
  const unique = "Atendimento na Rua A, 123.";
  assert.equal(suggestConciseAbout(facts + "\n\n" + unique + "\n\n" + facts), facts + "\n\n" + unique);
  assert.equal(suggestConciseAbout(facts + "\n\n" + unique), null);
  assert.equal(suggestConciseAbout(""), null);
});

test("resumo da revisão comercial usa singular e plural", () => {
  const complete = { ...context, contact: { ...context.contact, email: "contato@example.com", address: "Rua A, 123" } };
  const one = { ...complete, contact: { ...complete.contact, address: "" } };
  const html = (ctx: typeof context) => renderToStaticMarkup(React.createElement(CommercialReviewNotice, { blueprint, context: ctx }));
  assert.match(html(one), /1 (<!-- -->)?orientação</);
  assert.match(html(context), /2 (<!-- -->)?orientações</);
});
