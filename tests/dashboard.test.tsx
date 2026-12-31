import assert from "node:assert/strict";
import test from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";

import { DashboardContent } from "../app/dashboard/components/dashboard-content";

test("o dashboard apresenta o acesso à prévia de orientação com IA", () => {
  const html = renderToStaticMarkup(createElement(DashboardContent, { name: "Pessoa de teste" }));

  assert.match(html, /Pessoa de teste/);
  assert.match(html, /Visão geral/);
  assert.match(html, /Orientação com IA/);
  assert.match(html, /Conhecer a prévia/);
});