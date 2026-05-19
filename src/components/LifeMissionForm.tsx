"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { CheckboxGroup } from "@/components/CheckboxGroup";
import { Disclaimer } from "@/components/Disclaimer";
import { FieldCard } from "@/components/FieldCard";
import { LoadingButton } from "@/components/LoadingButton";
import { SelectField } from "@/components/SelectField";
import type { CareerFormInput } from "@/lib/types";

const defaultForm: CareerFormInput = {
  name: "",
  contact: "",
  age: "",
  location: "",
  education: "",
  currentLifeStage: "",
  currentPlayerState: "",
  currentStatus: "",
  languages: "",
  experience: "",
  budget: "",
  timeAvailable: "",
  currentBlockers: [],
  tenYearFear: [],
  currentProblem: "",
  coreDesires: [],
  aliveFeeling: [],
  priorityOrder: "",
  ideal3Years: "",
  decisionStyle: "",
  executionStyle: [],
  stressResponse: [],
  learningStyle: [],
  energyPattern: "",
  potentialAreas: [],
  praisedFor: [],
  preferredWorkMode: [],
  missionPreference: [],
  futureIdentityWords: [],
  tenYearAssets: [],
  undesiredLife: [],
  birthDate: "",
  birthTime: "",
  birthTimeAccuracy: "",
  birthPlace: "",
  birthCalendarType: "",
  genderForBazi: "",
  baziKnown: "",
  baziText: "",
  metaphysicsPreference: "",
  turningPointStory: "",
  longTermInterest: "",
  desiredJudgement: "",
  extra: "",
  consent: false,
};

const lifeStageOptions = [
  "大学/刚毕业，正在找方向",
  "工作1-3年，发现现在的路不太对",
  "工作3-8年，收入还可以但没有未来感",
  "正在转行/留学/考研/移民",
  "自由职业/创业中，但方向不稳定",
  "已经稳定，但想找更有意义的长期主线",
  "其他",
];

const playerStateOptions = [
  "金币副本玩家：主要在赚钱，但不知道为了什么",
  "技能树玩家：一直在学习，但不知道该学什么最有用",
  "地图探索玩家：想换城市/国家/行业，但不确定",
  "主线迷失玩家：做了很多事，但不知道人生主线",
  "低蓝量玩家：想做事，但长期疲惫、没能量",
  "卡关玩家：知道想改变，但不知道下一步",
  "已经有方向，但需要执行方案",
];

const statusOptions = ["学生", "在职", "待业", "创业/自由职业", "准备留学", "准备转行", "其他"];
const timeOptions = ["每周少于3小时", "每周3-5小时", "每周5-10小时", "每周10-20小时", "每周20小时以上", "暂时不稳定"];

const currentBlockerOptions = [
  "不知道自己真正想要什么",
  "工作没有意义感",
  "害怕现在做的事没有长期复利",
  "收入不稳定或不够",
  "想换方向但怕选错",
  "不够自信，不相信自己能长期赚钱",
  "执行力不稳定，容易开始但坚持不下去",
  "周围人都在结婚/买房/稳定，我很焦虑",
  "想自由，但不知道怎么获得自由",
  "有很多想法，但不知道哪一个值得做",
  "想出国/换城市，但不知道是否适合",
  "知道目标，但不知道怎么落地",
  "其他",
];

const tenYearFearOptions = [
  "赚了一些钱，但没有真正积累",
  "一直在做不喜欢的工作",
  "没有自由，被生活推着走",
  "没有专业能力，随时会被替代",
  "没有作品、没有影响力、没有身份标签",
  "一直反复横跳，没有一条真正做深的线",
  "生活看起来稳定，但内心很空",
  "被同龄人甩开",
  "没有钱，也没有安全感",
  "后悔自己年轻时没有早点规划",
  "其他",
];

const coreDesireOptions = [
  "金钱安全感",
  "自由和选择权",
  "社会认可和身份感",
  "长期成长和能力复利",
  "影响力和被看见",
  "创造自己的作品/产品/事业",
  "稳定、家庭和秩序",
  "探索世界和体验人生",
  "帮助别人、提供价值",
  "掌控感，不想被别人安排",
  "内在稳定和自信",
  "其他",
];

