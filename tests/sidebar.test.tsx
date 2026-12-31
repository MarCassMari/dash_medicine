import assert from "node:assert/strict";
import test from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";

import { AppSidebar } from "../app/(protected)/_components/app-sidebar";
import { SidebarProvider } from "../components/ui/sidebar";

test("a sidebar apresenta apenas navegação existente e identifica funcionalidades futuras", () => {
  const html = renderToStaticMarkup(
    createElement(SidebarProvider, null, createElement(AppSidebar)),
  );

  assert.match(html, /aria-label="Menu principal"/);
  assert.match(html, /aria-label="Fechar menu"/);
  assert.match(html, /Visão geral/);
  assert.match(html, /Orientação com IA/);
  assert.equal((html.match(/>Em breve</g) ?? []).length, 4);
  const links = [...html.matchAll(/<a\b[^>]*\bhref="([^"]+)"/g)].map((match) => match[1]);
  assert.deepEqual(links, ["/dashboard"]);
});