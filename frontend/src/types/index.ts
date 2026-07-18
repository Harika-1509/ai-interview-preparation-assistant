export interface User {
  _id: string;
  name: string;
  email: string;
  avatarUrl?: string;
  college?: string;
  graduationYear?: number;
  theme: 'light' | 'dark' | 'system';
  role: 'student' | 'admin';
  createdAt: string;
}

export type InterviewType = 'Technical' | 'HR' | 'Behavioral' | 'Managerial' | 'Full Loop';

export interface ReportInput {
  name: string;
  email: string;
  targetRole: string;
  targetCompany: string;
  experience: string;
  skills: string[];
  interviewType: InterviewType;
  resumeUrl: string;
  resumeFileName: string;
}

export type ReportStatus = 'queued' | 'processing' | 'completed' | 'failed';

/** Generic building blocks the ReportRenderer knows how to draw */
export interface QAItem {
  question: string;
  answer?: string;
  difficulty?: 'Easy' | 'Medium' | 'Hard';
  category?: string;
}

export interface StarAnswer {
  question: string;
  situation: string;
  task: string;
  action: string;
  result: string;
}

export interface RoadmapDay {
  day: number | string;
  focus: string;
  tasks: string[];
}

export interface ChecklistGroup {
  group: string;
  items: string[];
}

export interface SkillGapItem {
  skill: string;
  currentLevel: number; // 0-100
  requiredLevel: number; // 0-100
  priority: 'High' | 'Medium' | 'Low';
}

export interface ReportSections {
  resumeSummary?: string;
  resumeReview?: string;
  resumeImprovements?: string[];
  selfIntro30s?: string;
  selfIntro1m?: string;
  selfIntro2m?: string;
  strengths?: string[];
  weaknesses?: string[];
  skillGapAnalysis?: SkillGapItem[];
  technicalConcepts?: { topic: string; explanation: string }[];
  dsaTopics?: string[];
  oopTopics?: string[];
  dbmsTopics?: string[];
  osTopics?: string[];
  cnTopics?: string[];
  resumeQuestions?: QAItem[];
  projectQuestionsEasy?: QAItem[];
  projectQuestionsMedium?: QAItem[];
  projectQuestionsHard?: QAItem[];
  technicalQuestions?: QAItem[];
  codingQuestions?: QAItem[];
  hrQuestions?: QAItem[];
  behavioralQuestions?: QAItem[];
  starAnswers?: StarAnswer[];
  companySpecificQuestions?: QAItem[];
  communicationTips?: string[];
  confidenceTips?: string[];
  bodyLanguageTips?: string[];
  commonMistakes?: string[];
  roadmap7Day?: RoadmapDay[];
  roadmap14Day?: RoadmapDay[];
  roadmap30Day?: RoadmapDay[];
  codingResources?: { name: string; url: string; description?: string }[];
  mockInterviewPlatforms?: { name: string; url: string; description?: string }[];
  finalChecklist?: ChecklistGroup[];
  [key: string]: unknown;
}

export interface Report {
  _id: string;
  user: string;
  input: ReportInput;
  status: ReportStatus;
  errorMessage?: string;
  overallReadinessScore?: number;
  atsScore?: number;
  sections: ReportSections;
  isFavorite: boolean;
  title: string;
  createdAt: string;
  completedAt?: string;
}

export interface DashboardStats {
  totalReports: number;
  completedReports: number;
  latestReport: Report | null;
  avgAtsScore: number;
  avgReadinessScore: number;
}

export interface ApiResponse<T> {
  status: 'success' | 'fail' | 'error';
  message?: string;
  data: T;
}

export interface PaginatedReports {
  reports: Report[];
  page: number;
  totalPages: number;
  total: number;
}
