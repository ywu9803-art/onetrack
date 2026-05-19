import { z } from "zod";

const text = (max: number, fieldName: string) =>
  z
    .string({ required_error: `${fieldName}为必填项` })
    .trim()
    .min(1, `${fieldName}为必填项`)
    .max(max, `${fieldName}不能超过 ${max} 个字符`);

const optionalText = (max: number) =>
  z
    .string()
    .trim()
    .max(max, `不能超过 ${max} 个字符`)
    .optional()
    .or(z.literal(""));

const textArea = optionalText(3000);

const requiredArray = (fieldName: string) =>
  z
    .array(z.string().trim().min(1))
    .min(1, `${fieldName}至少选择一项`)
    .max(20, `${fieldName}选择过多`);

const maxThreeArray = (fieldName: string) =>
  z
    .array(z.string().trim().min(1))
    .min(1, `${fieldName}至少选择一项`)
    .max(3, `${fieldName}最多选择 3 个`);

export const careerFormSchema = z.object({
  name: text(80, "姓名/昵称"),
  contact: text(120, "联系方式"),
  age: text(20, "年龄"),
  location: text(120, "当前城市/国家"),
  education: text(300, "最高学历和专业"),
  currentLifeStage: text(160, "人生阶段"),
  currentPlayerState: text(160, "玩家状态"),
  currentStatus: text(80, "目前身份"),
  languages: textArea,
  experience: text(3000, "经历"),
  budget: optionalText(120),
  timeAvailable: optionalText(80),
  currentBlockers: requiredArray("当前卡关点"),
  tenYearFear: requiredArray("10年后担心"),
  currentProblem: textArea,
  coreDesires: maxThreeArray("核心驱动力"),
  aliveFeeling: maxThreeArray("活着有感觉的事情"),
  priorityOrder: textArea,
  ideal3Years: text(3000, "理想3年后生活"),
  decisionStyle: text(160, "决策方式"),
  executionStyle: requiredArray("执行状态"),
  stressResponse: requiredArray("压力反应"),
  learningStyle: requiredArray("学习方式"),
  energyPattern: text(160, "能量模式"),
  potentialAreas: requiredArray("潜力位置"),
  praisedFor: z.array(z.string()).max(20).optional().default([]),
  preferredWorkMode: z.array(z.string()).max(20).optional().default([]),
  missionPreference: maxThreeArray("主线偏好"),
  futureIdentityWords: maxThreeArray("未来身份词"),
  tenYearAssets: maxThreeArray("10年资产"),
  undesiredLife: z.array(z.string()).max(20).optional().default([]),
  birthDate: text(30, "出生日期"),
  birthTime: optionalText(20),
  birthTimeAccuracy: text(120, "出生时间准确度"),
  birthPlace: text(120, "出生城市/国家"),
  birthCalendarType: text(80, "出生日期类型"),
  genderForBazi: optionalText(40),
  baziKnown: optionalText(80),
  baziText: textArea,
  metaphysicsPreference: text(120, "命理接受程度"),
  turningPointStory: textArea,
  longTermInterest: textArea,
  desiredJudgement: textArea,
  extra: textArea,
  consent: z.literal(true, {
    errorMap: () => ({ message: "请确认同意声明后再提交" }),
  }),
});

export type CareerFormSchema = z.infer<typeof careerFormSchema>;