const aliveFeelingOptions = [
  "赚到钱、看到收入增长",
  "学会一个新技能",
  "帮别人解决问题",
  "被别人认可、赞赏、看见",
  "做出一个作品/内容/产品",
  "组织资源、撮合事情、推动项目",
  "深入研究一个复杂问题",
  "探索新地方、新行业、新机会",
  "变美、变强、变自律",
  "拥有更多自由时间",
  "获得身份、学历、资格、背书",
  "其他",
];

const decisionOptions = [
  "想很多，迟迟不敢开始",
  "冲动开始，后面容易后悔",
  "会先研究大量信息，再慢慢决定",
  "需要别人给我确认，我才敢选",
  "看短期反馈，如果没结果就容易换方向",
  "一旦认定，会长期坚持",
  "经常因为新机会改变原计划",
  "不确定",
];

const executionOptions = [
  "开始很兴奋，后面容易掉线",
  "计划做很多，但真正开始很慢",
  "需要明确 deadline 才能推进",
  "适合有人监督/陪跑",
  "适合自己安静做，不喜欢被打扰",
  "适合项目制，有具体产出才有动力",
  "适合短周期反馈，长期看不到结果会焦虑",
  "一旦进入状态，可以持续做很久",
  "容易被情绪和关系影响",
  "其他",
];

const stressOptions = [
  "逃避，不想面对",
  "焦虑，疯狂想解决方案",
  "硬扛，但内耗很重",
  "找人倾诉，希望有人理解",
  "直接换方向，想重新开始",
  "用消费/娱乐/短视频缓解",
  "反而会爆发出行动力",
  "睡觉/躺平/断联",
  "其他",
];

const learningOptions = [
  "系统课程型：一步一步学",
  "项目实战型：边做边学",
  "考试证书型：有明确目标才学得进去",
  "模仿拆解型：看优秀案例再复制",
  "输出倒逼型：必须写出来/讲出来才吸收",
  "轻量碎片型：不适合长时间学习",
  "研究深挖型：喜欢搞懂底层逻辑",
  "陪跑监督型：有人带着会更容易坚持",
  "其他",
];

const energyOptions = [
  "短期爆发强，但长期稳定弱",
  "启动慢，但进入状态后能坚持",
  "需要外部反馈才有动力",
  "需要独处和安静环境恢复能量",
  "需要和人互动才有动力",
  "容易被情绪关系影响能量",
  "整体能量稳定",
  "不确定",
];

const potentialOptions = [
  "表达/沟通/影响别人",
  "分析/判断/解决复杂问题",
  "审美/内容/创作",
  "销售/成交/赚钱嗅觉",
  "组织/管理/推进项目",
  "资源整合/人脉连接",
  "技术/数据/工具使用",
  "教育/咨询/帮助别人理清问题",
  "研究/学习/知识体系搭建",
  "服务/陪伴/情绪理解",
  "产品化/系统化/搭建流程",
  "国际化/语言/跨文化适应",
  "还不知道",
];

const praisedOptions = [
  "会说话、会表达",
  "很会分析问题",
  "有审美",
  "很会赚钱/找机会",
  "很靠谱、能执行",
  "很会照顾别人感受",
  "很有想法",
  "学东西快",
  "适应能力强",
  "组织能力强",
  "有同理心",
  "有领导力",
  "没怎么被夸过/不确定",
];

const preferredWorkOptions = [
  "独立完成任务",
  "和人深度沟通",
  "做分析和判断",
  "做内容和表达",
  "做销售和成交",
  "做项目推进",
  "做产品和系统",
  "做研究和学习",
  "做服务和陪伴",
  "做管理和组织",
  "远程自由",
  "有稳定团队和平台",
];

