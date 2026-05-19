import { NextResponse } from "next/server";
import { scoreArchetypes } from "@/lib/archetypes";
import { generateBaziChart } from "@/lib/bazi";
import { generateLifeMissionReport, PROMPT_VERSION } from "@/lib/openai";
import { getSupabaseAdmin } from "@/lib/supabaseAdmin";
import { inputToSubmissionInsert } from "@/lib/utils";
import { careerFormSchema } from "@/lib/validators";

export const runtime = "nodejs";
export const maxDuration = 60;

export async function POST(request: Request) {
  let submissionId: string | null = null;

  try {
    const body = await request.json();
    const parsed = careerFormSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          error: "表单校验失败",
          details: parsed.error.flatten().fieldErrors,
        },
        { status: 400 },
      );
    }

    const input = parsed.data;
    const supabase = getSupabaseAdmin();
    const { data, error } = await supabase
      .from("submissions")
      .insert(inputToSubmissionInsert(input))
      .select("id")
      .single();

    if (error || !data?.id) {
      throw new Error(error?.message || "创建提交记录失败");
    }

    const id = data.id as string;
    submissionId = id;
    const archetypeScores = scoreArchetypes(input);

    await supabase
      .from("submissions")
      .update({ archetype_scores: archetypeScores })
      .eq("id", id);

    const baziChart = await generateBaziChart(input);

    await supabase
      .from("submissions")
      .update({ bazi_chart_json: baziChart })
      .eq("id", id);

    const { report, summary } = await generateLifeMissionReport(
      input,
      baziChart,
      archetypeScores,
    );

    const { error: updateError } = await supabase
      .from("submissions")
      .update({
        agent_report: report,
        processing_status: "completed",
        model_used: process.env.OPENAI_MODEL || "gpt-5.5",
        prompt_version: PROMPT_VERSION,
        primary_archetype: summary.primaryArchetype ?? null,
        primary_archetype_label: summary.primaryArchetypeLabel ?? null,
        secondary_archetypes: summary.secondaryArchetypes ?? [],
        archetype_summary: summary.archetypeSummary ?? null,
        player_type_summary: summary.playerTypeSummary ?? null,
        main_buff: summary.mainBuff ?? null,
        main_debuff: summary.mainDebuff ?? null,
        recommended_mission: summary.recommendedMission ?? null,
      })
      .eq("id", id);

    if (updateError) {
      throw new Error(updateError.message);
    }

    return NextResponse.json({
      id,
      processingStatus: "completed",
      report,
      summary,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "未知错误";

    if (submissionId) {
      const id = submissionId;
      try {
        await getSupabaseAdmin()
          .from("submissions")
          .update({
            processing_status: "failed",
            error_message: message,
            model_used: process.env.OPENAI_MODEL || "gpt-5.5",
            prompt_version: PROMPT_VERSION,
          })
          .eq("id", id);
      } catch {
        // Avoid hiding the original failure.
      }
    }

    return NextResponse.json(
      {
        id: submissionId,
        processingStatus: "failed",
        error: message,
      },
      { status: submissionId ? 200 : 500 },
    );
  }
}
