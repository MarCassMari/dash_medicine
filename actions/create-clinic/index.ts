"use server";

import { db } from "@/db";
import { clinicsTable, usersToClinicsTable } from "@/db/schema";
import { auth } from "@/lib/auth";
import { clinicFormSchema } from "@/lib/clinic-schema";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

export const createClinic = async (name: string) => {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session?.user) throw new Error("Unauthorized");

  const validated = clinicFormSchema.parse({ name });

  await db.transaction(async (tx) => {
    const [clinic] = await tx.insert(clinicsTable).values(validated).returning();
    await tx.insert(usersToClinicsTable).values({
      userId: session.user.id,
      clinicId: clinic.id,
    });
  });

  redirect("/dashboard");
};