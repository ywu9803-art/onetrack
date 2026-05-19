import { Compass, Flame, ShieldAlert, Sparkles } from "lucide-react";
import type { Submission } from "@/lib/types";

type ArchetypeCardProps = {
  submission: Submission;
};

function InfoRow({
  label,
  value,
}: {
  label: string;
  value?: string | string[] | null;
}) {
  const text = Array.isArray(value) ? value.filter(Boolean).join(" / ") : value;
  return (
    <div className="rounded-md border border-line bg-white/70 p-3">
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">{label}</p>
      <p className="mt-1 text-sm font-semibold leading-6 text-ink">{text || "待生成"}</p>
    </div>
  );
}

export function ArchetypeCard({ submission }: ArchetypeCardProps) {
  return (
    <section className="rounded-lg border border-line bg-card p-5 shadow-soft sm:p-7">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-clay">
            Player Archetype
          </p>
          <h2 className="mt-2 text-2xl font-semibold text-ink">
            {submission.primary_archetype_label || "主原型生成中"}
          </h2>
          <p className="mt-2 max-w-3xl text-sm leading-6 text-muted">
            {submission.archetype_summary ||
              "系统会结合问卷、16种主线玩家原型分数和 AI 综合判断，生成你的长期复利方式。"}
          </p>
        </div>
        <span className="inline-flex w-fit items-center gap-2 rounded-md border border-line bg-white px-3 py-2 text-sm font-semibold text-ink">
          <Compass className="h-4 w-4 text-clay" aria-hidden="true" />
          {submission.processing_status === "completed"
            ? "已生成"
            : submission.processing_status === "failed"
              ? "生成失败"
              : "处理中"}
        </span>
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <InfoRow label="副原型" value={submission.secondary_archetypes} />
        <InfoRow label="当前玩家状态" value={submission.player_type_summary} />
        <InfoRow label="主要 Buff" value={submission.main_buff} />
        <InfoRow label="主要 Debuff" value={submission.main_debuff} />
        <div className="rounded-md border border-line bg-white/70 p-3 sm:col-span-2">
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-gold" aria-hidden="true" />
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
              推荐主线任务一句话
            </p>
          </div>
          <p className="mt-2 text-sm font-semibold leading-6 text-ink">
            {submission.recommended_mission || "待生成"}
          </p>
        </div>
      </div>

      {submission.main_buff || submission.main_debuff ? (
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <div className="flex gap-3 rounded-md bg-[#eef4e9] p-3 text-sm leading-6 text-[#3f5135]">
            <Flame className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            放大 Buff 时，不要把它当成天赋标签，而要转成可重复交付的资产。
          </div>
          <div className="flex gap-3 rounded-md bg-[#fff1e8] p-3 text-sm leading-6 text-[#7d4c38]">
            <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            管理 Debuff 时，优先设计机制，而不是靠意志力硬扛。
          </div>
        </div>
      ) : null}
    </section>
  );
}
