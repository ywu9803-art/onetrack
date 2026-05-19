import { notFound } from "next/navigation";
import { ReportView } from "@/components/ReportView";
import { getSupabaseAdmin } from "@/lib/supabaseAdmin";
import type { Submission } from "@/lib/types";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export default async function ResultPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const { data, error } = await getSupabaseAdmin()
    .from("submissions")
    .select("*")
    .eq("id", id)
    .single();

  if (error || !data) {
    notFound();
  }

  return <ReportView submission={data as Submission} />;
}
