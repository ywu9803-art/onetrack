import { type ClassValue, clsx } from "clsx";
import type { AgentSummary, CareerFormInput } from "./types";

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

export function formatDateTime(value?: string | null) {
  if (!value) return "-";
  try {
    return new Intl.DateTimeFormat("zh-CN", {
      dateStyle: "medium",
      timeStyle: "short",
      hour12: false,
    }).format(new Date(value));
  } catch {
    return value;
  }
}

export function optionalValue(value?: string | null) {
  const trimmed = value?.trim();
  return trimmed ? trimmed : null;
}

export function inputToSubmissionInsert(input: CareerFormInput) {
  return {
    name: input.name,
    contact: input.contact,
    age: input.age,
    location: input.location,
    education: input.education,
    current_life_stage: input.currentLifeStage,
    current_player_state: input.currentPlayerState,
    current_status: input.currentStatus,
    languages: optionalValue(input.languages),
    experience: input.experience,
    budget: optionalValue(input.budget),
    time_available: optionalValue(input.timeAvailable),
    current_blockers: input.currentBlockers,
    ten_year_fear: input.tenYearFear,
    current_problem: optionalValue(input.currentProblem),
    core_desires: input.coreDesires,
    alive_feeling: input.aliveFeeling,
    priority_order: optionalValue(input.priorityOrder),
    ideal_3_years: input.ideal3Years,
    decision_style: input.decisionStyle,
    execution_style: input.executionStyle,
    stress_response: input.stressResponse,
    learning_style: input.learningStyle,
    energy_pattern: input.energyPattern,
    potential_areas: input.potentialAreas,
    praised_for: input.praisedFor ?? [],
    preferred_work_mode: input.preferredWorkMode ?? [],
    mission_preference: input.missionPreference,
    future_identity_words: input.futureIdentityWords,
    ten_year_assets: input.tenYearAssets,
    undesired_life: input.undesiredLife ?? [],
    birth_date: input.birthDate,
    birth_time: optionalValue(input.birthTime),
    birth_time_accuracy: input.birthTimeAccuracy,
    birth_place: input.birthPlace,
    birth_calendar_type: input.birthCalendarType,
    gender_for_bazi: optionalValue(input.genderForBazi),
    bazi_known: optionalValue(input.baziKnown),
    bazi_text: optionalValue(input.baziText),
    metaphysics_preference: input.metaphysicsPreference,
    turning_point_story: optionalValue(input.turningPointStory),
    long_term_interest: optionalValue(input.longTermInterest),
    desired_judgement: optionalValue(input.desiredJudgement),
    extra: optionalValue(input.extra),
    consent: input.consent,
    processing_status: "pending",
  };
}

export function fallbackSummaryFromScore(score?: {
  archetypeId: string;
  nameZh: string;
  nameEn: string;
}): AgentSummary {
  if (!score) {
    return {
      primaryArchetype: "hybrid-strategist",
      primaryArchetypeLabel: "混合型玩家 Hybrid Strategist",
      secondaryArchetypes: [],
      playerTypeSummary: "主线待收敛的混合型玩家",
      mainBuff: "拥有多方向探索欲",
      mainDebuff: "方向过多，容易分散",
      recommendedMission: "用复合能力组合，验证一条最能持续积累的主线。",
    };
  }

  return {
    primaryArchetype: score.archetypeId,
    primaryArchetypeLabel: `${score.nameZh} ${score.nameEn}`,
    secondaryArchetypes: [],
    playerTypeSummary: `${score.nameZh}玩家`,
    mainBuff: "初步原型分数显示出明确优势",
    mainDebuff: "仍需要通过真实任务验证主线",
    recommendedMission: "用当前优势能力，解决一个真实问题，最终积累可复用的长期资产。",
  };
}
