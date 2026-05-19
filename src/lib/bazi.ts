import type { BaziChart, CareerFormInput } from "./types";

const noMetaphysicsText = "我不希望报告中加入命理判断";

const stemElements: Record<string, keyof NonNullable<BaziChart["fiveElements"]>> = {
  甲: "wood",
  乙: "wood",
  丙: "fire",
  丁: "fire",
  戊: "earth",
  己: "earth",
  庚: "metal",
  辛: "metal",
  壬: "water",
  癸: "water",
};

const branchElements: Record<string, keyof NonNullable<BaziChart["fiveElements"]>> = {
  寅: "wood",
  卯: "wood",
  巳: "fire",
  午: "fire",
  辰: "earth",
  戌: "earth",
  丑: "earth",
  未: "earth",
  申: "metal",
  酉: "metal",
  亥: "water",
  子: "water",
};

function buildBaseChart(input: CareerFormInput, source: BaziChart["source"], notes: string[]): BaziChart {
  return {
    birthDate: input.birthDate,
    birthTime: input.birthTime || undefined,
    birthPlace: input.birthPlace,
    calendarType: input.birthCalendarType,
    timeAccuracy: input.birthTimeAccuracy,
    notes,
    source,
  };
}

function countElements(pillars: Array<string | undefined>) {
  const fiveElements = {
    wood: 0,
    fire: 0,
    earth: 0,
    metal: 0,
    water: 0,
  };

  for (const pillar of pillars) {
    if (!pillar) continue;
    for (const char of pillar) {
      const element = stemElements[char] || branchElements[char];
      if (element) fiveElements[element] += 1;
    }
  }

  return fiveElements;
}

function parseDateParts(date: string) {
  const [year, month, day] = date.split("-").map((part) => Number(part));
  if (!year || !month || !day) return null;
  return { year, month, day };
}

function parseTimeParts(time?: string) {
  if (!time) return { hour: 12, minute: 0, known: false };
  const [hourValue, minuteValue] = time.split(":").map((part) => Number(part));
  return {
    hour: Number.isFinite(hourValue) ? hourValue : 12,
    minute: Number.isFinite(minuteValue) ? minuteValue : 0,
    known: Number.isFinite(hourValue),
  };
}

export async function generateBaziChart(input: CareerFormInput): Promise<BaziChart | null> {
  if (input.metaphysicsPreference === noMetaphysicsText) {
    return null;
  }

  const notes: string[] = [
    "八字在本产品中仅作为行为模式辅助画像，不作为确定性预测。",
  ];

  if (input.baziText?.trim()) {
    return {
      ...buildBaseChart(input, "user_provided", [
        ...notes,
        "用户提供了已有八字信息，系统未强制重新计算。",
      ]),
      behaviorNotes: ["用户已有八字文本已保存，建议由 Agent 转译为行为与执行语言。"],
    };
  }

  const dateParts = parseDateParts(input.birthDate);
  if (!dateParts || !input.birthPlace || !input.birthCalendarType) {
    return buildBaseChart(input, "unavailable", [
      ...notes,
      "出生信息不足，无法生成排盘辅助数据。",
    ]);
  }

  if (input.birthTimeAccuracy.includes("不知道") || !input.birthTime) {
    notes.push("出生时间不确定，时柱和部分行为模式判断可信度有限。");
  }

  if (input.birthCalendarType.includes("不确定")) {
    notes.push("用户未确认阳历/农历，排盘需要人工复核。");
  }

  try {
    const { Solar, Lunar } = (await import("lunar-javascript")) as any;
    const { year, month, day } = dateParts;
    const { hour, minute, known } = parseTimeParts(input.birthTime);
    const lunar = input.birthCalendarType.includes("阴历")
      ? Lunar.fromYmdHms(year, month, day, hour, minute, 0)
      : Solar.fromYmdHms(year, month, day, hour, minute, 0).getLunar();

    const yearPillar = safeCall(() => lunar.getYearInGanZhi());
    const monthPillar = safeCall(() => lunar.getMonthInGanZhi());
    const dayPillar = safeCall(() => lunar.getDayInGanZhi());
    const hourPillar = known ? safeCall(() => lunar.getTimeInGanZhi()) : undefined;
    const dayMaster = safeCall(() => lunar.getDayGan()) || dayPillar?.slice(0, 1);
    const tenGods = [
      safeCall(() => lunar.getYearShiShenGan()),
      safeCall(() => lunar.getMonthShiShenGan()),
      safeCall(() => lunar.getDayShiShenGan()),
      known ? safeCall(() => lunar.getTimeShiShenGan()) : undefined,
    ].filter(Boolean) as string[];

    return {
      ...buildBaseChart(input, "calculated", [
        ...notes,
        "系统已尝试自动计算四柱，具体命理判断建议人工复核后再做深度解读。",
      ]),
      yearPillar,
      monthPillar,
      dayPillar,
      hourPillar,
      dayMaster,
      fiveElements: countElements([yearPillar, monthPillar, dayPillar, hourPillar]),
      tenGods,
      behaviorNotes: [
        "请将四柱信息翻译为做事方式、决策节奏、压力反应和执行机制，不要做确定性命运预测。",
      ],
    };
  } catch (error) {
    return buildBaseChart(input, "fallback", [
      ...notes,
      "自动排盘失败，系统已保留出生信息用于人工或 Agent 辅助复核。",
      error instanceof Error ? `排盘错误：${error.message}` : "排盘错误：未知原因",
    ]);
  }
}

function safeCall(fn: () => string | undefined) {
  try {
    const value = fn();
    return typeof value === "string" && value.trim() ? value : undefined;
  } catch {
    return undefined;
  }
}
