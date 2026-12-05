"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { usePathname } from "next/navigation";
import {
  AGENT_DEFINITIONS,
  INITIAL_APPLICATIONS,
  INITIAL_CIRCLE_THREADS,
  INITIAL_COMPANY_INTEL,
  INITIAL_CONNECTIONS,
  INITIAL_CONSULTATIONS,
  INITIAL_FEED_POSTS,
  INITIAL_JOBS,
  INITIAL_OUTREACH,
  INITIAL_PROFILE,
  INITIAL_REFERRAL_PATHS,
  INITIAL_SKILL_BADGES,
  INITIAL_STOREFRONT_PACKAGES,
  ROUTE_AGENTS,
} from "@/data/seedData";
import {
  AgentExecutionStep,
  AgentId,
  AppMode,
  AppRoute,
  BoostedPostCampaign,
  ChatDrawerMessage,
  CircleCategory,
  CircleViewMode,
  CompanyIntel,
  ConsultationService,
  CurationViewMode,
  FeedPost,
  JobListing,
  NetworkConnection,
  OutreachMessage,
  PeerCircleReply,
  PeerCircleThread,
  PublishingTone,
  ReferralPath,
  SkillProofBadge,
  StorefrontPackage,
  SubmittedApplication,
  UserProfileData,
} from "@/types/agents";

export interface AppStateContextValue {
  mode: AppMode;
  setMode: (next: AppMode) => void;
  toggleMode: () => void;
  activeRoute: AppRoute;

  // Core mutable domain state
  profileData: UserProfileData;
  jobs: JobListing[];
  selectedJobId: string;
  setSelectedJobId: (jobId: string) => void;
  applications: SubmittedApplication[];
  lastTelemetryScanAt: string;
  runFreshTelemetryScan: () => void;
  feedPosts: FeedPost[];
  hideAiSlop: boolean;
  toggleHideAiSlop: () => void;
  curationViewMode: CurationViewMode;
  setCurationViewMode: (next: CurationViewMode) => void;
  circleViewMode: CircleViewMode;
  setCircleViewMode: (next: CircleViewMode) => void;
  decoderCtcLpa: number;
  setDecoderCtcLpa: (lpa: number) => void;
  publishingPresetTrigger: { topic: string; tone: PublishingTone; nonce: number } | null;
  triggerPublishingDraft: (topic: string, tone: PublishingTone) => void;
  skillBadges: SkillProofBadge[];
  earnedBadges: SkillProofBadge[];
  networkConnections: NetworkConnection[];
  referralPaths: ReferralPath[];
  referralRequests: ReferralPath[];
  circleThreads: PeerCircleThread[];
  companyIntel: CompanyIntel[];
  selectedCompanyId: string;
  setSelectedCompanyId: (companyId: string) => void;
  consultationServices: ConsultationService[];
  bookedConsultations: ConsultationService[];
  storefrontPackages: StorefrontPackage[];
  storefrontGmvInr: number;
  hasBookableSessionBadge: boolean;
  boostedCampaigns: BoostedPostCampaign[];
  outreachThreads: OutreachMessage[];

  // Navigation & Global Search
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  highlightedAgentId: AgentId | null;
  highlightAgent: (agentId: AgentId) => void;

  // Bottom Agent Chat Bar state
  chatDrawerOpen: boolean;
  setChatDrawerOpen: (open: boolean) => void;
  chatHistory: ChatDrawerMessage[];
  clearChatHistory: () => void;
  isCommandRunning: boolean;
  runAgentCommand: (agentId: AgentId | "auto", promptOrAction: string) => void;

  // Cross-agent mutations & helpers
  getEffectiveMatchScore: (job: JobListing) => number;
  getJobMatchBreakdown: (job: JobListing) => {
    base: number;
    skillBoost: number;
    referralBoost: number;
    total: number;
  };
  toggleLikeFeedPost: (postId: string) => void;
  publishFeedPost: (content: string, category?: string) => void;
  toggleSaveJob: (jobId: string) => void;
  applyToJob: (jobId: string) => void;
  earnSkillBadge: (badgeId: string) => void;
  awardSkillProofSimulation: (payload: {
    id: string;
    title: string;
    domain: string;
    percentile: string;
    score: number;
    boostPercent: number;
    targetCompanies: string[];
  }) => void;
  connectWithPeer: (connectionId: string, customNote?: string) => void;
  requestReferral: (referralId: string, customDraftNote?: string) => void;
  upvoteCircleThread: (threadId: string) => void;
  addCircleThread: (payload: {
    title: string;
    body: string;
    companyTag: string;
    circleName: string;
    category?: CircleCategory;
    anonAuthorTitle?: string;
  }) => void;
  sendOutreachMessage: (threadId: string, text: string) => void;
  sendPremiumInMail: (payload: {
    recipientName: string;
    recipientInitials: string;
    recipientRole: string;
    company: string;
    goal: string;
    text: string;
    replyRatePrediction: string;
  }) => string;
  bookConsultation: (serviceId: string) => void;
  toggleStorefrontPackage: (packageId: string) => void;
  simulateStorefrontBooking: (packageId: string) => void;
  launchPostBoostCampaign: (payload: {
    postId: string;
    icpTarget: string;
    budgetInr: number;
    projectedLeads: number;
    projectedBookedCalls: number;
  }) => void;
  updateProfileHeadline: (headline: string) => void;
  updateProfileLogistics: (payload: {
    headline?: string;
    about?: string;
    noticePeriodDays?: number;
    expectedCtcRange?: string;
    openTo?: string[];
    openToWorkVisibility?: UserProfileData["openToWorkVisibility"];
    boostScore?: number;
  }) => void;
  applyImpactMetricsUpgrade: () => void;
}

const AppStateContext = createContext<AppStateContextValue | null>(null);

function resolveRoute(pathname: string): AppRoute {
  const valid: AppRoute[] = [
    "/",
    "/jobs",
    "/network",
    "/circles",
    "/messaging",
    "/companies",
    "/profile",
  ];
  return (valid.includes(pathname as AppRoute) ? pathname : "/") as AppRoute;
}

