
import { auth } from "@/lib/auth";
import SingOutButton from "./components/sign-out-button";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { db } from "@/db";
import { eq } from "drizzle-orm";
import { usersToClinicsTable } from "@/db/schema";
import { DashboardContent } from "./components/dashboard-content";

const DashboardPage = async () =>{

   const session = await auth.api.getSession({
    headers: await headers(),
   });
   if(!session?.user){
     redirect("/authentication");
   }
  //Validar os dados do usuário atual - validando se o user id atual é igual ao user id da tabela. 
  const clinicas = await db.query.usersToClinicsTable.findMany({
    where: eq(usersToClinicsTable.userId, session.user.id)
  });

  if(clinicas.length === 0){
    redirect("/clinic-form");
  }
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-8">
          <div>
            <p className="text-xs font-bold tracking-[0.18em] text-teal-700 uppercase">Dash Medicine</p>
            <p className="mt-1 text-sm text-slate-500">Área da clínica</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="hidden text-right sm:block">
              <p className="text-sm font-semibold">{session.user.name}</p>
              <p className="text-xs text-slate-500">{session.user.email}</p>
            </div>
            <SingOutButton />
          </div>
        </div>
      </header>
      <DashboardContent name={session.user.name} />
    </div>
  );

};

export default DashboardPage;