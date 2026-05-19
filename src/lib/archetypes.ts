import type { Archetype, ArchetypeScore, CareerFormInput } from "./types";

export const ARCHETYPES: Archetype[] = [
  {
    id: "system-builder",
    nameZh: "系统构建者",
    nameEn: "System Builder",
    keywords: ["结构化", "方法论", "流程", "系统", "AI", "效率", "工具化", "产品化"],
    mission: "搭建系统、方法论、工具或流程，帮助自己或他人降低混乱、提高效率、做出更好决策。",
    suitablePaths: ["AI Agent", "咨询产品", "运营系统", "知识体系", "产品经理", "业务流程优化", "方法论 IP", "SOP 搭建"],
    commonDebuffs: ["想太多", "过度设计", "迟迟不发布", "容易觉得现有东西不够完美"],
    executionMechanism: "低标准启动、快速 MVP、每周交付一个可见产物。",
  },
  {
    id: "creator",
    nameZh: "创造者",
    nameEn: "Creator",
    keywords: ["产品", "品牌", "作品", "创业", "创造", "从0到1"],
    mission: "创造自己的作品、产品、品牌或事业，把想法变成现实世界中的东西。",
    suitablePaths: ["创业", "品牌", "产品", "内容", "工作室", "独立项目"],
    commonDebuffs: ["想法多", "执行分散", "容易半途换项目"],
    executionMechanism: "限定一个创作主题，90天只验证一个产品/作品方向。",
  },
  {
    id: "aesthetic-creator",
    nameZh: "美学创造者",
    nameEn: "Aesthetic Creator",
    keywords: ["审美", "视觉", "氛围", "体验", "设计", "风格"],
    mission: "通过审美、设计、视觉、空间或体验创造价值。",
    suitablePaths: ["设计", "摄影", "时尚", "美业", "空间", "品牌视觉", "生活方式内容"],
    commonDebuffs: ["过度在意感觉和状态", "商业转化弱"],
    executionMechanism: "把审美能力产品化、服务化、案例化。",
  },
  {
    id: "influence-messenger",
    nameZh: "影响力传播者",
    nameEn: "Influence Messenger",
    keywords: ["表达", "内容", "IP", "传播", "被看见", "影响别人"],
    mission: "通过表达、内容、演讲、写作、短视频或 IP 影响更多人。",
    suitablePaths: ["自媒体", "教育", "IP", "内容", "演讲", "知识付费", "品牌传播"],
    commonDebuffs: ["太在意反馈", "容易被数据影响情绪"],
    executionMechanism: "固定发布节奏，避免每天根据点赞改变方向。",
  },
  {
    id: "helper",
    nameZh: "帮助者",
    nameEn: "Guide / Helper",
    keywords: ["咨询", "成长", "陪伴", "规划", "支持", "帮助别人"],
    mission: "帮助别人理清问题、做出选择、走出卡关状态。",
    suitablePaths: ["咨询", "职业规划", "教育", "教练", "陪跑", "心理成长类服务"],
    commonDebuffs: ["过度共情", "能量透支", "边界不清"],
    executionMechanism: "明确服务边界、结构化交付、固定咨询流程。",
  },
  {
    id: "community-builder",
    nameZh: "社群组织者",
    nameEn: "Community Builder",
    keywords: ["连接", "组织", "社群", "关系", "氛围", "团队"],
    mission: "组织人、连接人、形成共同体，让一群人围绕共同目标行动。",
    suitablePaths: ["社群", "运营", "团队管理", "活动策划", "会员体系", "组织建设"],
    commonDebuffs: ["被人际关系消耗", "容易变成情绪垃圾桶"],
    executionMechanism: "规则先行，关系后置，建立社群边界。",
  },
  {
    id: "deep-researcher",
    nameZh: "深度研究者",
    nameEn: "Deep Researcher",
    keywords: ["研究", "洞察", "分析", "逻辑", "底层规律"],
    mission: "研究复杂问题，发现底层规律，并转化成判断、策略或知识资产。",
    suitablePaths: ["研究", "金融", "数据", "咨询", "策略", "行业分析", "写作"],
    commonDebuffs: ["信息过载", "过度研究", "输出不足"],
    executionMechanism: "研究必须绑定输出，每周形成一个结论或文档。",
  },
  {
    id: "ai-augmenter",
    nameZh: "AI增强者",
    nameEn: "AI Augmenter",
    keywords: ["效率", "自动化", "技术", "AI", "工具", "系统放大"],
    mission: "利用 AI、数据和自动化工具放大个人或组织效率。",
    suitablePaths: ["AI Agent", "自动化", "数据分析", "技术顾问", "AI 转型", "效率工具"],
    commonDebuffs: ["一直测试工具", "不落到真实场景"],
    executionMechanism: "每个 AI 项目必须服务一个真实用户或真实流程。",
  },
  {
    id: "specialist",
    nameZh: "专业深耕者",
    nameEn: "Specialist",
    keywords: ["专业", "长期主义", "可信度", "资格", "深耕"],
    mission: "在一个专业领域长期积累，成为被信任的专家。",
    suitablePaths: ["医生", "律师", "会计", "咨询", "技术专家", "学术", "专业服务"],
    commonDebuffs: ["路径慢", "反馈慢", "容易怀疑自己"],
    executionMechanism: "用证书、作品集、案例和长期学习节奏建立复利。",
  },
  {
    id: "wealth-operator",
    nameZh: "财富经营者",
    nameEn: "Wealth Operator",
    keywords: ["商业", "现金流", "资产", "投资", "赚钱", "经营"],
    mission: "通过商业、投资、销售、经营积累资产和现金流，获得选择权。",
    suitablePaths: ["商业", "投资", "销售", "交易", "经营", "电商", "资产配置"],
    commonDebuffs: ["短期收益上瘾", "忽略长期能力沉淀"],
    executionMechanism: "区分短期金币副本和长期资产副本。",
  },
  {
    id: "resource-integrator",
    nameZh: "资源整合者",
    nameEn: "Resource Integrator",
    keywords: ["撮合", "机会", "合作", "资源", "人脉", "做局"],
    mission: "连接人、项目、资金、信息和机会，通过资源组合创造价值。",
    suitablePaths: ["商务", "BD", "VC", "中介", "渠道", "平台", "合作型创业"],
    commonDebuffs: ["没有自己的核心资产", "过度依赖关系"],
    executionMechanism: "建立个人信用、案例和可重复合作模型。",
  },
  {
    id: "order-builder",
    nameZh: "秩序建设者",
    nameEn: "Order Builder",
    keywords: ["稳定", "规则", "管理", "秩序", "组织", "流程"],
    mission: "建立稳定结构、规则和组织，让系统更有秩序地运行。",
    suitablePaths: ["管理", "运营", "项目管理", "行政", "组织建设", "流程管理"],
    commonDebuffs: ["过度追求稳定", "害怕变化", "错过机会"],
    executionMechanism: "在稳定中保留小比例探索任务。",
  },
  {
    id: "world-explorer",
    nameZh: "世界探索者",
    nameEn: "World Explorer",
    keywords: ["出国", "地图", "跨文化", "体验", "自由", "流动性"],
    mission: "通过解锁新地图、新身份、新文化和新机会，扩大人生选择空间。",
    suitablePaths: ["留学", "移民", "跨境", "国际化职业", "海外内容", "全球业务"],
    commonDebuffs: ["一直想换地图", "没有主线能力"],
    executionMechanism: "地图解锁必须绑定技能树升级和职业路径。",
  },
  {
    id: "experience-collector",
    nameZh: "体验收集者",
    nameEn: "Experience Collector",
    keywords: ["人生体验", "自由", "感受", "探索", "生活方式"],
    mission: "通过体验不同生活方式、地点、人群和场景，形成独特视角和内容资产。",
    suitablePaths: ["旅行", "vlog", "生活方式 IP", "体验经济", "内容创作"],
    commonDebuffs: ["体验很多", "没有沉淀"],
    executionMechanism: "每次体验都要转化为内容、洞察、作品或产品。",
  },
  {
    id: "self-upgrader",
    nameZh: "升级玩家",
    nameEn: "Self-Upgrader",
    keywords: ["成长", "自律", "优化", "变强", "变美", "变优秀"],
    mission: "持续升级自己，把身体、认知、能力、形象、习惯变成长期资产。",
    suitablePaths: ["成长 IP", "健身", "美业", "脑科学", "效率", "习惯系统", "个人成长产品"],
    commonDebuffs: ["永远在准备和优化自己", "不进入市场"],
    executionMechanism: "升级必须绑定输出、服务或真实场景。",
  },
  {
    id: "hybrid-strategist",
    nameZh: "混合型玩家",
    nameEn: "Hybrid Strategist",
    keywords: ["多兴趣", "跨领域", "复合发展", "超级个体"],
    mission: "把多个能力模块组合成自己的独特路径，形成复合型个人系统。",
    suitablePaths: ["超级个体", "咨询", "IP", "创业", "跨界产品", "个人品牌"],
    commonDebuffs: ["方向太多", "主线不清", "容易反复横跳"],
    executionMechanism: "只允许一条主线 + 两条服务主线的副线。",
  },
];

