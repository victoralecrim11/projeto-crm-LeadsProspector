import React from "react";
import { commercialReviewNotes } from "../../site-builder/commercialReview";
import type { GeneratedSiteBlueprint, LeadSiteContext } from "../../site-builder/types";

export function CommercialReviewNotice({ blueprint, context }: { blueprint: GeneratedSiteBlueprint; context: LeadSiteContext }) {
  const notes = commercialReviewNotes(blueprint, context);
  if (!notes.length) return null;
  return <details className="rounded-xl p-3 bg-amber-950 text-amber-200 mb-3">
    <summary>Revisão comercial — {notes.length} {notes.length === 1 ? "orientação" : "orientações"}</summary>
    <ul className="list-disc pl-5 mt-2">{notes.map(note => <li key={note}>{note}</li>)}</ul>
    <p className="mt-2">Revise os dados deste projeto. A demonstração não substitui a revisão para publicação.</p>
  </details>;
}
