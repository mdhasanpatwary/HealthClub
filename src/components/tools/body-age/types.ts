export interface QuestionOption {
  id: string;
  labelBn: string;
  subLabelBn?: string;
  emoji: string;
  ageImpact: number; // e.g. +3, -2, 0
  trait: "water" | "tea" | "sleep" | "activity" | "stairs" | "food" | "posture";
}

export interface QuizQuestion {
  id: string;
  questionNumber: number;
  titleBn: string;
  subtitleBn: string;
  iconName: string;
  options: QuestionOption[];
}

export interface UserAnswers {
  name: string;
  realAge: number;
  gender?: "male" | "female" | "other";
  answers: Record<string, string>; // questionId -> optionId
}

export interface MetricPill {
  label: string;
  value: string;
  status: "good" | "warning" | "danger";
  emoji: string;
}

export interface BodyAgeResult {
  realAge: number;
  bodyAge: number;
  ageDiff: number; // bodyAge - realAge
  archetypeTitleBn: string;
  archetypeSubtitleBn: string;
  archetypeBadgeBn: string;
  archetypeEmoji: string;
  funVerdictBn: string;
  doctorFunAdviceBn: string;
  metrics: MetricPill[];
  userName: string;
}

