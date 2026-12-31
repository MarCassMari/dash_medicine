import { z } from "zod";

export const clinicFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, { message: "O nome é obrigatório." })
    .max(120, { message: "O nome deve ter no máximo 120 caracteres." }),
});