export function AppStateProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const activeRoute = resolveRoute(pathname);

  const [mode, setModeState] = useState<AppMode>("free");
  const [profileData, setProfileData] = useState<UserProfileData>(INITIAL_PROFILE);
  const [jobs, setJobs] = useState<JobListing[]>(INITIAL_JOBS);
  const [selectedJobId, setSelectedJobId] = useState<string>("job-zeta");
  const [applications, setApplications] =
    useState<SubmittedApplication[]>(INITIAL_APPLICATIONS);
  const [lastTelemetryScanAt, setLastTelemetryScanAt] =
    useState<string>("2 mins ago");
  const [feedPosts, setFeedPosts] = useState<FeedPost[]>(INITIAL_FEED_POSTS);
  const [curationViewMode, setCurationViewModeState] =
    useState<CurationViewMode>("high-signal");
  const [circleViewMode, setCircleViewMode] =
    useState<CircleViewMode>("threads");
  const [decoderCtcLpa, setDecoderCtcLpa] = useState<number>(45);
  const [publishingPresetTrigger, setPublishingPresetTrigger] = useState<{
    topic: string;
    tone: PublishingTone;
    nonce: number;
  } | null>(null);
  const hideAiSlop = curationViewMode === "high-signal";
  const [skillBadges, setSkillBadges] =
    useState<SkillProofBadge[]>(INITIAL_SKILL_BADGES);
  const [networkConnections, setNetworkConnections] =
    useState<NetworkConnection[]>(INITIAL_CONNECTIONS);
  const [referralPaths, setReferralPaths] =
    useState<ReferralPath[]>(INITIAL_REFERRAL_PATHS);
  const [circleThreads, setCircleThreads] =
    useState<PeerCircleThread[]>(INITIAL_CIRCLE_THREADS);
  const [companyIntel] = useState<CompanyIntel[]>(INITIAL_COMPANY_INTEL);
  const [selectedCompanyId, setSelectedCompanyId] =
    useState<string>("comp-razorpay");
  const [consultationServices, setConsultationServices] = useState<
    ConsultationService[]
  >(INITIAL_CONSULTATIONS);
  const [storefrontPackages, setStorefrontPackages] = useState<
    StorefrontPackage[]
  >(INITIAL_STOREFRONT_PACKAGES);
  const [hasBookableSessionBadge, setHasBookableSessionBadge] =
    useState<boolean>(false);
  const [boostedCampaigns, setBoostedCampaigns] = useState<
    BoostedPostCampaign[]
  >([]);
  const [outreachThreads, setOutreachThreads] =
    useState<OutreachMessage[]>(INITIAL_OUTREACH);

  const [searchQuery, setSearchQuery] = useState<string>("");
  const [highlightedAgentId, setHighlightedAgentId] = useState<AgentId | null>(
    null
  );

  const [chatDrawerOpen, setChatDrawerOpen] = useState<boolean>(false);
  const [chatHistory, setChatHistory] = useState<ChatDrawerMessage[]>([]);
  const [isCommandRunning, setIsCommandRunning] = useState<boolean>(false);

  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  // Synchronize root HTML data-theme attribute cleanly on client
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", mode);
  }, [mode]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach(clearTimeout);
    };
  }, []);

  const setMode = useCallback((next: AppMode) => {
    setModeState(next);
  }, []);

  const toggleMode = useCallback(() => {
    setModeState((prev) => (prev === "free" ? "premium" : "free"));
  }, []);

  const setCurationViewMode = useCallback((next: CurationViewMode) => {
    setCurationViewModeState(next);
  }, []);

  const toggleHideAiSlop = useCallback(() => {
    setCurationViewModeState((prev) =>
      prev === "high-signal" ? "all" : "high-signal"
    );
  }, []);

  const triggerPublishingDraft = useCallback(
    (topic: string, tone: PublishingTone) => {
      setPublishingPresetTrigger({ topic, tone, nonce: Date.now() });
    },
    []
  );

  const highlightAgent = useCallback((agentId: AgentId) => {
    setHighlightedAgentId(agentId);
    const t = setTimeout(() => {
      setHighlightedAgentId((curr) => (curr === agentId ? null : curr));
    }, 2600);
    timersRef.current.push(t);
  }, []);

  const earnedBadges = useMemo(
    () => skillBadges.filter((b) => b.earned),
    [skillBadges]
  );

  const referralRequests = useMemo(
    () => referralPaths.filter((r) => r.requested),
    [referralPaths]
  );

  const bookedConsultations = useMemo(
    () => consultationServices.filter((c) => c.booked),
    [consultationServices]
  );

  const storefrontGmvInr = useMemo(
    () =>
      storefrontPackages.reduce(
        (sum, pkg) => sum + pkg.priceInr * pkg.bookingsCount,
        0
      ),
    [storefrontPackages]
  );

  const getJobMatchBreakdown = useCallback(
    (job: JobListing) => {
      let skillBoost = 0;
      earnedBadges.forEach((badge) => {
        if (badge.targetCompanies.includes(job.company)) {
          skillBoost += badge.id === "badge-upi-funnel" ? 0 : badge.boostPercent;
        }
      });
      skillBoost = Math.min(12, skillBoost);
      const hasReferral = referralPaths.some(
        (r) => r.jobId === job.id && r.requested
      );
      const referralBoost = hasReferral ? 3 : 0;
      const total = Math.min(99, job.baseMatchScore + skillBoost + referralBoost);
      return {
        base: job.baseMatchScore,
        skillBoost,
        referralBoost,
        total,
      };
    },
    [earnedBadges, referralPaths]
  );

  const getEffectiveMatchScore = useCallback(
    (job: JobListing) => getJobMatchBreakdown(job).total,
    [getJobMatchBreakdown]
  );

  const runFreshTelemetryScan = useCallback(() => {
    setLastTelemetryScanAt("Just now · Live");
    setApplications((prev) =>
      prev.map((app) => ({
        ...app,
        recruiterLastActive:
          app.company === "Razorpay"
            ? "6 mins ago"
            : app.company === "HighRadius"
            ? "19 mins ago"
            : "Just scanned",
        callbackProbability: Math.min(97, app.callbackProbability + 2),
      }))
    );
  }, []);

  // Feed mutations
  const toggleLikeFeedPost = useCallback((postId: string) => {
    setFeedPosts((prev) =>
      prev.map((post) =>
        post.id === postId
          ? {
              ...post,
              likedByMe: !post.likedByMe,
              likes: post.likedByMe ? Math.max(0, post.likes - 1) : post.likes + 1,
            }
          : post
      )
    );
  }, []);

  const publishFeedPost = useCallback(
    (content: string, category = "Fintech Product") => {
      const trimmed = content.trim();
      if (!trimmed) return;
      const newPost: FeedPost = {
        id: `post-user-${Date.now()}`,
        authorName: profileData.name,
        authorInitials: profileData.initials,
        authorHeadline: profileData.headline,
        timestamp: "Just now · Hyderabad",
        category,
        content: trimmed,
        likes: 1,
        comments: 0,
        reposts: 0,
        likedByMe: true,
        isAiSlop: false,
        signalScore: 95,
        signalLabel: "Published via Thought-Leadership Agent",
        isUserPost: true,
      };
      setFeedPosts((prev) => [newPost, ...prev]);
      setProfileData((prev) => ({
        ...prev,
        profileViews: prev.profileViews + 18,
        positioningScore: Math.min(99, prev.positioningScore + 2),
      }));
    },
    [profileData.name, profileData.initials, profileData.headline]
  );

  // Jobs & Telemetry mutations
  const toggleSaveJob = useCallback((jobId: string) => {
    setJobs((prev) =>
      prev.map((j) => (j.id === jobId ? { ...j, saved: !j.saved } : j))
    );
  }, []);

  const applyToJob = useCallback(
    (jobId: string) => {
      const target = jobs.find((j) => j.id === jobId);
      if (!target || target.applied) return;

      const hasProof = earnedBadges.some((b) =>
        b.targetCompanies.includes(target.company)
      );
      const hasRef = referralPaths.some(
        (r) => r.jobId === jobId && r.requested
      );
      const prob = Math.min(
        95,
        62 + (hasProof ? 11 : 0) + (hasRef ? 12 : 0) + (target.ghostJobRiskScore < 25 ? 5 : -14)
      );

      setJobs((prev) =>
        prev.map((j) => (j.id === jobId ? { ...j, applied: true } : j))
      );

      const newApp: SubmittedApplication = {
        id: `sub-${jobId}-${Date.now()}`,
        jobId,
        company: target.company,
        roleTitle: target.title,
        appliedAt: "Just now",
        stage: hasRef ? "Shortlist Cluster" : "ATS Parsed",
        callbackProbability: prob,
        atsMatchScore: hasProof ? 96 : 92,
        recruiterLastActive: target.recruiterLastActive,
        recruiterSignal: hasRef
          ? `Warm referral attached · 30-day notice flagged for fast review`
          : `ATS parsed cleanly · 30-day notice matched (${target.noticePeriodTolerance})`,
        shortlistPercentile: prob >= 80 ? "Top 7%" : "Top 14%",
        verifiedProofAttached: hasProof,
        referralAttached: hasRef,
      };

      setApplications((prev) => [
        newApp,
        ...prev.filter((a) => a.jobId !== jobId),
      ]);
    },
    [jobs, earnedBadges, referralPaths]
  );

  // Skill-Proof -> Identity + Role Discovery + Telemetry stitch
  const earnSkillBadge = useCallback((badgeId: string) => {
    let targetBadge: SkillProofBadge | undefined;
    setSkillBadges((prev) =>
      prev.map((b) => {
        if (b.id !== badgeId) return b;
        targetBadge = b;
        if (b.earned) return b;
        return {
          ...b,
          earned: true,
          issuedAt: "Verified · Just now",
          verificationHash: `zk-pm-0x${Math.random().toString(16).slice(2, 6)}...${Math.random()
            .toString(16)
            .slice(2, 6)}`,
        };
      })
    );

    if (targetBadge && !targetBadge.earned) {
      const companiesBoosted = targetBadge.targetCompanies;
      const badgeDomain = targetBadge.domain;
      setProfileData((prev) => ({
        ...prev,
        positioningScore: Math.min(99, prev.positioningScore + 4),
        searchAppearances: prev.searchAppearances + 19,
      }));
      setApplications((prev) =>
        prev.map((app) =>
          companiesBoosted.includes(app.company)
            ? {
                ...app,
                verifiedProofAttached: true,
                callbackProbability: Math.min(96, app.callbackProbability + 12),
                stage: "Shortlist Cluster",
                shortlistPercentile: "Top 5%",
                recruiterSignal: `Verified ${badgeDomain} Skill-Proof attached (+12% callback odds)`,
              }
            : app
        )
      );
    }
  }, []);

  const awardSkillProofSimulation = useCallback(
    (payload: {
      id: string;
      title: string;
      domain: string;
      percentile: string;
      score: number;
      boostPercent: number;
      targetCompanies: string[];
    }) => {
      const hash = `zk-pm-0x${Math.random().toString(16).slice(2, 6)}...${Math.random()
        .toString(16)
        .slice(2, 6)}`;

      setSkillBadges((prev) => {
        const exists = prev.some((b) => b.id === payload.id);
        if (exists) {
          return prev.map((b) =>
            b.id === payload.id
              ? {
                  ...b,
                  title: payload.title,
                  percentile: payload.percentile,
                  score: payload.score,
                  boostPercent: payload.boostPercent,
                  targetCompanies: payload.targetCompanies,
                  issuedAt: "Verified · Just now",
                  verificationHash: hash,
                  earned: true,
                }
              : b
          );
        }
        return [
          {
            id: payload.id,
            title: payload.title,
            domain: payload.domain,
            percentile: payload.percentile,
            score: payload.score,
            issuedAt: "Verified · Just now",
            boostPercent: payload.boostPercent,
            targetCompanies: payload.targetCompanies,
            verificationHash: hash,
            earned: true,
          },
          ...prev,
        ];
      });

      setProfileData((prev) => ({
        ...prev,
        positioningScore: Math.min(99, prev.positioningScore + 5),
        searchAppearances: prev.searchAppearances + 24,
      }));

      setApplications((prev) =>
        prev.map((app) =>
          payload.targetCompanies.includes(app.company)
            ? {
                ...app,
                verifiedProofAttached: true,
                callbackProbability: Math.min(96, app.callbackProbability + 11),
                stage: "Shortlist Cluster",
                shortlistPercentile: "Top 5%",
                recruiterSignal: `${payload.percentile} (${payload.title}) attached · Shortlist upgraded`,
              }
            : app
        )
      );
    },
    []
  );

  // Network -> Warm Referral -> Messaging stitch
  const connectWithPeer = useCallback(
    (connectionId: string, customNote?: string) => {
      let connectedPerson: NetworkConnection | undefined;
      setNetworkConnections((prev) =>
        prev.map((c) => {
          if (c.id !== connectionId) return c;
          connectedPerson = c;
          if (c.connected) return c;
          return {
            ...c,
            connected: true,
            degree: "1st",
            tailoredNote: customNote?.trim() || c.tailoredNote,
          };
        })
      );

      if (connectedPerson && !connectedPerson.connected) {
        const pName = connectedPerson.name;
        const pRole = connectedPerson.role;
        setProfileData((prev) => ({
          ...prev,
          connectionsCount: prev.connectionsCount + 1,
        }));
        setReferralPaths((prev) =>
          prev.map((r) =>
            r.bridgeName === pName
              ? {
                  ...r,
                  degree: "1st",
                  warmthScore: Math.min(96, r.warmthScore + 9),
                  replyLikelihood: "89% reply < 14h (1st-degree)",
                  historicalResponseRate: "86% 1st-degree referral response rate",
                  hops: [
                    "You",
                    `${pName} (${pRole}, 1st-degree)`,
                    `Hiring Manager @ ${r.targetCompany}`,
                  ],
                }
              : r
          )
        );
      }
    },
    []
  );

  const requestReferral = useCallback(
    (referralId: string, customDraftNote?: string) => {
      const ref = referralPaths.find((r) => r.id === referralId);
      if (!ref || ref.requested) return;

      const finalNote = customDraftNote?.trim() || ref.draftNote;

      setReferralPaths((prev) =>
        prev.map((r) =>
          r.id === referralId
            ? {
                ...r,
                requested: true,
                requestedAt: "Just now",
                draftNote: finalNote,
              }
            : r
        )
      );

      const newThread: OutreachMessage = {
        id: `out-ref-${ref.id}`,
        recipientName: ref.bridgeName,
        recipientInitials: ref.bridgeInitials,
        recipientRole: ref.bridgeRole,
        company: ref.targetCompany,
        channel: "Warm Referral",
        status: "Draft Ready",
        replyRatePrediction: ref.replyLikelihood,
        unread: true,
        sourceAgent: "agent_referral",
        messages: [
          {
            id: `m-ref-${Date.now()}`,
            sender: "me",
            text: finalNote,
            timestamp: "Draft · Created by Warm-Referral Agent",
          },
        ],
      };

      setOutreachThreads((prev) => [
        newThread,
        ...prev.filter((t) => t.id !== newThread.id),
      ]);

      setApplications((prev) =>
        prev.map((app) =>
          app.jobId === ref.jobId
            ? {
                ...app,
                referralAttached: true,
                callbackProbability: Math.min(97, app.callbackProbability + 11),
                stage: "Shortlist Cluster",
                recruiterSignal: `Warm referral requested via ${ref.bridgeName} (+11% callback lift)`,
              }
            : app
        )
      );
    },
    [referralPaths]
  );

  // Peer Circles mutations
  const upvoteCircleThread = useCallback((threadId: string) => {
    setCircleThreads((prev) =>
      prev.map((t) =>
        t.id === threadId
          ? {
              ...t,
              upvotedByMe: !t.upvotedByMe,
              upvotes: t.upvotedByMe ? Math.max(0, t.upvotes - 1) : t.upvotes + 1,
            }
          : t
      )
    );
  }, []);

  const addCircleThread = useCallback(
    (payload: {
      title: string;
      body: string;
      companyTag: string;
      circleName: string;
      category?: CircleCategory;
      anonAuthorTitle?: string;
    }) => {
      if (!payload.title.trim() || !payload.body.trim()) return;
      const threadId = `ct-user-${Date.now()}`;
      const category: CircleCategory =
        payload.category ?? "Compensation & Offers";
      const thread: PeerCircleThread = {
        id: threadId,
        circleName: payload.circleName,
        category,
        anonAuthorTitle:
          payload.anonAuthorTitle ??
          "Verified Senior PM • B2B SaaS • Hyderabad",
        companyTag: payload.companyTag,
        timestamp: "Just now",
        title: payload.title.trim(),
        body: payload.body.trim(),
        upvotes: 1,
        upvotedByMe: true,
        repliesCount: 0,
        verifiedBadge: "ZK Verified · Active Employment",
        keyMetric: `ZK Signal · ${payload.companyTag}`,
        replies: [],
      };
      setCircleThreads((prev) => [thread, ...prev]);

      // Simulated verified peer reply after 1.5s
      const replyTimer = setTimeout(() => {
        const replyByCompany: Record<string, PeerCircleReply> = {
          Razorpay: {
            id: `rep-sim-${Date.now()}`,
            anonAuthorTitle: "Verified Lead PM • Series D Fintech • Bengaluru",
            verifiedBadge: "ZK Verified · Razorpay",
            body: "Good call raising this — for L6 PM offers in Bellandur right now, expect ₹40–44L fixed + ₹8–10L ESOPs. A 30-day notice period gives you solid leverage on joining bonus.",
            timestamp: "Just now",
          },
          Zeta: {
            id: `rep-sim-${Date.now()}`,
            anonAuthorTitle: "Verified Principal PM • Banking Tech • Bengaluru",
            verifiedBadge: "ZK Verified · Zeta",
            body: "From inside Zeta Bengaluru: fixed cash bands are slightly stronger than peers (₹43–47L for Lead PM), and teams move fast when you show B2B2C API/issuing depth.",
            timestamp: "Just now",
          },
          Atlassian: {
            id: `rep-sim-${Date.now()}`,
            anonAuthorTitle: "Verified Staff PM • Cloud SaaS • Bengaluru",
            verifiedBadge: "ZK Verified · Atlassian",
            body: "Sharing a quick data point: Atlassian L6 PM total comp clears ₹50–58 LPA with liquid RSUs, and remote-flex across India is still honored for most Cloud pods.",
            timestamp: "Just now",
          },
          HighRadius: {
            id: `rep-sim-${Date.now()}`,
            anonAuthorTitle: "Verified GPM • Autonomous Finance • Hyderabad",
            verifiedBadge: "ZK Verified · HighRadius",
            body: "Hyderabad HITEC City GPM loops are closing around ₹42–48 LPA cash-heavy. Keeping zero Bengaluru relocation cost effectively feels like ₹52L+ in-hand equivalent.",
            timestamp: "Just now",
          },
        };

        const simulatedReply: PeerCircleReply = replyByCompany[
          payload.companyTag
        ] ?? {
          id: `rep-sim-${Date.now()}`,
          anonAuthorTitle: "Verified Senior PM • India SaaS • Bengaluru",
          verifiedBadge: "ZK Verified · Peer",
          body: `Appreciate the transparent question on ${payload.companyTag}. Recent Q4 verified offers for 5–6 yr B2B SaaS/Fintech PMs with 30-day notice are landing in the ₹44–50 LPA band.`,
          timestamp: "Just now",
        };

        setCircleThreads((prev) =>
          prev.map((t) =>
            t.id === threadId
              ? {
                  ...t,
                  repliesCount: (t.replies?.length ?? 0) + 1,
                  replies: [...(t.replies ?? []), simulatedReply],
                }
              : t
          )
        );
      }, 1500);

      timersRef.current.push(replyTimer);
    },
    []
  );

  // Messaging mutations
  const sendOutreachMessage = useCallback((threadId: string, text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    setOutreachThreads((prev) =>
      prev.map((t) => {
        if (t.id !== threadId) return t;
        const isFirstDraft =
          t.status === "Draft Ready" &&
          t.messages.length === 1 &&
          t.messages[0].text.trim() === trimmed;
        return {
          ...t,
          status: "Sent",
          unread: false,
          messages: isFirstDraft
            ? [{ ...t.messages[0], timestamp: "Sent · Just now (IST)" }]
            : [
                ...t.messages,
                {
                  id: `m-sent-${Date.now()}`,
                  sender: "me",
                  text: trimmed,
                  timestamp: "Sent · Just now (IST)",
                },
              ],
        };
      })
    );
  }, []);

  const sendPremiumInMail = useCallback(
    (payload: {
      recipientName: string;
      recipientInitials: string;
      recipientRole: string;
      company: string;
      goal: string;
      text: string;
      replyRatePrediction: string;
    }) => {
      const id = `out-inmail-${Date.now()}`;
      const newThread: OutreachMessage = {
        id,
        recipientName: payload.recipientName,
        recipientInitials: payload.recipientInitials,
        recipientRole: payload.recipientRole,
        company: payload.company,
        channel:
          payload.goal === "Hiring Manager Pitch"
            ? "Hiring Manager Direct"
            : "Executive InMail",
        status: "Sent",
        replyRatePrediction: payload.replyRatePrediction,
        unread: false,
        sourceAgent: "agent_outreach",
        messages: [
          {
            id: `m-inmail-${Date.now()}`,
            sender: "me",
            text: payload.text.trim(),
            timestamp: "Sent via Direct Outreach Agent · Just now (IST)",
          },
        ],
      };
      setOutreachThreads((prev) => [newThread, ...prev]);
      return id;
    },
    []
  );

  const toggleStorefrontPackage = useCallback((packageId: string) => {
    setStorefrontPackages((prev) =>
      prev.map((pkg) =>
        pkg.id === packageId ? { ...pkg, active: !pkg.active } : pkg
      )
    );
  }, []);

  const simulateStorefrontBooking = useCallback(
    (packageId: string) => {
      const pkg = storefrontPackages.find((p) => p.id === packageId);
      if (!pkg) return;

      setStorefrontPackages((prev) =>
        prev.map((p) =>
          p.id === packageId
            ? { ...p, active: true, bookingsCount: p.bookingsCount + 1 }
            : p
        )
      );
      setHasBookableSessionBadge(true);

      const bookingThread: OutreachMessage = {
        id: `out-escrow-${Date.now()}`,
        recipientName: "Raghavendra Nair (Test Mentee)",
        recipientInitials: "RN",
        recipientRole: "Senior Product Analyst · Bengaluru",
        company: "Escrow Paid Booking",
        channel: "Expert Booking",
        status: "Replied",
        replyRatePrediction: `${pkg.priceDisplay} Held in Escrow`,
        unread: true,
        sourceAgent: "agent_commercial",
        messages: [
          {
            id: `m-escrow-${Date.now()}`,
            sender: "them",
            text: `Booked "${pkg.title}" (${pkg.priceDisplay} · ${pkg.durationMins} mins). Funds locked in LinkedIn Escrow — net payout ₹${Math.round(
              pkg.priceInr * 0.9
            ).toLocaleString("en-IN")} releases automatically after session completion.`,
            timestamp: "Escrow Confirmed · Just now (IST)",
          },
        ],
      };
      setOutreachThreads((prev) => [bookingThread, ...prev]);
    },
    [storefrontPackages]
  );

  const launchPostBoostCampaign = useCallback(
    (payload: {
      postId: string;
      icpTarget: string;
      budgetInr: number;
      projectedLeads: number;
      projectedBookedCalls: number;
    }) => {
      const post = feedPosts.find((p) => p.id === payload.postId);
      const snippet = post
        ? post.content.slice(0, 72) + (post.content.length > 72 ? "..." : "")
        : "Operator Thought-Leadership Post";

      const campaign: BoostedPostCampaign = {
        id: `boost-${Date.now()}`,
        postId: payload.postId,
        postSnippet: snippet,
        icpTarget: payload.icpTarget,
        budgetInr: payload.budgetInr,
        budgetDisplay: `₹${payload.budgetInr.toLocaleString("en-IN")}`,
        projectedLeads: payload.projectedLeads,
        projectedBookedCalls: payload.projectedBookedCalls,
        status: "Active",
        launchedAt: "Just now · Outcome-Priced",
      };
      setBoostedCampaigns((prev) => [campaign, ...prev]);
      setProfileData((prev) => ({
        ...prev,
        profileViews: prev.profileViews + payload.projectedLeads * 3,
      }));
    },
    [feedPosts]
  );

  // Commercial Booking -> Messaging stitch
  const bookConsultation = useCallback(
    (serviceId: string) => {
      const svc = consultationServices.find((c) => c.id === serviceId);
      if (!svc || svc.booked) return;

      setConsultationServices((prev) =>
        prev.map((c) => (c.id === serviceId ? { ...c, booked: true } : c))
      );

      const bookingThread: OutreachMessage = {
        id: `out-book-${svc.id}`,
        recipientName: svc.expertName,
        recipientInitials: svc.expertInitials,
        recipientRole: svc.expertTitle,
        company: svc.company,
        channel: "Expert Booking",
        status: "Sent",
        replyRatePrediction: "Confirmed · IST Slot",
        unread: true,
        sourceAgent: "agent_commercial",
        messages: [
          {
            id: `m-book-${Date.now()}`,
            sender: "me",
            text: `Booked "${svc.title}" (${svc.priceDisplay} · ${svc.nextSlot}). Sharing my ₹44–48 LPA Bengaluru/Hyderabad L6 PM goals ahead of our session.`,
            timestamp: "Booked · Just now (IST)",
          },
        ],
      };
      setOutreachThreads((prev) => [
        bookingThread,
        ...prev.filter((t) => t.id !== bookingThread.id),
      ]);
    },
    [consultationServices]
  );

  // Profile Identity update
  const updateProfileHeadline = useCallback((headline: string) => {
    const trimmed = headline.trim();
    if (!trimmed) return;
    setProfileData((prev) => ({
      ...prev,
      headline: trimmed,
      positioningScore: Math.min(99, prev.positioningScore + 6),
      searchAppearances: prev.searchAppearances + 24,
    }));
  }, []);

  const updateProfileLogistics = useCallback(
    (payload: {
      headline?: string;
      about?: string;
      noticePeriodDays?: number;
      expectedCtcRange?: string;
      openTo?: string[];
      openToWorkVisibility?: UserProfileData["openToWorkVisibility"];
      boostScore?: number;
    }) => {
      setProfileData((prev) => ({
        ...prev,
        headline: payload.headline ?? prev.headline,
        about: payload.about ?? prev.about,
        noticePeriodDays: payload.noticePeriodDays ?? prev.noticePeriodDays,
        expectedCtcRange: payload.expectedCtcRange ?? prev.expectedCtcRange,
        openTo: payload.openTo ?? prev.openTo,
        openToWorkVisibility:
          payload.openToWorkVisibility ?? prev.openToWorkVisibility,
        positioningScore: Math.min(
          99,
          prev.positioningScore + (payload.boostScore ?? 0)
        ),
        searchAppearances:
          prev.searchAppearances + (payload.boostScore ? 21 : 0),
      }));
    },
    []
  );

  const applyImpactMetricsUpgrade = useCallback(() => {
    setProfileData((prev) => ({
      ...prev,
      positioningScore: Math.min(99, prev.positioningScore + 5),
      searchAppearances: prev.searchAppearances + 18,
      experience: prev.experience.map((exp, idx) =>
        idx === 0
          ? {
              ...exp,
              metricsUpgraded: true,
              bullets: [
                "Scaled UPI Intent & B2B checkout across 1,400+ merchants, lifting payment success rate by +3.8% (₹142 Cr incremental annual GMV).",
                "Launched automated mandate-retry & ERP reconciliation engine, slashing enterprise DSO by 11 days and cutting support tickets 41%.",
                "Shipped usage-tiered AI collections pricing with enterprise sales, driving Net Dollar Retention from 109% to 124% in 3 quarters.",
              ],
            }
          : {
              ...exp,
              metricsUpgraded: true,
              bullets: [
                "Cut SMB merchant KYC & GST onboarding time from 4.5 days to 14 minutes, increasing Day-7 activation by +34%.",
                "Built automated bank-BIN outage fallback routing that protected ₹28 Cr monthly throughput during peak UPI spikes.",
              ],
            }
      ),
    }));
  }, []);

  // Deterministic Intent Detection & 3-Step Animated Agent Command Runner
  const resolveAgentId = useCallback(
    (requested: AgentId | "auto", prompt: string): AgentId => {
      if (requested !== "auto") return requested;
      const q = prompt.toLowerCase();
      if (
        q.includes("telemetry") ||
        q.includes("callback") ||
        q.includes("ats") ||
        q.includes("shortlist") ||
        q.includes("ghost job") ||
        q.includes("atlassian role is a ghost")
      ) {
        if (q.includes("atlassian")) setSelectedJobId("job-atlassian");
        if (q.includes("swiggy")) setSelectedJobId("job-swiggy");
        return "agent_telemetry";
      }
      if (q.includes("skill") || q.includes("proof") || q.includes("badge") || q.includes("assessment")) {
        return "agent_skill_proof";
      }
      if (q.includes("apply") || q.includes("application") || q.includes("tailor") || q.includes("packet")) {
        return "agent_application";
      }
      if (q.includes("ghost") || q.includes("job") || q.includes("role") || q.includes("lpa") || q.includes("notice")) {
        return "agent_role_discovery";
      }
      if (q.includes("referral") || q.includes("warm") || q.includes("bridge") || q.includes("intro")) {
        return "agent_referral";
      }
      if (q.includes("connect") || q.includes("network") || q.includes("graph")) {
        return "agent_graph";
      }
      if (q.includes("circle") || q.includes("anonymous") || q.includes("appraisal") || q.includes("freeze") || q.includes("decode") || q.includes("in-hand") || q.includes("45 lpa")) {
        return "agent_peer_circle";
      }
      if (
        q.includes("outreach") ||
        q.includes("message") ||
        q.includes("follow-up") ||
        q.includes("inmail") ||
        q.includes("hiring manager") ||
        q.includes("cold recruiter")
      ) {
        return "agent_outreach";
      }
      if (
        q.includes("boost") ||
        q.includes("ad ") ||
        q.includes("escrow") ||
        q.includes("storefront") ||
        q.includes("consult") ||
        q.includes("book") ||
        q.includes("1,499") ||
        q.includes("2,499") ||
        q.includes("2,999") ||
        q.includes("mock") ||
        q.includes("gtm")
      ) {
        return "agent_commercial";
      }
      if (
        q.includes("intel") ||
        q.includes("attrition") ||
        q.includes("percentile") ||
        q.includes("interview round") ||
        q.includes("headcount") ||
        q.includes("salary") ||
        q.includes("razorpay salary") ||
        q.includes("zeta salary") ||
        q.includes("atlassian salary")
      ) {
        if (q.includes("razorpay")) setSelectedCompanyId("comp-razorpay");
        else if (q.includes("zeta")) setSelectedCompanyId("comp-zeta");
        else if (q.includes("atlassian")) setSelectedCompanyId("comp-atlassian");
        else if (q.includes("highradius")) setSelectedCompanyId("comp-highradius");
        return "agent_employer_intel";
      }
      if (q.includes("headline") || q.includes("profile") || q.includes("positioning") || q.includes("staff pm") || q.includes("experience metrics")) {
        return "agent_identity";
      }
      if (q.includes("draft") || q.includes("publish") || q.includes("post") || q.includes("teardown") || q.includes("contrarian")) {
        return "agent_publishing";
      }
      if (q.includes("slop") || q.includes("curat") || q.includes("feed") || q.includes("signal") || q.includes("digest")) {
        return "agent_curation";
      }
      return ROUTE_AGENTS[activeRoute][0] ?? "agent_curation";
    },
    [activeRoute]
  );

  const buildDeterministicAnswer = useCallback(
    (agentId: AgentId, prompt: string): { content: string; actionSummary: string } => {
      const q = prompt.toLowerCase();
      switch (agentId) {
        case "agent_curation": {
          const slopCount = feedPosts.filter((p) => p.isAiSlop).length;
          if (q.includes("digest") || q.includes("hiring")) {
            setCurationViewModeState("digest");
            return {
              content: `Switched Industry Signal Curation Agent to **Market Intel Digest**:\n• **Fintech Payments**: UPI Intent conversion & Credit-on-UPI driving Bengaluru L6 PM demand (Razorpay, Zeta).\n• **B2B SaaS Pricing**: Hyderabad & Bengaluru enterprise teams migrating from seat-only to hybrid AI usage metering.\n• **30-Day Notice Premium**: Lateral PM jumps closing at 30–38% hikes vs. 6–8% internal appraisals.`,
              actionSummary: "Market Intel Digest Active",
            };
          }
          setCurationViewModeState("high-signal");
          return {
            content: `Activated **High-Signal Mode** — filtered out **${slopCount} AI Slop / Engagement Bait posts** from your feed. Remaining **${feedPosts.length - slopCount} verified operator posts** average **93.8/100 signal score** across Razorpay, Postman, HighRadius & Zeta product leaders.`,
            actionSummary: `High-Signal Mode · ${slopCount} Slop Hidden`,
          };
        }
        case "agent_publishing": {
          const isContrarian = q.includes("contrarian");
          const isRetention = q.includes("retention") || q.includes("saas");
          const topic = isRetention
            ? "B2B SaaS Retention Teardown"
            : isContrarian
            ? "India PM Hiring Reality"
            : "UPI Checkout Conversion";
          const tone: PublishingTone = isContrarian
            ? "Contrarian"
            : isRetention
            ? "Analytical"
            : "Storytelling";
          setPublishingPresetTrigger({ topic, tone, nonce: Date.now() });
          return {
            content: `Loaded **${topic}** (${tone} tone) inside the **Thought-Leadership Publishing Agent** composer with 2 draft variations ready to compare.\n• **Variation A**: Predicted **4.6% Save Rate**, **98/100 Anti-Slop Originality**.\n• **Variation B**: Predicted **3.9% DM Send Rate**, calibrated for Bengaluru & Hyderabad VP Product readers.`,
            actionSummary: `${tone} Drafts Staged on Feed`,
          };
        }
        case "agent_role_discovery": {
          const lowRisk = jobs.filter((j) => j.ghostJobRiskLabel === "Low");
          const highRisk = jobs.find((j) => j.ghostJobRiskLabel === "High");
          return {
            content: `Evaluated **${jobs.length} Bengaluru & Hyderabad PM roles** against your **₹44–48 LPA target & 30-day notice**:\n• **Top Active Matches (${lowRisk.length})**: Razorpay (₹44–52L, 19% shortlist), Zeta (₹46–54L, 16% shortlist), HighRadius Hyd (₹42–48L, 22% shortlist), Postman (₹48–58L).\n• **Ghost-Job Warning**: ${highRisk ? `${highRisk.company} (${highRisk.ghostJobRiskScore}/100 High Risk · recruiter inactive ${highRisk.recruiterLastActive})` : "None"}.`,
            actionSummary: `${lowRisk.length} Active · 1 Ghost-Job Flagged`,
          };
        }
        case "agent_application": {
          const nextJob = jobs.find((j) => !j.applied) ?? jobs[0];
          return {
            content: `Staged a tailored L6 PM application packet for **${nextJob.company} (${nextJob.title})** highlighting your **30-day notice period**, **₹34L→${nextJob.ctcRangeLpa}** band alignment, and **95/100 ATS keyword match**. Submitting streams live into Callback Telemetry.`,
            actionSummary: `${nextJob.company} Packet Ready (95/100 ATS)`,
          };
        }
        case "agent_telemetry": {
          if (q.includes("atlassian")) {
            const atl = jobs.find((j) => j.id === "job-atlassian");
            setSelectedJobId("job-atlassian");
            return {
              content: `Ghost-Job Signal Audit for **Atlassian — ${atl?.title}**:\n• **Ghost-Job Probability**: **${atl?.ghostJobRiskScore}% (Low Risk — Active Hiring)**\n• **Recruiter Last Active**: **${atl?.recruiterLastActive}** · **Shortlist Rate**: **${atl?.shortlistRatePercent}% of ${atl?.applicantsCount} applicants**\n• **Verdict**: Genuine active Bengaluru requisition (unlike Swiggy Instamart at 64% High Ghost Risk).`,
              actionSummary: "Atlassian: 19% Low Ghost Risk",
            };
          }
          const avgOdds = Math.round(
            applications.reduce((sum, a) => sum + a.callbackProbability, 0) /
              Math.max(1, applications.length)
          );
          const lead = applications[0];
          return {
            content: `Live Telemetry across **${applications.length} submitted applications** (**${avgOdds}% avg callback odds**):\n• **${lead.company}**: ${lead.callbackProbability}% odds (${lead.shortlistPercentile}, recruiter active ${lead.recruiterLastActive}).\n• **Highest Lift**: Attach a Verified Skill-Proof or warm referral (+11% to +16% callback odds).`,
            actionSummary: `${applications.length} Tracked · ${avgOdds}% Avg Odds`,
          };
        }
        case "agent_skill_proof": {
          const openBadge = skillBadges.find((b) => !b.earned);
          return {
            content: openBadge
              ? `Recommended next 5-min proof: **${openBadge.title}** (${openBadge.percentile} benchmark). Passing boosts match scores by **+${openBadge.boostPercent}%** for **${openBadge.targetCompanies.join(", ")}** and upgrades your Profile & Telemetry shortlist cluster.`
              : `All 3 Verified PM Skill-Proof badges earned! Your verified credentials are actively lifting match scores across all 6 jobs.`,
            actionSummary: `${earnedBadges.length}/${skillBadges.length} Badges Verified`,
          };
        }
        case "agent_graph": {
          const pending = networkConnections.filter((c) => !c.connected);
          return {
            content: `Found **${pending.length} high-affinity 2nd-degree PM leaders** linked to your unapplied roles (led by **${pending[0]?.name ?? "Siddharth Menon"}** at **${pending[0]?.company ?? "Zeta"}**). Connecting immediately upgrades their bridge warmth in Warm-Referral Pathfinding.`,
            actionSummary: `${networkConnections.length} Target Bridges Mapped`,
          };
        }
        case "agent_referral": {
          const matchedRef = q.includes("razorpay")
            ? referralPaths.find((r) => r.jobId === "job-razorpay")
            : q.includes("zeta")
            ? referralPaths.find((r) => r.jobId === "job-zeta")
            : q.includes("highradius")
            ? referralPaths.find((r) => r.jobId === "job-highradius")
            : q.includes("atlassian")
            ? referralPaths.find((r) => r.jobId === "job-atlassian")
            : referralPaths.find((r) => !r.requested) ?? referralPaths[0];
          const topRef = matchedRef ?? referralPaths[0];
          setSelectedJobId(topRef.jobId);
          return {
            content: `Strongest warm referral route for **${topRef.targetCompany}**:\n• **Path**: ${topRef.hops.join(" → ")}\n• **Warmth Score**: **${topRef.warmthScore}/100** (${topRef.historicalResponseRate} · ${topRef.replyLikelihood})\n• **Next Step**: Hand off to Warm Referrals on /network (${topRef.targetCompany} pre-selected) to send the referral ask & seed /messaging.`,
            actionSummary: `${topRef.targetCompany} · ${topRef.warmthScore}/100 Warmth`,
          };
        }
        case "agent_peer_circle": {
          if (q.includes("decode") || q.includes("45 lpa") || q.includes("in-hand") || q.includes("offer")) {
            const matchNum = q.match(/(\d{2})/);
            const lpa = matchNum ? Math.min(95, Math.max(15, parseInt(matchNum[1], 10))) : 45;
            setDecoderCtcLpa(lpa);
            setCircleViewMode("decoder");
            const fixed = lpa * 0.78;
            const monthlyInHand = Math.round(((fixed * 100000 - 43200 - Math.max(0, (fixed - 12) * 100000 * 0.28)) / 12) / 1000);
            return {
              content: `Opened **Offer & In-Hand Decoder** for **₹${lpa} LPA** (78% Fixed ₹${fixed.toFixed(1)}L · 10% Variable · 12% ESOPs):\n• **Est. Monthly In-Hand**: **~₹${(monthlyInHand / 100).toFixed(2)}L / mo** (India New Tax Regime + ₹75K Std Deduction + EPF).\n• **Peer Benchmark**: Strong fit for Bengaluru/Hyderabad L6 PM offers (Razorpay/Zeta/HighRadius).`,
              actionSummary: `₹${lpa} LPA Decoded (~₹${(monthlyInHand / 100).toFixed(2)}L/mo)`,
            };
          }
          if (q.includes("ask") || q.includes("anonymous")) {
            setCircleViewMode("ask");
            return {
              content: `Switched to **Ask Anonymously** with your green ZK employment mask active (**Verified Senior PM • B2B SaaS • Hyderabad**). Real name is completely hidden and verified peers reply within seconds.`,
              actionSummary: "Anonymous Composer Ready",
            };
          }
          setCircleViewMode("threads");
          return {
            content: `Synthesized **${circleThreads.length} ZK-verified Peer Circle threads**:\n• **Razorpay vs. Zeta L6 PM**: Razorpay averages ₹44–52 LPA with annual ESOP buybacks; Zeta leads on cash base (₹46–54 LPA).\n• **Hyderabad Appraisal Radar**: MNC increments capped at 6–8%, while lateral 30-day notice B2B SaaS jumps close at **30–38% hikes (₹42–48 LPA)**.`,
            actionSummary: `${circleThreads.length} ZK Threads · ₹46.5L Median L6`,
          };
        }
        case "agent_outreach": {
          const drafts = outreachThreads.filter((o) => o.status === "Draft Ready").length;
          return {
            content: `Active executive inbox holds **${outreachThreads.length} threads** (${drafts} Draft Ready). Optimal send window is **10:00 AM IST** with **81% predicted reply rate** when leading with your 30-day notice & UPI conversion proof.`,
            actionSummary: `${drafts} Drafts Ready · 81% Reply Est.`,
          };
        }
        case "agent_employer_intel": {
          const targetComp = q.includes("zeta")
            ? companyIntel.find((c) => c.id === "comp-zeta")
            : q.includes("atlassian")
            ? companyIntel.find((c) => c.id === "comp-atlassian")
            : q.includes("highradius")
            ? companyIntel.find((c) => c.id === "comp-highradius")
            : companyIntel.find((c) => c.id === selectedCompanyId) ?? companyIntel[0];
          const comp = targetComp ?? companyIntel[0];
          setSelectedCompanyId(comp.id);
          const l6 = comp.levelCtcBands.find((b) => b.level === "L6");
          return {
            content: `Executive Intelligence Dossier — **${comp.name}** (${comp.hq}):\n• **Product Velocity**: **${comp.headcountVelocity}** · **Attrition**: **${comp.attritionRate}**\n• **Verified L6 PM Band**: **${l6?.total ?? comp.salaryPercentiles.p75}** (${l6?.fixed} fixed + ${l6?.variable} var + ${l6?.esop} · ${l6?.vsMarket})\n• **ESOP / Liquidity**: ${comp.esopLiquidityNote}`,
            actionSummary: `${comp.name} · P75 ${comp.salaryPercentiles.p75}`,
          };
        }
        case "agent_commercial": {
          const netPayout = Math.round(storefrontGmvInr * 0.9);
          return {
            content: `Commercial Monetization & Ad Booster Status:\n• **1:1 Expert Storefront GMV**: **₹${storefrontGmvInr.toLocaleString("en-IN")}** (Net payout after 10% platform fee: **₹${netPayout.toLocaleString("en-IN")}** across ${storefrontPackages.filter((p) => p.active).length} active INR slots).\n• **Outcome-Priced Post Booster**: Select any post from your Feed (${feedPosts.length} available) and launch an INR campaign (₹2,500 / ₹7,500 / ₹15,000) targeting Bengaluru & Hyderabad VP Product & Founders.`,
            actionSummary: `₹${storefrontGmvInr.toLocaleString("en-IN")} Storefront GMV`,
          };
        }
        case "agent_identity": {
          if (q.includes("optimize") || q.includes("staff pm") || q.includes("headline")) {
            const optimized =
              "Staff / Senior Product Manager (L6) · UPI Checkout Conversion (+3.8%), B2B SaaS Monetization (124% NRR) | 30-Day Notice | Hyd / Blr";
            updateProfileLogistics({ headline: optimized, boostScore: 6 });
            return {
              content: `Applied **Recruiter SEO Rewrite** directly to your live profile (synced to Home sidebar & /profile):\n• **New Headline**: "${optimized}"\n• **Projected Lift**: **+44% Staff/L6 PM recruiter searches** across Razorpay, Zeta, Postman & Atlassian.`,
              actionSummary: "Live Headline Optimized (+6 Score)",
            };
          }
          if (q.includes("metric") || q.includes("experience")) {
            applyImpactMetricsUpgrade();
            return {
              content: `Upgraded your **PayGrid Cloud** & **FinPulse** experience bullets with quantified INR GMV (+₹142 Cr), NRR (109%→124%), and DSO (-11 days) proof points.`,
              actionSummary: "Impact Metrics Applied (+5 Score)",
            };
          }
          return {
            content: `Profile Positioning Audit for **${profileData.name}** (Score **${profileData.positioningScore}/100**, **${profileData.searchAppearances} weekly recruiter hits**, **${earnedBadges.length} Verified Skill-Proof badge(s)**): Your **${profileData.noticePeriodDays}-day notice** puts you in the top 18% of fast-join L6 PMs.`,
            actionSummary: `Score ${profileData.positioningScore}/100`,
          };
        }
      }
    },
    [
      feedPosts,
      jobs,
      applications,
      skillBadges,
      earnedBadges.length,
      networkConnections,
      referralPaths,
      circleThreads.length,
      outreachThreads,
      companyIntel,
      selectedCompanyId,
      storefrontGmvInr,
      storefrontPackages,
      consultationServices,
      bookedConsultations.length,
      profileData.name,
      profileData.positioningScore,
      profileData.searchAppearances,
      profileData.noticePeriodDays,
      updateProfileLogistics,
      applyImpactMetricsUpgrade,
    ]
  );

  const runAgentCommand = useCallback(
    (requestedAgentId: AgentId | "auto", promptOrAction: string) => {
      const trimmed = promptOrAction.trim();
      if (!trimmed) return;

      const targetId = resolveAgentId(requestedAgentId, trimmed);
      const agent = AGENT_DEFINITIONS[targetId];
      const isLocked = agent.tier === "premium" && mode === "free";

      const userMsg: ChatDrawerMessage = {
        id: `chat-u-${Date.now()}`,
        role: "user",
        content: trimmed,
        timestamp: "Just now",
      };

      setChatDrawerOpen(true);

      // Premium gate in Free Mode: immediately render gold upgrade preview card
      if (isLocked) {
        const lockedMsg: ChatDrawerMessage = {
          id: `chat-a-${Date.now() + 1}`,
          role: "assistant",
          agentId: targetId,
          lockedPremium: true,
          timestamp: "Just now",
          content: `**${agent.name}** is a LinkedIn Premium Executive Gold agent. Switch to Premium Mode in 1 click to unlock live telemetry, deep employer dossiers, and autonomous execution for "${trimmed}".`,
          executionSteps: [
            {
              id: "gate-1",
              label: `Routed to ${agent.shortName} (${agent.id})`,
              tool: "TierRouter",
              detail: "Detected Premium-only executive capability.",
              durationMs: 120,
              status: "done",
            },
          ],
          handoffs: agent.handoffs,
        };
        setChatHistory((prev) => [...prev, userMsg, lockedMsg]);
        highlightAgent(targetId);
        return;
      }

      // Unlocked agent: stream realistic 3-step deterministic trace
      const assistantId = `chat-a-${Date.now() + 1}`;
      const initialSteps: AgentExecutionStep[] = agent.defaultSteps.map((s, idx) => ({
        ...s,
        status: idx === 0 ? "running" : "pending",
      }));

      const streamingMsg: ChatDrawerMessage = {
        id: assistantId,
        role: "assistant",
        agentId: targetId,
        timestamp: "Running...",
        content: `Executing **${agent.name}**...`,
        executionSteps: initialSteps,
      };

      setIsCommandRunning(true);
      setChatHistory((prev) => [...prev, userMsg, streamingMsg]);
      highlightAgent(targetId);

      // Step 1 -> Step 2 -> Step 3 -> Ready
      const t1 = setTimeout(() => {
        setChatHistory((prev) =>
          prev.map((m) =>
            m.id === assistantId
              ? {
                  ...m,
                  executionSteps: agent.defaultSteps.map((s, idx) => ({
                    ...s,
                    status: idx === 0 ? "done" : idx === 1 ? "running" : "pending",
                  })),
                }
              : m
          )
        );
      }, 320);

      const t2 = setTimeout(() => {
        setChatHistory((prev) =>
          prev.map((m) =>
            m.id === assistantId
              ? {
                  ...m,
                  executionSteps: agent.defaultSteps.map((s, idx) => ({
                    ...s,
                    status: idx < 2 ? "done" : "running",
                  })),
                }
              : m
          )
        );
      }, 660);

      const t3 = setTimeout(() => {
        const result = buildDeterministicAnswer(targetId, trimmed);
        setChatHistory((prev) =>
          prev.map((m) =>
            m.id === assistantId
              ? {
                  ...m,
                  timestamp: "Just now",
                  content: result.content,
                  actionSummary: result.actionSummary,
                  scenarios: agent.scenarios,
                  handoffs: agent.handoffs,
                  executionSteps: agent.defaultSteps.map((s) => ({
                    ...s,
                    status: "done",
                  })),
                }
              : m
          )
        );
        setIsCommandRunning(false);
      }, 1020);

      timersRef.current.push(t1, t2, t3);
    },
    [mode, resolveAgentId, highlightAgent, buildDeterministicAnswer]
  );

  const clearChatHistory = useCallback(() => {
    setChatHistory([]);
  }, []);

  const value = useMemo<AppStateContextValue>(
    () => ({
      mode,
      setMode,
      toggleMode,
      activeRoute,
      profileData,
      jobs,
      selectedJobId,
      setSelectedJobId,
      applications,
      lastTelemetryScanAt,
      runFreshTelemetryScan,
      feedPosts,
      hideAiSlop,
      toggleHideAiSlop,
      curationViewMode,
      setCurationViewMode,
      circleViewMode,
      setCircleViewMode,
      decoderCtcLpa,
      setDecoderCtcLpa,
      publishingPresetTrigger,
      triggerPublishingDraft,
      skillBadges,
      earnedBadges,
      networkConnections,
      referralPaths,
      referralRequests,
      circleThreads,
      companyIntel,
      selectedCompanyId,
      setSelectedCompanyId,
      consultationServices,
      bookedConsultations,
      storefrontPackages,
      storefrontGmvInr,
      hasBookableSessionBadge,
      boostedCampaigns,
      outreachThreads,
      searchQuery,
      setSearchQuery,
      highlightedAgentId,
      highlightAgent,
      chatDrawerOpen,
      setChatDrawerOpen,
      chatHistory,
      clearChatHistory,
      isCommandRunning,
      runAgentCommand,
      getEffectiveMatchScore,
      getJobMatchBreakdown,
      toggleLikeFeedPost,
      publishFeedPost,
      toggleSaveJob,
      applyToJob,
      earnSkillBadge,
      awardSkillProofSimulation,
      connectWithPeer,
      requestReferral,
      upvoteCircleThread,
      addCircleThread,
      sendOutreachMessage,
      sendPremiumInMail,
      bookConsultation,
      toggleStorefrontPackage,
      simulateStorefrontBooking,
      launchPostBoostCampaign,
      updateProfileHeadline,
      updateProfileLogistics,
      applyImpactMetricsUpgrade,
    }),
    [
      mode,
      setMode,
      toggleMode,
      activeRoute,
      profileData,
      jobs,
      selectedJobId,
      setSelectedJobId,
      applications,
      lastTelemetryScanAt,
      runFreshTelemetryScan,
      feedPosts,
      hideAiSlop,
      toggleHideAiSlop,
      curationViewMode,
      setCurationViewMode,
      circleViewMode,
      setCircleViewMode,
      decoderCtcLpa,
      setDecoderCtcLpa,
      publishingPresetTrigger,
      triggerPublishingDraft,
      skillBadges,
      earnedBadges,
      networkConnections,
      referralPaths,
      referralRequests,
      circleThreads,
      companyIntel,
      selectedCompanyId,
      setSelectedCompanyId,
      consultationServices,
      bookedConsultations,
      storefrontPackages,
      storefrontGmvInr,
      hasBookableSessionBadge,
      boostedCampaigns,
      outreachThreads,
      searchQuery,
      highlightedAgentId,
      highlightAgent,
      chatDrawerOpen,
      chatHistory,
      clearChatHistory,
      isCommandRunning,
      runAgentCommand,
      getEffectiveMatchScore,
      getJobMatchBreakdown,
      toggleLikeFeedPost,
      publishFeedPost,
      toggleSaveJob,
      applyToJob,
      earnSkillBadge,
      awardSkillProofSimulation,
      connectWithPeer,
      requestReferral,
      upvoteCircleThread,
      addCircleThread,
      sendOutreachMessage,
      sendPremiumInMail,
      bookConsultation,
      toggleStorefrontPackage,
      simulateStorefrontBooking,
      launchPostBoostCampaign,
      updateProfileHeadline,
      updateProfileLogistics,
      applyImpactMetricsUpgrade,
    ]
  );

  return (
    <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>
  );
}

export function useAppState() {
  const ctx = useContext(AppStateContext);
  if (!ctx) {
    throw new Error("useAppState must be used within AppStateProvider");
  }
  return ctx;
}
