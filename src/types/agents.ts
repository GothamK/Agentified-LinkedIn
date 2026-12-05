export type AppMode = "free" | "premium";

export type AppRoute =
  | "/"
  | "/jobs"
  | "/network"
  | "/circles"
  | "/messaging"
  | "/companies"
  | "/profile";

export type AgentTier = "free" | "premium";

export type AgentId =
  | "agent_curation"
  | "agent_publishing"
  | "agent_role_discovery"
  | "agent_application"
  | "agent_graph"
  | "agent_referral"
  | "agent_peer_circle"
  | "agent_identity"
  | "agent_telemetry"
  | "agent_skill_proof"
  | "agent_outreach"
  | "agent_employer_intel"
  | "agent_commercial";

export type AgentIconKey =
  | "filter"
  | "pen"
  | "compass"
  | "send"
  | "network"
  | "route"
  | "shield"
  | "user"
  | "activity"
  | "award"
  | "mail"
  | "building"
  | "briefcase";

export type CurationViewMode = "high-signal" | "all" | "digest";

export type CircleViewMode = "threads" | "decoder" | "ask";

export type CircleCategory =
  | "Compensation & Offers"
  | "Layoffs & Reorgs"
  | "Manager & Culture"
  | "Interview Debriefs";

export type PublishingTone = "Analytical" | "Contrarian" | "Storytelling";

export interface AgentExecutionStep {
  id: string;
  label: string;
  tool: string;
  detail: string;
  durationMs: number;
  status: "pending" | "running" | "done";
}

export interface AgentScenarioTab {
  id: string;
  label: string;
  title: string;
  metricBadge: string;
  summary: string;
  recommendation: string;
}

export interface AgentHandoff {
  agentId: AgentId;
  label: string;
  route: AppRoute;
}

export interface AgentDefinition {
  id: AgentId;
  name: string;
  shortName: string;
  subtitle: string;
  icon: AgentIconKey;
  tier: AgentTier;
  route: AppRoute;
  tag?: string;
  valueCallout: string;
  previewMetrics: {
    label: string;
    value: string;
    redactedHint: string;
  }[];
  quickActions: {
    label: string;
    prompt: string;
  }[];
  defaultSteps: Omit<AgentExecutionStep, "status">[];
  scenarios: AgentScenarioTab[];
  handoffs: AgentHandoff[];
}

export interface ProfileExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  bullets: string[];
  metricsUpgraded?: boolean;
}

export interface UserProfileData {
  name: string;
  initials: string;
  role: string;
  domain: string;
  headline: string;
  location: string;
  experienceYears: number;
  noticePeriodDays: number;
  currentCtcLpa: number;
  expectedCtcRange: string;
  currentCompany: string;
  about: string;
  skills: string[];
  openTo: string[];
  openToWorkVisibility: "Recruiters Only" | "All LinkedIn Members" | "Paused";
  connectionsCount: number;
  profileViews: number;
  searchAppearances: number;
  positioningScore: number;
  experience: ProfileExperienceItem[];
}

export interface JobListing {
  id: string;
  title: string;
  company: string;
  companyId: string;
  companyInitials: string;
  location: string;
  hub: "Bengaluru" | "Hyderabad";
  workMode: "Hybrid" | "On-site" | "Remote India";
  ctcRangeLpa: string;
  inHandMonthlyEstimate: string;
  noticePeriodTolerance: string;
  ghostJobRiskScore: number;
  ghostJobRiskLabel: "Low" | "Moderate" | "High";
  recruiterLastActive: string;
  shortlistRatePercent: number;
  baseMatchScore: number;
  skills: string[];
  postedAgo: string;
  applicantsCount: number;
  referralBridgeName?: string;
  applied: boolean;
  saved: boolean;
}

export interface SubmittedApplication {
  id: string;
  jobId: string;
  company: string;
  roleTitle: string;
  appliedAt: string;
  stage:
    | "ATS Parsed"
    | "Recruiter Reviewed"
    | "Shortlist Cluster"
    | "HM Interview Loop";
  callbackProbability: number;
  atsMatchScore: number;
  recruiterLastActive: string;
  recruiterSignal: string;
  shortlistPercentile: string;
  verifiedProofAttached: boolean;
  referralAttached: boolean;
}

export interface SkillProofBadge {
  id: string;
  title: string;
  domain: string;
  percentile: string;
  score: number;
  issuedAt: string;
  boostPercent: number;
  targetCompanies: string[];
  verificationHash: string;
  earned: boolean;
}

