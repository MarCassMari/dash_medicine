import assert from "node:assert/strict";
import test from "node:test";
import { createTableRelationsHelpers, extractTablesRelationalConfig, One } from "drizzle-orm";

import * as schema from "../db/schema";
import { clinicFormSchema } from "../lib/clinic-schema";

test("valida e normaliza o nome da clínica", () => {
  assert.equal(clinicFormSchema.parse({ name: "  Clínica Central  " }).name, "Clínica Central");
  assert.equal(clinicFormSchema.safeParse({ name: "   " }).success, false);
  assert.equal(clinicFormSchema.safeParse({ name: "a".repeat(121) }).success, false);
  assert.equal(clinicFormSchema.safeParse({ name: 123 }).success, false);
});

test("relaciona agendamentos pelas respectivas chaves", () => {
  const { tables } = extractTablesRelationalConfig(schema, createTableRelationsHelpers);
  const relations = tables.appointmentsTable.relations;

  for (const [name, field] of Object.entries({
    clinic: "clinic_id",
    patient: "patient_id",
    doctor: "doctor_id",
  })) {
    const relation = relations[name];
    assert.ok(relation instanceof One);
    assert.equal(relation.config?.fields[0].name, field);
  }
});