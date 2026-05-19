import { LifeMissionForm } from "@/components/LifeMissionForm";
import { Disclaimer } from "@/components/Disclaimer";

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <section className="mx-auto w-full max-w-6xl px-4 pb-8 pt-8 sm:px-6 lg:px-8 lg:pt-12">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div className="lg:sticky lg:top-8">
            <div className="mb-4 inline-flex rounded-md border border-line bg-white/65 px-3 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-clay">
              v0.4 Life Mission Archetypes
            </div>
            <h1 className="text-4xl font-semibold leading-tight text-ink sm:text-5xl">
              OneTrack 地球 Online 主线任务测试
            </h1>
            <p className="mt-4 text-xl font-medium leading-8 text-[#3a352f]">
              找到你这一局人生最值得长期投入的主线任务。
            </p>
            <div className="mt-6 space-y-4 text-base leading-8 text-muted">
              <p>
                每个人都在玩地球 Online。赚钱是在刷金币，学习是在点技能树，睡觉是在回蓝，出国是在解锁地图，认识人是在组队。
              </p>
              <p>
                但很多人一直在刷支线任务，却不知道自己的主线任务是什么。OneTrack 会通过玩家档案、行为模式、八字辅助画像、16种主线玩家原型和 AI 结构化分析，帮你识别人生主线任务，并生成 90 天实行方案。
              </p>
            </div>
            <div className="mt-6">
              <Disclaimer />
            </div>
          </div>

          <LifeMissionForm />
        </div>
      </section>
    </main>
  );
}