const missionOptions = [
  "财富自由线：积累资产和现金流，获得选择权",
  "专业深耕线：成为某个领域的专家",
  "影响力线：通过内容/IP/表达影响更多人",
  "创造者线：做产品、作品、品牌、公司",
  "探索地图线：去不同城市/国家体验和发展",
  "帮助他人线：咨询、教育、规划、服务",
  "资源整合线：连接人、项目、机会，做局",
  "稳定建设线：建立家庭、秩序、安全感和稳定生活",
  "自我升级线：持续变强、变美、变自律、变优秀",
  "系统构建线：搭建方法论、工具、流程、系统",
  "还不知道，需要系统帮我判断",
];

const identityOptions = [
  "自由",
  "有钱",
  "专业",
  "有影响力",
  "稳定",
  "有作品",
  "有智慧",
  "可靠",
  "美/有魅力",
  "强大",
  "温暖",
  "有创造力",
  "有资源",
  "有国际视野",
  "帮助别人",
  "有掌控感",
  "有长期主义",
];

const assetOptions = [
  "资产和现金流",
  "专业能力",
  "学历和身份",
  "作品/产品/公司",
  "个人品牌/IP",
  "人脉和资源",
  "家庭和稳定生活",
  "全球流动能力",
  "影响力",
  "内在稳定和自信",
  "健康和精力",
  "方法论/系统/知识资产",
];

const undesiredOptions = [
  "一直做没有成长的工作",
  "每天被别人安排",
  "只赚钱但没有意义感",
  "一直没有钱和安全感",
  "被困在一个地方",
  "没有作品和积累",
  "没有身份、学历或专业背书",
  "一直焦虑比较",
  "一直反复横跳",
  "稳定但空心",
  "其他",
];

const birthAccuracyOptions = [
  "非常准确：出生证明/家人确认",
  "大概准确：误差1小时内",
  "不确定：只知道上午/下午/晚上",
  "不知道出生时间",
];

const calendarOptions = ["阳历/公历", "阴历/农历", "不确定"];
const genderOptions = ["女", "男", "不便透露", "其他"];
const baziKnownOptions = ["不知道", "知道一部分", "已经有完整八字"];
const metaphysicsOptions = ["只作为轻度参考", "可以作为重要参考", "我非常重视命理节奏", "我不希望报告中加入命理判断"];

const progressSteps = [
  "玩家档案",
  "卡关点",
  "驱动力",
  "行为模式",
  "潜力位置",
  "主线偏好",
  "八字辅助",
  "补充信息",
];

type InputProps = {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  required?: boolean;
  type?: string;
};

function TextInput({ label, value, onChange, placeholder, required, type = "text" }: InputProps) {
  return (
    <label className="grid gap-2 text-sm font-semibold text-ink">
      <span>
        {label}
        {required ? <span className="ml-1 text-clay">*</span> : null}
      </span>
      <input
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        required={required}
        className="h-11 rounded-md border border-line bg-white px-3 text-sm font-normal text-ink outline-none transition placeholder:text-[#aaa092] focus:border-clay focus:ring-2 focus:ring-clay/15"
      />
    </label>
  );
}

function TextArea({ label, value, onChange, placeholder, required }: InputProps) {
  return (
    <label className="grid gap-2 text-sm font-semibold text-ink">
      <span>
        {label}
        {required ? <span className="ml-1 text-clay">*</span> : null}
      </span>
      <textarea
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        required={required}
        maxLength={3000}
        rows={4}
        className="min-h-28 rounded-md border border-line bg-white px-3 py-3 text-sm font-normal leading-6 text-ink outline-none transition placeholder:text-[#aaa092] focus:border-clay focus:ring-2 focus:ring-clay/15"
      />
    </label>
  );
}

