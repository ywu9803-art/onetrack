"use client";

import Link from "next/link";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Clipboard, Home } from "lucide-react";
import { ArchetypeCard } from "@/components/ArchetypeCard";
import type { Submission } from "@/lib/types";
import { formatDateTime } from "@/lib/utils";

type ReportViewProps = {
  submission: Submission;
};

export function ReportView({ submission }: ReportViewProps) {
  const allowMetaphysics =
    submission.metaphysics_preference !== "我不希望报告中加入命理判断";

  async function copyReport() {
    const text = submission.agent_report || "";
    if (!text) return;
    await navigator.clipboard.writeText(text);
  }

  return (
    <main className="mx-auto min-h-screen w-full max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-6">
        <Link href="/" className="text-sm font-semibold text-clay hover:text-ink">
          返回首页
        </Link>
        <h1 className="mt-3 text-3xl font-semibold text-ink sm:text-4xl">
          你的 OneTrack 地球 Online 主线任务报告
        </h1>
        <p className="mt-2 text-sm text-muted">
          提交时间：{formatDateTime(submission.created_at)} · 状态：
          {submission.processing_status === "completed"
            ? "已生成"
            : submission.processing_status === "failed"
              ? "生成失败"
              : "处理中"}
        </p>
      </div>

      <div className="grid gap-5">
        <ArchetypeCard submission={submission} />

        {allowMetaphysics && (submission.bazi_chart_json || submission.bazi_text) ? (
          <div className="rounded-lg border border-line bg-white/70 p-4 text-sm leading-6 text-muted">
            命理行为模式画像已纳入辅助分析。
          </div>
        ) : null}

        {allowMetaphysics && !submission.bazi_chart_json && !submission.bazi_text ? (
          <div className="rounded-lg border border-line bg-white/70 p-4 text-sm leading-6 text-muted">
            命理信息不足，报告主要基于现实问卷信息生成。
          </div>
        ) : null}

        {submission.processing_status === "pending" ? (
          <div className="rounded-lg border border-line bg-card p-6 text-sm leading-6 text-muted shadow-soft">
            正在生成你的地球 Online 主线任务报告，请稍后刷新页面。
          </div>
        ) : null}

        {submission.processing_status === "failed" ? (
          <div className="rounded-lg border border-[#edc8b8] bg-[#fff1e8] p-6 text-sm leading-6 text-[#7d4c38] shadow-soft">
            报告生成失败：{submission.error_message || "请稍后重试或联系管理员。"}
          </div>
        ) : null}

        {submission.processing_status === "completed" && submission.agent_report ? (
          <article className="rounded-lg border border-line bg-card p-5 shadow-soft sm:p-8">
            <div className="markdown-body">
              <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                components={{
                  table: ({ children }) => (
                    <div className="overflow-x-auto">
                      <table>{children}</table>
                    </div>
                  ),
                }}
              >
                {submission.agent_report}
              </ReactMarkdown>
            </div>
          </article>
        ) : null}

        <div className="flex flex-col gap-3 rounded-lg border border-line bg-white/70 p-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm leading-6 text-muted">
            这是一份 AI 生成的初版报告，建议结合人工咨询师复核后再做重要决定。
          </p>
          <div className="flex flex-col gap-2 sm:flex-row">
            <button
              type="button"
              onClick={copyReport}
              disabled={!submission.agent_report}
              className="inline-flex items-center justify-center gap-2 rounded-md border border-line bg-white px-4 py-2 text-sm font-semibold text-ink transition hover:border-clay disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Clipboard className="h-4 w-4" aria-hidden="true" />
              复制报告
            </button>
            <Link
              href="/"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-ink px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#34302a]"
            >
              <Home className="h-4 w-4" aria-hidden="true" />
              返回首页
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
