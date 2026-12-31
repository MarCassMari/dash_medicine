"use client";

import { useState } from "react";
import { Activity, ArrowRight, ClipboardList, HeartPulse, LockKeyhole, Sparkles, Stethoscope, TriangleAlert } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export function DashboardContent({ name }: { name: string }) {
  const [tab, setTab] = useState("overview");
  const [symptoms, setSymptoms] = useState("");

  return (
    <main className="mx-auto max-w-6xl px-4 py-10 sm:px-8 sm:py-14">
      <div className="mb-8">
        <p className="mb-2 text-sm font-semibold text-teal-700">Seu espaço de cuidado</p>
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Olá, {name}</h1>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600 sm:text-base">
          Acompanhe sua clínica e conheça a prévia da área de orientação com inteligência artificial.
        </p>
      </div>

      <Tabs value={tab} onValueChange={setTab} className="gap-6">
        <TabsList aria-label="Seções do dashboard" className="h-auto w-full justify-start gap-1 overflow-x-auto rounded-xl bg-slate-200/70 p-1 sm:w-fit">
          <TabsTrigger value="overview" className="px-4 py-2.5"><Activity /> Visão geral</TabsTrigger>
          <TabsTrigger value="ai" className="px-4 py-2.5"><Sparkles /> Orientação com IA</TabsTrigger>
        </TabsList>

        <TabsContent value="overview">
          <div className="grid gap-5 md:grid-cols-[1.4fr_1fr]">
            <section className="rounded-2xl border border-teal-100 bg-white p-6 shadow-sm sm:p-8">
              <div className="flex size-11 items-center justify-center rounded-xl bg-teal-50 text-teal-700"><HeartPulse size={22} /></div>
              <p className="mt-6 text-xs font-bold tracking-widest text-teal-700 uppercase">Em desenvolvimento</p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight">Uma nova área de orientação</h2>
              <p className="mt-3 max-w-xl text-sm leading-6 text-slate-600">
                Explore o protótipo pensado para organizar informações sobre sintomas e, futuramente, apoiar orientações informativas.
              </p>
              <Button type="button" onClick={() => setTab("ai")} className="mt-6 bg-teal-700 text-white hover:bg-teal-800">
                Conhecer a prévia <ArrowRight />
              </Button>
            </section>
            <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              <div className="flex size-11 items-center justify-center rounded-xl bg-slate-100 text-slate-600"><ClipboardList size={22} /></div>
              <h2 className="mt-6 text-lg font-semibold">Gestão da clínica</h2>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                As áreas de pacientes, profissionais e agendamentos ainda estão em desenvolvimento.
              </p>
            </section>
          </div>
        </TabsContent>

        <TabsContent value="ai">
          <div className="grid items-start gap-5 lg:grid-cols-[1.35fr_0.85fr]">
            <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8" aria-labelledby="ai-title">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-bold tracking-widest text-teal-700 uppercase">Prévia da funcionalidade</p>
                  <h2 id="ai-title" className="mt-2 text-2xl font-semibold tracking-tight">Orientação com IA</h2>
                </div>
                <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-800">Não conectada</span>
              </div>
              <p className="mt-4 text-sm leading-6 text-slate-600">
                Esta é uma demonstração da futura área de sintomas. A análise por IA ainda não está disponível.
              </p>
              <div className="mt-7">
                <label htmlFor="symptoms-preview" className="text-sm font-semibold text-slate-800">Descrição de exemplo</label>
                <p id="symptoms-help" className="mt-1 text-sm leading-6 text-slate-500">Use apenas informações fictícias; não insira dados reais de pacientes.</p>
                <textarea
                  id="symptoms-preview"
                  aria-describedby="symptoms-help"
                  value={symptoms}
                  onChange={(event) => setSymptoms(event.target.value)}
                  maxLength={1000}
                  rows={6}
                  placeholder="Exemplo fictício: dor de cabeça há alguns dias..."
                  className="mt-3 w-full resize-y rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm leading-6 text-slate-900 placeholder:text-slate-400 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-100"
                />
                <div className="mt-2 flex justify-between gap-4 text-xs text-slate-500">
                  <span>Prévia temporária no navegador</span>
                  <span>{symptoms.length}/1000</span>
                </div>
              </div>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Button type="button" disabled><Sparkles /> Análise indisponível</Button>
                <Button type="button" variant="outline" disabled={!symptoms} onClick={() => setSymptoms("")}>Limpar exemplo</Button>
              </div>
              <p className="mt-4 text-xs leading-5 text-slate-500">Nenhuma análise é gerada. O texto não é enviado nem salvo por esta prévia e será perdido ao recarregar a página.</p>
            </section>

            <aside className="space-y-5">
              <section className="rounded-2xl border border-teal-100 bg-teal-50 p-6">
                <div className="flex items-center gap-2 text-teal-800"><Stethoscope size={19} /><h3 className="font-semibold">Atenção ao cuidado</h3></div>
                <p className="mt-3 text-sm leading-6 text-teal-950">Esta prévia não fornece diagnóstico, prescrição ou tratamento e não substitui a avaliação de um profissional de saúde.</p>
              </section>
              <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="flex items-center gap-2 text-slate-800"><LockKeyhole size={19} /><h3 className="font-semibold">Privacidade primeiro</h3></div>
                <p className="mt-3 text-sm leading-6 text-slate-600">A conexão com uma IA exige avaliar a proteção dos dados de saúde e as condições do serviço antes de ser habilitada.</p>
              </section>
              <section className="rounded-2xl border border-amber-200 bg-amber-50 p-6">
                <div className="flex items-center gap-2 text-amber-900"><TriangleAlert size={19} /><h3 className="font-semibold">Em caso de emergência</h3></div>
                <p className="mt-3 text-sm leading-6 text-amber-950">Procure atendimento imediato ou ligue para o SAMU pelo 192, no Brasil.</p>
              </section>
            </aside>
          </div>
        </TabsContent>
      </Tabs>
    </main>
  );
}