type MutableScore = {
  archetype: Archetype;
  score: number;
  reasons: string[];
};

const byId = new Map(ARCHETYPES.map((item) => [item.id, item]));

function allText(input: CareerFormInput) {
  return [
    input.experience,
    input.currentProblem,
    input.priorityOrder,
    input.ideal3Years,
    input.turningPointStory,
    input.longTermInterest,
    input.desiredJudgement,
    input.extra,
    input.languages,
    input.education,
    input.location,
  ]
    .filter(Boolean)
    .join(" ");
}

function hasAny(values: string[] | undefined, fragments: string[]) {
  if (!values?.length) return false;
  return values.some((value) => fragments.some((fragment) => value.includes(fragment)));
}

function textHas(text: string, fragments: string[]) {
  return fragments.some((fragment) => text.includes(fragment));
}

function add(scores: Map<string, MutableScore>, id: string, points: number, reason: string) {
  const item = scores.get(id);
  const archetype = byId.get(id);
  if (!item || !archetype) return;
  item.score += points;
  if (!item.reasons.includes(reason)) item.reasons.push(reason);
}

export function getArchetypeById(id?: string | null) {
  if (!id) return undefined;
  return byId.get(id);
}

export function scoreArchetypes(input: CareerFormInput): ArchetypeScore[] {
  const scores = new Map<string, MutableScore>(
    ARCHETYPES.map((archetype) => [
      archetype.id,
      {
        archetype,
        score: 6,
        reasons: ["基础分：所有原型先保留最小探索可能性"],
      },
    ]),
  );
  const text = allText(input);

  if (hasAny(input.missionPreference, ["系统构建线"])) add(scores, "system-builder", 26, "主线偏好选择系统构建线");
  if (hasAny(input.potentialAreas, ["产品化", "系统化", "搭建流程"])) add(scores, "system-builder", 18, "潜力位置包含产品化/系统化/流程搭建");
  if (hasAny(input.potentialAreas, ["技术", "数据", "工具使用"])) add(scores, "system-builder", 9, "具备工具和数据使用潜力");
  if (hasAny(input.learningStyle, ["研究深挖型", "输出倒逼型"])) add(scores, "system-builder", 7, "学习方式适合沉淀方法论");
  if (hasAny(input.preferredWorkMode, ["做产品和系统", "做分析和判断"])) add(scores, "system-builder", 8, "偏好产品/系统/分析类工作方式");

  if (hasAny(input.missionPreference, ["创造者线"])) add(scores, "creator", 25, "主线偏好选择创造者线");
  if (hasAny(input.coreDesires, ["创造自己的作品"])) add(scores, "creator", 16, "核心驱动力包含创造作品/产品/事业");
  if (hasAny(input.aliveFeeling, ["做出一个作品"])) add(scores, "creator", 14, "做出作品/内容/产品会让用户有生命感");
  if (hasAny(input.futureIdentityWords, ["有作品", "有创造力"])) add(scores, "creator", 9, "未来身份期待包含作品和创造力");
  if (hasAny(input.tenYearAssets, ["作品/产品/公司"])) add(scores, "creator", 13, "10年资产期待包含作品/产品/公司");
  if (hasAny(input.praisedFor, ["很有想法"])) add(scores, "creator", 5, "他人反馈包含有想法");

  if (hasAny(input.potentialAreas, ["审美", "内容", "创作"])) add(scores, "aesthetic-creator", 19, "潜力位置包含审美/内容/创作");
  if (hasAny(input.praisedFor, ["有审美"])) add(scores, "aesthetic-creator", 15, "他人曾反馈有审美");
  if (hasAny(input.futureIdentityWords, ["美/有魅力"])) add(scores, "aesthetic-creator", 8, "未来身份期待包含美感和魅力");
  if (textHas(text, ["设计", "摄影", "时尚", "美业", "空间", "视觉", "审美"])) add(scores, "aesthetic-creator", 11, "开放信息出现审美/视觉相关线索");
  if (hasAny(input.tenYearAssets, ["作品/产品/公司", "个人品牌"])) add(scores, "aesthetic-creator", 5, "长期资产期待可承载审美作品化");

  if (hasAny(input.missionPreference, ["影响力线"])) add(scores, "influence-messenger", 26, "主线偏好选择影响力线");
  if (hasAny(input.potentialAreas, ["表达", "沟通", "影响别人"])) add(scores, "influence-messenger", 18, "潜力位置包含表达/沟通/影响别人");
  if (hasAny(input.coreDesires, ["影响力", "社会认可"])) add(scores, "influence-messenger", 13, "核心驱动力包含影响力或被看见");
  if (hasAny(input.aliveFeeling, ["被别人认可", "赞赏", "看见"])) add(scores, "influence-messenger", 12, "被认可和被看见会激活用户");
  if (hasAny(input.preferredWorkMode, ["做内容和表达"])) add(scores, "influence-messenger", 10, "偏好内容和表达型工作");
  if (hasAny(input.futureIdentityWords, ["有影响力"])) add(scores, "influence-messenger", 9, "未来身份期待包含影响力");

  if (hasAny(input.missionPreference, ["帮助他人线"])) add(scores, "helper", 26, "主线偏好选择帮助他人线");
  if (hasAny(input.potentialAreas, ["教育", "咨询", "帮助别人理清问题", "服务", "陪伴", "情绪理解"])) add(scores, "helper", 18, "潜力位置包含咨询/教育/服务/陪伴");
  if (hasAny(input.coreDesires, ["帮助别人"])) add(scores, "helper", 14, "核心驱动力包含帮助别人");
  if (hasAny(input.aliveFeeling, ["帮别人解决问题"])) add(scores, "helper", 13, "帮助别人解决问题会激活用户");
  if (hasAny(input.futureIdentityWords, ["帮助别人", "温暖"])) add(scores, "helper", 8, "未来身份期待包含帮助和温暖");
  if (hasAny(input.praisedFor, ["有同理心", "很会照顾别人感受"])) add(scores, "helper", 8, "他人反馈包含同理心和照顾感受");

  if (hasAny(input.potentialAreas, ["组织", "管理", "推进项目"])) add(scores, "community-builder", 16, "潜力位置包含组织/管理/推进项目");
  if (hasAny(input.aliveFeeling, ["组织资源", "撮合事情", "推动项目"])) add(scores, "community-builder", 14, "推动项目和组织资源会激活用户");
  if (hasAny(input.preferredWorkMode, ["做管理和组织", "做项目推进"])) add(scores, "community-builder", 13, "偏好组织管理或项目推进");
  if (hasAny(input.praisedFor, ["组织能力强", "有领导力"])) add(scores, "community-builder", 10, "他人反馈包含组织能力或领导力");
  if (textHas(text, ["社群", "活动", "团队", "会员", "组织"])) add(scores, "community-builder", 8, "开放信息出现社群/团队组织线索");

  if (hasAny(input.potentialAreas, ["分析", "判断", "解决复杂问题", "研究", "学习", "知识体系搭建"])) add(scores, "deep-researcher", 18, "潜力位置包含分析/研究/知识体系");
  if (hasAny(input.aliveFeeling, ["深入研究一个复杂问题"])) add(scores, "deep-researcher", 16, "深入研究复杂问题会激活用户");
  if (hasAny(input.learningStyle, ["研究深挖型"])) add(scores, "deep-researcher", 14, "学习方式偏研究深挖");
  if (input.decisionStyle.includes("研究大量信息")) add(scores, "deep-researcher", 9, "决策风格偏大量研究后判断");
  if (hasAny(input.praisedFor, ["很会分析问题"])) add(scores, "deep-researcher", 8, "他人反馈包含分析能力");
  if (hasAny(input.tenYearAssets, ["方法论/系统/知识资产", "专业能力"])) add(scores, "deep-researcher", 7, "长期资产期待包含知识资产或专业能力");

  if (hasAny(input.potentialAreas, ["技术", "数据", "工具使用"])) add(scores, "ai-augmenter", 20, "潜力位置包含技术/数据/工具使用");
  if (hasAny(input.missionPreference, ["系统构建线"])) add(scores, "ai-augmenter", 8, "系统构建线可被 AI 和自动化放大");
  if (textHas(text, ["AI", "Agent", "自动化", "数据", "工具", "效率", "编程", "代码"])) add(scores, "ai-augmenter", 18, "开放信息出现 AI/自动化/数据工具线索");
  if (hasAny(input.aliveFeeling, ["学会一个新技能"])) add(scores, "ai-augmenter", 5, "新技能学习能激活用户");
  if (hasAny(input.preferredWorkMode, ["做产品和系统", "做分析和判断"])) add(scores, "ai-augmenter", 6, "工作偏好适合技术工具放大");

  if (hasAny(input.missionPreference, ["专业深耕线"])) add(scores, "specialist", 26, "主线偏好选择专业深耕线");
  if (hasAny(input.tenYearAssets, ["专业能力", "学历和身份"])) add(scores, "specialist", 14, "10年资产期待包含专业能力/学历身份");
  if (hasAny(input.aliveFeeling, ["获得身份", "学历", "资格", "背书"])) add(scores, "specialist", 13, "资格背书会激活用户");
  if (hasAny(input.futureIdentityWords, ["专业", "可靠", "有长期主义"])) add(scores, "specialist", 9, "未来身份期待包含专业/可靠/长期主义");
  if (hasAny(input.learningStyle, ["考试证书型", "系统课程型"])) add(scores, "specialist", 8, "学习方式适合证书和长期专业训练");
  if (input.decisionStyle.includes("一旦认定，会长期坚持")) add(scores, "specialist", 8, "决策风格具备长期坚持线索");

  if (hasAny(input.missionPreference, ["财富自由线"])) add(scores, "wealth-operator", 26, "主线偏好选择财富自由线");
  if (hasAny(input.coreDesires, ["金钱安全感", "自由和选择权"])) add(scores, "wealth-operator", 15, "核心驱动力包含金钱安全感和选择权");
  if (hasAny(input.aliveFeeling, ["赚到钱", "收入增长"])) add(scores, "wealth-operator", 16, "收入增长会强烈激活用户");
  if (hasAny(input.potentialAreas, ["销售", "成交", "赚钱嗅觉"])) add(scores, "wealth-operator", 15, "潜力位置包含销售/成交/赚钱嗅觉");
  if (hasAny(input.tenYearAssets, ["资产和现金流"])) add(scores, "wealth-operator", 15, "长期资产期待包含资产和现金流");
  if (input.currentPlayerState.includes("金币副本")) add(scores, "wealth-operator", 8, "当前玩家状态处在金币副本");

  if (hasAny(input.missionPreference, ["资源整合线"])) add(scores, "resource-integrator", 26, "主线偏好选择资源整合线");
  if (hasAny(input.potentialAreas, ["资源整合", "人脉连接"])) add(scores, "resource-integrator", 18, "潜力位置包含资源整合/人脉连接");
  if (hasAny(input.aliveFeeling, ["组织资源", "撮合事情", "推动项目"])) add(scores, "resource-integrator", 14, "资源撮合和推动项目会激活用户");
  if (hasAny(input.futureIdentityWords, ["有资源"])) add(scores, "resource-integrator", 9, "未来身份期待包含有资源");
  if (hasAny(input.tenYearAssets, ["人脉和资源"])) add(scores, "resource-integrator", 13, "10年资产期待包含人脉和资源");
  if (textHas(text, ["BD", "商务", "渠道", "合作", "资源", "撮合"])) add(scores, "resource-integrator", 8, "开放信息出现商务/资源整合线索");

  if (hasAny(input.missionPreference, ["稳定建设线"])) add(scores, "order-builder", 25, "主线偏好选择稳定建设线");
  if (hasAny(input.coreDesires, ["稳定", "家庭", "秩序"])) add(scores, "order-builder", 15, "核心驱动力包含稳定、家庭和秩序");
  if (hasAny(input.futureIdentityWords, ["稳定", "可靠"])) add(scores, "order-builder", 10, "未来身份期待包含稳定可靠");
  if (hasAny(input.potentialAreas, ["组织", "管理", "推进项目"])) add(scores, "order-builder", 10, "具备组织管理和推进项目潜力");
  if (hasAny(input.preferredWorkMode, ["有稳定团队和平台", "做管理和组织"])) add(scores, "order-builder", 10, "偏好稳定团队或管理组织模式");
  if (hasAny(input.tenYearAssets, ["家庭和稳定生活"])) add(scores, "order-builder", 14, "长期资产期待包含家庭和稳定生活");

  if (hasAny(input.missionPreference, ["探索地图线"])) add(scores, "world-explorer", 26, "主线偏好选择探索地图线");
  if (hasAny(input.currentBlockers, ["出国", "换城市"])) add(scores, "world-explorer", 12, "当前卡点包含出国/换城市");
  if (hasAny(input.coreDesires, ["探索世界和体验人生", "自由和选择权"])) add(scores, "world-explorer", 11, "核心驱动力包含探索世界和选择权");
  if (hasAny(input.potentialAreas, ["国际化", "语言", "跨文化适应"])) add(scores, "world-explorer", 18, "潜力位置包含国际化/语言/跨文化");
  if (hasAny(input.tenYearAssets, ["全球流动能力", "学历和身份"])) add(scores, "world-explorer", 13, "长期资产期待包含全球流动或身份");
  if (hasAny(input.futureIdentityWords, ["有国际视野", "自由"])) add(scores, "world-explorer", 8, "未来身份期待包含国际视野和自由");

  if (hasAny(input.coreDesires, ["探索世界和体验人生", "自由和选择权"])) add(scores, "experience-collector", 14, "核心驱动力包含体验和自由");
  if (hasAny(input.aliveFeeling, ["探索新地方", "新行业", "新机会"])) add(scores, "experience-collector", 16, "探索新场景会激活用户");
  if (hasAny(input.missionPreference, ["探索地图线"])) add(scores, "experience-collector", 10, "探索地图线可延伸为体验资产");
  if (hasAny(input.futureIdentityWords, ["自由", "有创造力"])) add(scores, "experience-collector", 7, "未来身份期待包含自由和创造力");
  if (textHas(text, ["旅行", "vlog", "生活方式", "体验", "自由职业"])) add(scores, "experience-collector", 12, "开放信息出现体验/生活方式线索");

  if (hasAny(input.missionPreference, ["自我升级线"])) add(scores, "self-upgrader", 26, "主线偏好选择自我升级线");
  if (hasAny(input.coreDesires, ["长期成长", "内在稳定", "自信"])) add(scores, "self-upgrader", 14, "核心驱动力包含成长和内在稳定");
  if (hasAny(input.aliveFeeling, ["学会一个新技能", "变美", "变强", "变自律"])) add(scores, "self-upgrader", 15, "学习/变强/变美会激活用户");
  if (hasAny(input.tenYearAssets, ["健康和精力", "内在稳定和自信"])) add(scores, "self-upgrader", 13, "长期资产期待包含健康精力和自信");
  if (hasAny(input.futureIdentityWords, ["强大", "美/有魅力", "有掌控感"])) add(scores, "self-upgrader", 9, "未来身份期待包含强大、魅力或掌控感");
  if (hasAny(input.learningStyle, ["系统课程型", "陪跑监督型", "项目实战型"])) add(scores, "self-upgrader", 5, "学习方式适合持续升级");

  if (hasAny(input.missionPreference, ["还不知道"])) add(scores, "hybrid-strategist", 14, "主线偏好中选择需要系统判断");
  if (hasAny(input.currentBlockers, ["很多想法", "不知道哪一个值得做"])) add(scores, "hybrid-strategist", 16, "当前卡点包含想法多但主线不清");
  if (hasAny(input.tenYearFear, ["反复横跳"])) add(scores, "hybrid-strategist", 13, "10年恐惧包含反复横跳");
  if (hasAny(input.potentialAreas, ["还不知道"])) add(scores, "hybrid-strategist", 8, "潜力位置暂不清晰");
  if (input.decisionStyle.includes("新机会改变原计划")) add(scores, "hybrid-strategist", 8, "决策风格容易被新机会改变");
  if (textHas(text, ["很多想法", "多个方向", "不知道选哪个", "纠结", "跨界", "复合"])) add(scores, "hybrid-strategist", 10, "开放信息出现多方向/跨界线索");

  const sorted = [...scores.values()]
    .map(({ archetype, score, reasons }) => ({
      archetypeId: archetype.id,
      nameZh: archetype.nameZh,
      nameEn: archetype.nameEn,
      score: Math.round(score),
      reasons: reasons.slice(0, 8),
    }))
    .sort((a, b) => b.score - a.score);

  const hybrid = sorted.find((item) => item.archetypeId === "hybrid-strategist");
  const highestNonHybrid = sorted.find((item) => item.archetypeId !== "hybrid-strategist");
  if (hybrid && highestNonHybrid && hybrid.score > highestNonHybrid.score + 6) {
    hybrid.score = highestNonHybrid.score + 6;
    hybrid.reasons.push("收敛规则：混合型用于解释复杂性，但仍需让主线落到可执行方向");
  }

  return sorted.sort((a, b) => b.score - a.score);
}
