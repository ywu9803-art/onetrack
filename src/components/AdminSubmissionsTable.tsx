"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ChevronDown, Clipboard, Search, Shield } from "lucide-react";
import type { Submission } from "@/lib/types";
import { formatDateTime } from "@/lib/utils";

const STORAGE_KEY = "onetrack-admin-password";

function listText(value?: string[] | null) {
  return value?.length ? value.join("、") : "-";
}

export function AdminSubmissionsTable() {
  const [password, setPassword] = useState("");
  const [authorizedPassword, setAuthorizedPassword] = useState<string | null>(null);
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [expandedId, setExpandedId] = useState<string | null>(null);

  useEffect(() => {
    const stored = sessionStorage.getItem(STORAGE_KEY);
    if (stored) setAuthorizedPassword(stored);
  }, []);

  useEffect(() => {
    if (!authorizedPassword) return;
    void fetchSubmissions(authorizedPassword);
  }, [authorizedPassword]);

  async function fetchSubmissions(pass: string) {
    setIsLoading(true);
    setError(null);
    try {
      const response = await fetch("/api/admin/submissions", {
        headers: { "x-admin-password": pass },
      });
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error || "后台密码错误或请求失败");
      setSubmissions(payload.submissions || []);
      sessionStorage.setItem(STORAGE_KEY, pass);
    } catch (fetchError) {
      setError(fetchError instanceof Error ? fetchError.message : "请求失败");
      sessionStorage.removeItem(STORAGE_KEY);
      setAuthorizedPassword(null);
    } finally {
      setIsLoading(false);
    }
  }

  function handlePasswordSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setAuthorizedPassword(password);
  }

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return submissions;
    return submissions.filter((item) => {
      const haystack = [
        item.name,
        item.contact,
        item.current_problem,
        item.location,
        item.current_player_state,
        item.primary_archetype,
        item.primary_archetype_label,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
      return haystack.includes(normalized);
    });
  }, [query, submissions]);

  async function copyReport(report?: string | null) {
    if (!report) return;
    await navigator.clipboard.writeText(report);
  }

  if (!authorizedPassword) {
    return (
      <div className="mx-auto max-w-md rounded-lg border border-line bg-card p-6 shadow-soft">
        <div className="mb-5 flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-md bg-ink text-white">
            <Shield className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <h1 className="text-xl font-semibold text-ink">OneTrack 后台</h1>
            <p className="text-sm text-muted">输入管理员密码查看最近提交。</p>
          </div>
        </div>
        <form onSubmit={handlePasswordSubmit} className="grid gap-3">
          {/* TODO: 未来改成正式 Auth。当前 MVP 仅使用简单密码保护。 */}
          <input
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="ADMIN_PASSWORD"
            className="h-11 rounded-md border border-line bg-white px-3 text-sm outline-none focus:border-clay focus:ring-2 focus:ring-clay/15"
          />
          <button className="rounded-md bg-ink px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#34302a]">
            进入后台
          </button>
          {error ? <p className="text-sm text-clay">{error}</p> : null}
        </form>
      </div>
    );
  }

  return (
    <div className="grid gap-5">
      <div className="flex flex-col gap-3 rounded-lg border border-line bg-card p-5 shadow-soft lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-ink">OneTrack 提交后台</h1>
          <p className="mt-1 text-sm text-muted">最近 100 条 submissions，按提交时间倒序。</p>
        </div>
        <div className="flex flex-col gap-2 sm:flex-row">
          <label className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" aria-hidden="true" />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="搜索姓名、联系方式、城市、原型"
              className="h-10 w-full rounded-md border border-line bg-white pl-9 pr-3 text-sm outline-none focus:border-clay focus:ring-2 focus:ring-clay/15 sm:w-80"
            />
          </label>
          <button
            type="button"
            onClick={() => fetchSubmissions(authorizedPassword)}
            className="rounded-md border border-line bg-white px-4 py-2 text-sm font-semibold text-ink transition hover:border-clay"
          >
            {isLoading ? "刷新中..." : "刷新"}
          </button>
        </div>
      </div>

      {error ? (
        <div className="rounded-md border border-[#edc8b8] bg-[#fff1e8] p-3 text-sm text-[#7d4c38]">
          {error}
        </div>
      ) : null}

      <div className="overflow-x-auto rounded-lg border border-line bg-card shadow-soft">
        <table className="min-w-[1280px] w-full border-collapse text-sm">
          <thead className="bg-[#efe4d4] text-left text-xs uppercase tracking-[0.12em] text-muted">
            <tr>
              <th className="px-3 py-3">提交时间</th>
              <th className="px-3 py-3">姓名</th>
              <th className="px-3 py-3">联系方式</th>
              <th className="px-3 py-3">年龄</th>
              <th className="px-3 py-3">当前城市</th>
              <th className="px-3 py-3">玩家状态</th>
              <th className="px-3 py-3">主原型</th>
              <th className="px-3 py-3">副原型</th>
              <th className="px-3 py-3">当前卡关点</th>
              <th className="px-3 py-3">命理偏好</th>
              <th className="px-3 py-3">处理状态</th>
              <th className="px-3 py-3">详情</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((item) => (
              <tr key={item.id} className="border-t border-line align-top">
                <td className="px-3 py-3">{formatDateTime(item.created_at)}</td>
                <td className="px-3 py-3 font-semibold text-ink">{item.name}</td>
                <td className="px-3 py-3">{item.contact}</td>
                <td className="px-3 py-3">{item.age}</td>
                <td className="px-3 py-3">{item.location}</td>
                <td className="px-3 py-3">{item.current_player_state}</td>
                <td className="px-3 py-3">{item.primary_archetype_label || "-"}</td>
                <td className="px-3 py-3">{listText(item.secondary_archetypes)}</td>
                <td className="px-3 py-3">{listText(item.current_blockers)}</td>
                <td className="px-3 py-3">{item.metaphysics_preference || "-"}</td>
                <td className="px-3 py-3">{item.processing_status}</td>
                <td className="px-3 py-3">
                  <button
                    type="button"
                    onClick={() => setExpandedId(expandedId === item.id ? null : item.id)}
                    className="inline-flex items-center gap-1 rounded-md border border-line bg-white px-3 py-2 text-xs font-semibold text-ink hover:border-clay"
                  >
                    查看详情
                    <ChevronDown className="h-3 w-3" aria-hidden="true" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {expandedId ? (
        <SubmissionDetail
          submission={filtered.find((item) => item.id === expandedId)}
          onCopy={copyReport}
        />
      ) : null}
    </div>
  );
}

function SubmissionDetail({
  submission,
  onCopy,
}: {
  submission?: Submission;
  onCopy: (report?: string | null) => Promise<void>;
}) {
  if (!submission) return null;

  return (
    <div className="rounded-lg border border-line bg-card p-5 shadow-soft">
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-semibold text-ink">{submission.name} 的完整提交</h2>
          <p className="mt-1 text-sm text-muted">ID：{submission.id}</p>
        </div>
        <div className="flex flex-col gap-2 sm:flex-row">
          <Link
            href={`/result/${submission.id}`}
            className="rounded-md border border-line bg-white px-4 py-2 text-sm font-semibold text-ink hover:border-clay"
          >
            打开结果页
          </Link>
          <button
            type="button"
            onClick={() => onCopy(submission.agent_report)}
            disabled={!submission.agent_report}
            className="inline-flex items-center justify-center gap-2 rounded-md bg-ink px-4 py-2 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Clipboard className="h-4 w-4" aria-hidden="true" />
            复制报告
          </button>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <DetailBlock title="完整问卷数据" data={submission} />
        <DetailBlock title="16种原型打分结果" data={submission.archetype_scores} />
        <DetailBlock
          title="Agent 摘要字段"
          data={{
            primary_archetype: submission.primary_archetype,
            primary_archetype_label: submission.primary_archetype_label,
            secondary_archetypes: submission.secondary_archetypes,
            archetype_summary: submission.archetype_summary,
            player_type_summary: submission.player_type_summary,
            main_buff: submission.main_buff,
            main_debuff: submission.main_debuff,
            recommended_mission: submission.recommended_mission,
          }}
        />
        <DetailBlock
          title="命理信息"
          data={{
            birth_date: submission.birth_date,
            birth_time: submission.birth_time,
            birth_time_accuracy: submission.birth_time_accuracy,
            birth_place: submission.birth_place,
            birth_calendar_type: submission.birth_calendar_type,
            gender_for_bazi: submission.gender_for_bazi,
            bazi_known: submission.bazi_known,
            bazi_text: submission.bazi_text,
            metaphysics_preference: submission.metaphysics_preference,
            baziChartJson: submission.bazi_chart_json,
          }}
        />
        <DetailBlock
          title="处理状态"
          data={{
            processingStatus: submission.processing_status,
            errorMessage: submission.error_message,
            modelUsed: submission.model_used,
            promptVersion: submission.prompt_version,
          }}
        />
        <DetailBlock title="Agent 报告" data={submission.agent_report || "暂无报告"} large />
      </div>
    </div>
  );
}

function DetailBlock({
  title,
  data,
  large,
}: {
  title: string;
  data: unknown;
  large?: boolean;
}) {
  return (
    <section className={large ? "lg:col-span-2" : ""}>
      <h3 className="mb-2 text-sm font-semibold text-ink">{title}</h3>
      <pre className="max-h-[520px] overflow-auto rounded-md border border-line bg-white/70 p-3 text-xs leading-5 text-[#34302a]">
        {typeof data === "string" ? data : JSON.stringify(data, null, 2)}
      </pre>
    </section>
  );
}