export function LifeMissionForm() {
  const [form, setForm] = useState<CareerFormInput>(defaultForm);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const filledCoreSignals = useMemo(() => {
    return [
      form.currentLifeStage,
      form.currentPlayerState,
      form.currentBlockers.length ? "blockers" : "",
      form.coreDesires.length ? "desires" : "",
      form.missionPreference.length ? "mission" : "",
      form.birthDate,
      form.consent ? "consent" : "",
    ].filter(Boolean).length;
  }, [form]);

  function setField<K extends keyof CareerFormInput>(key: K, value: CareerFormInput[K]) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitting(true);
    setError(null);

    try {
      const response = await fetch("/api/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const payload = await response.json();

      if (!response.ok || !payload.id) {
        const detail = payload?.details
          ? Object.values(payload.details).flat().filter(Boolean).join("；")
          : payload?.error;
        throw new Error(detail || "提交失败，请检查信息后重试。");
      }

      router.push(`/result/${payload.id}`);
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : "提交失败，请稍后重试。");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-6">
      <div className="rounded-lg border border-line bg-white/65 p-4">
        <div className="flex flex-wrap gap-2">
          {progressSteps.map((step, index) => (
            <span
              key={step}
              className="inline-flex items-center gap-2 rounded-md border border-line bg-card px-3 py-2 text-xs font-semibold text-muted"
            >
              <span className="flex h-5 w-5 items-center justify-center rounded bg-ink text-[11px] text-white">
                {index + 1}
              </span>
              {step}
            </span>
          ))}
        </div>
        <p className="mt-3 text-sm text-muted">核心信息完成度：{filledCoreSignals}/7</p>
      </div>

      <FieldCard eyebrow="Module 01" title="玩家基础档案">
        <div className="grid gap-4 sm:grid-cols-2">
          <TextInput label="姓名 / 昵称" value={form.name} onChange={(value) => setField("name", value)} placeholder="例如：Kristy" required />
          <TextInput label="联系方式" value={form.contact} onChange={(value) => setField("contact", value)} placeholder="微信 / 邮箱 / 手机号" required />
          <TextInput label="年龄" value={form.age} onChange={(value) => setField("age", value)} placeholder="例如：28" required />
          <TextInput label="当前城市 / 国家" value={form.location} onChange={(value) => setField("location", value)} placeholder="例如：上海 / 珀斯 / 洛杉矶" required />
        </div>
        <TextInput label="最高学历和专业" value={form.education} onChange={(value) => setField("education", value)} placeholder="例如：本科市场营销 / 大专计算机 / 高中" required />
        <div className="grid gap-4 sm:grid-cols-2">
          <SelectField label="你现在处在人生哪个阶段？" value={form.currentLifeStage} onChange={(value) => setField("currentLifeStage", value)} options={lifeStageOptions} required />
          <SelectField label="你现在最像哪种玩家状态？" value={form.currentPlayerState} onChange={(value) => setField("currentPlayerState", value)} options={playerStateOptions} required />
          <SelectField label="目前身份" value={form.currentStatus} onChange={(value) => setField("currentStatus", value)} options={statusOptions} required />
          <SelectField label="你每周大概可以投入多少时间升级自己？" value={form.timeAvailable || ""} onChange={(value) => setField("timeAvailable", value)} options={timeOptions} />
        </div>
        <TextArea label="语言能力" value={form.languages || ""} onChange={(value) => setField("languages", value)} placeholder="例如：英语可日常交流，写作一般；雅思/托福/多邻国成绩等。" />
        <TextArea label="过去做过哪些工作、实习、项目、副业？" value={form.experience} onChange={(value) => setField("experience", value)} placeholder="简单写即可，例如：做过直播、电商、销售、运营、实习、内容、项目等。" required />
        <TextInput label="你目前可以投入学习、转型、留学或创业的预算" value={form.budget || ""} onChange={(value) => setField("budget", value)} placeholder="例如：1万 / 10万 / 50万人民币" />
      </FieldCard>

      <FieldCard eyebrow="Module 02" title="当前卡关点">
        <CheckboxGroup label="你现在最大的问题是什么？可多选。" options={currentBlockerOptions} value={form.currentBlockers} onChange={(value) => setField("currentBlockers", value)} required />
        <CheckboxGroup label="你最害怕10年后变成什么样？" options={tenYearFearOptions} value={form.tenYearFear} onChange={(value) => setField("tenYearFear", value)} required />
        <TextArea label="如果用一句话说，你现在最想解决的问题是什么？" value={form.currentProblem || ""} onChange={(value) => setField("currentProblem", value)} placeholder="例如：我不知道自己未来应该把精力投向哪里。" />
      </FieldCard>

      <FieldCard eyebrow="Module 03" title="核心驱动力">
        <CheckboxGroup label="你最想从人生里获得什么？最多选3个。" options={coreDesireOptions} value={form.coreDesires} onChange={(value) => setField("coreDesires", value)} max={3} required />
        <CheckboxGroup label="哪种事情最容易让你“活着有感觉”？最多选3个。" options={aliveFeelingOptions} value={form.aliveFeeling} onChange={(value) => setField("aliveFeeling", value)} max={3} required />
        <TextArea label="如果要排序，你现在最看重的前三个目标是什么？" value={form.priorityOrder || ""} onChange={(value) => setField("priorityOrder", value)} placeholder="例如：1自由 2收入 3长期成长" />
        <TextArea label="你理想中的3年后生活是什么样？" value={form.ideal3Years} onChange={(value) => setField("ideal3Years", value)} placeholder="可以简单写：城市、工作、收入、生活状态、身份、自由度等。" required />
      </FieldCard>

      <FieldCard eyebrow="Module 04" title="行为模式">
        <SelectField label="你做决定时更像哪一种？" value={form.decisionStyle} onChange={(value) => setField("decisionStyle", value)} options={decisionOptions} required />
        <CheckboxGroup label="你执行任务时最常见的状态是？可多选。" options={executionOptions} value={form.executionStyle} onChange={(value) => setField("executionStyle", value)} required />
        <CheckboxGroup label="压力大的时候，你更容易怎样？可多选。" options={stressOptions} value={form.stressResponse} onChange={(value) => setField("stressResponse", value)} required />
        <CheckboxGroup label="你更适合哪种学习方式？可多选。" options={learningOptions} value={form.learningStyle} onChange={(value) => setField("learningStyle", value)} required />
        <SelectField label="你的能量模式更像哪一种？" value={form.energyPattern} onChange={(value) => setField("energyPattern", value)} options={energyOptions} required />
      </FieldCard>

      <FieldCard eyebrow="Module 05" title="潜力位置">
        <CheckboxGroup label="你觉得自己相对有潜力的地方在哪里？可多选。" options={potentialOptions} value={form.potentialAreas} onChange={(value) => setField("potentialAreas", value)} required />
        <CheckboxGroup label="别人曾经夸过你什么？可多选。" options={praisedOptions} value={form.praisedFor || []} onChange={(value) => setField("praisedFor", value)} />
        <CheckboxGroup label="你更喜欢哪种工作/做事模式？" options={preferredWorkOptions} value={form.preferredWorkMode || []} onChange={(value) => setField("preferredWorkMode", value)} />
      </FieldCard>

      <FieldCard eyebrow="Module 06" title="主线任务偏好">
        <CheckboxGroup label="如果人生是地球 Online，你最想解锁哪种主线？最多选3个。" options={missionOptions} value={form.missionPreference} onChange={(value) => setField("missionPreference", value)} max={3} required />
        <CheckboxGroup label="你希望未来别人提到你时，用哪三个词形容你？最多选3个。" options={identityOptions} value={form.futureIdentityWords} onChange={(value) => setField("futureIdentityWords", value)} max={3} required />
        <CheckboxGroup label="你希望10年后自己主要积累下来的是什么？最多选3个。" options={assetOptions} value={form.tenYearAssets} onChange={(value) => setField("tenYearAssets", value)} max={3} required />
        <CheckboxGroup label="你最不想过什么样的生活？可多选。" options={undesiredOptions} value={form.undesiredLife || []} onChange={(value) => setField("undesiredLife", value)} />
      </FieldCard>

      <FieldCard
        eyebrow="Module 07"
        title="八字行为模式辅助信息"
        description="以下信息用于生成八字行为模式画像。八字不是用来预测命运，而是辅助分析性格模式、行为模式、决策风格、行动节奏和职业适配方式。最终报告仍会以现实能力、资源、趋势和执行条件为主。"
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <TextInput label="出生日期" value={form.birthDate} onChange={(value) => setField("birthDate", value)} type="date" required />
          <TextInput label="出生时间" value={form.birthTime || ""} onChange={(value) => setField("birthTime", value)} type="time" />
          <SelectField label="出生时间准确度" value={form.birthTimeAccuracy} onChange={(value) => setField("birthTimeAccuracy", value)} options={birthAccuracyOptions} required />
          <TextInput label="出生城市/国家" value={form.birthPlace} onChange={(value) => setField("birthPlace", value)} placeholder="例如：上海 / 杭州 / 洛杉矶" required />
          <SelectField label="出生日期类型" value={form.birthCalendarType} onChange={(value) => setField("birthCalendarType", value)} options={calendarOptions} required />
          <SelectField label="命理排盘性别" value={form.genderForBazi || ""} onChange={(value) => setField("genderForBazi", value)} options={genderOptions} />
          <SelectField label="你是否已经知道自己的八字？" value={form.baziKnown || ""} onChange={(value) => setField("baziKnown", value)} options={baziKnownOptions} />
          <SelectField label="你对命理分析的接受程度" value={form.metaphysicsPreference} onChange={(value) => setField("metaphysicsPreference", value)} options={metaphysicsOptions} required />
        </div>
        <TextArea label="如果你已有八字，可以粘贴在这里" value={form.baziText || ""} onChange={(value) => setField("baziText", value)} placeholder="例如：年柱、月柱、日柱、时柱、大运、喜忌、格局等。如果你已经有排盘结果，可以粘贴在这里。" />
      </FieldCard>

      <FieldCard eyebrow="Module 08" title="补充信息">
        <TextArea label="你最近一次强烈感觉“我不能再这样下去了”是什么时候？发生了什么？" value={form.turningPointStory || ""} onChange={(value) => setField("turningPointStory", value)} placeholder="简单写几句话即可。" />
        <TextArea label="有没有一件事，短期没赚钱你也愿意研究或持续做？" value={form.longTermInterest || ""} onChange={(value) => setField("longTermInterest", value)} placeholder="例如：研究人、研究商业、做内容、设计、心理、命理、技术、教育等。" />
        <TextArea label="你现在最想让 OneTrack 帮你判断什么？" value={form.desiredJudgement || ""} onChange={(value) => setField("desiredJudgement", value)} placeholder="例如：我适合留学吗？我适合创业吗？我到底该走哪条主线？" />
        <TextArea label="还有什么你觉得必须让我知道的信息？" value={form.extra || ""} onChange={(value) => setField("extra", value)} />
      </FieldCard>

      <div className="rounded-lg border border-line bg-card p-5 shadow-soft">
        <label className="flex items-start gap-3 text-sm leading-6 text-ink">
          <input
            type="checkbox"
            checked={form.consent}
            onChange={(event) => setField("consent", event.target.checked)}
            required
            className="mt-1 h-4 w-4 rounded border-line text-clay focus:ring-clay"
          />
          <span>
            我确认以上信息用于生成 OneTrack 主线任务分析报告，并理解测试版结果仅作为职业与人生方向决策辅助，不等同于法律、移民、投资、医疗或心理治疗建议。
          </span>
        </label>
        <div className="mt-4">
          <Disclaimer />
        </div>
        {error ? (
          <div className="mt-4 rounded-md border border-[#edc8b8] bg-[#fff1e8] p-3 text-sm leading-6 text-[#7d4c38]">
            {error}
          </div>
        ) : null}
        <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2 text-sm text-muted">
            <ShieldCheck className="h-4 w-4 text-moss" aria-hidden="true" />
            OpenAI Key 与 Supabase Secret 只在服务端使用。
          </div>
          <LoadingButton isLoading={isSubmitting} loadingText="正在生成你的地球 Online 主线任务报告，请稍候...">
            <span className="inline-flex items-center gap-2">
              生成我的主线任务报告
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </span>
          </LoadingButton>
        </div>
      </div>
    </form>
  );
}