export type NetworkSegment =
  | "Target Company Insiders"
  | "Alumni (IIM / IIT / Past Orgs)"
  | "Hiring Managers";

export interface NetworkConnection {
  id: string;
  name: string;
  initials: string;
  role: string;
  company: string;
  location: string;
  degree: "1st" | "2nd";
  mutualCount: number;
  sharedContext: string;
  segment: NetworkSegment;
  tailoredNote: string;
  connected: boolean;
  linkedJobId?: string;
}

export interface ReferralPath {
  id: string;
  jobId: string;
  targetCompany: string;
  targetRole: string;
  bridgeName: string;
  bridgeInitials: string;
  bridgeRole: string;
  degree: "1st" | "2nd";
  relationshipContext: string;
  warmthScore: number;
  replyLikelihood: string;
  historicalResponseRate: string;
  hops: string[];
  requested: boolean;
  requestedAt?: string;
  draftNote: string;
}

export interface PeerCircleReply {
  id: string;
  anonAuthorTitle: string;
  verifiedBadge: string;
  body: string;
  timestamp: string;
}

export interface PeerCircleThread {
  id: string;
  circleName: string;
  category: CircleCategory;
  anonAuthorTitle: string;
  companyTag: string;
  timestamp: string;
  title: string;
  body: string;
  upvotes: number;
  upvotedByMe?: boolean;
  repliesCount: number;
  verifiedBadge: string;
  keyMetric: string;
  replies?: PeerCircleReply[];
}

export interface FeedPost {
  id: string;
  authorName: string;
  authorInitials: string;
  authorHeadline: string;
  timestamp: string;
  category: string;
  content: string;
  likes: number;
  comments: number;
  reposts: number;
  likedByMe?: boolean;
  isAiSlop: boolean;
  slopReason?: string;
  signalScore: number;
  signalLabel: string;
  isUserPost?: boolean;
  tone?: PublishingTone;
}

export interface CompanyIntel {
  id: string;
  name: string;
  initials: string;
  sector: string;
  hq: string;
  stage: string;
  followersCount: string;
  headcountIndia: string;
  headcountVelocity: string;
  attritionRate: string;
  salaryPercentiles: {
    p50: string;
    p75: string;
    p90: string;
  };
  monthlyHiringTrend: {
    month: string;
    hired: number;
    attrition: number;
  }[];
  levelCtcBands: {
    level: "L4" | "L5" | "L6";
    fixed: string;
    variable: string;
    esop: string;
    total: string;
    vsMarket: string;
  }[];
  interviewRounds: {
    round: string;
    focus: string;
    passRate: string;
  }[];
  esopLiquidityNote: string;
  hiringPulse: string;
  openPmRoles: number;
  linkedJobId: string;
}

export interface StorefrontPackage {
  id: string;
  title: string;
  durationMins: number;
  priceInr: number;
  priceDisplay: string;
  description: string;
  active: boolean;
  bookingsCount: number;
}

export interface BoostedPostCampaign {
  id: string;
  postId: string;
  postSnippet: string;
  icpTarget: string;
  budgetInr: number;
  budgetDisplay: string;
  projectedLeads: number;
  projectedBookedCalls: number;
  status: "Active";
  launchedAt: string;
}

export interface ConsultationService {
  id: string;
  expertName: string;
  expertInitials: string;
  expertTitle: string;
  company: string;
  title: string;
  category: "Mock PM Case" | "B2B SaaS GTM Audit" | "CTC Negotiation";
  durationMins: number;
  priceInr: number;
  priceDisplay: string;
  rating: number;
  sessionsCompleted: number;
  nextSlot: string;
  highlights: string[];
  booked: boolean;
}

export interface OutreachMessage {
  id: string;
  recipientName: string;
  recipientInitials: string;
  recipientRole: string;
  company: string;
  channel:
    | "Warm Referral"
    | "Hiring Manager Direct"
    | "Executive InMail"
    | "Expert Booking";
  status: "Draft Ready" | "Sent" | "Replied";
  replyRatePrediction: string;
  unread: boolean;
  sourceAgent?: AgentId;
  messages: {
    id: string;
    sender: "me" | "them";
    text: string;
    timestamp: string;
  }[];
}

export interface ChatDrawerMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
  agentId?: AgentId;
  lockedPremium?: boolean;
  executionSteps?: AgentExecutionStep[];
  scenarios?: AgentScenarioTab[];
  actionSummary?: string;
  handoffs?: AgentHandoff[];
}
