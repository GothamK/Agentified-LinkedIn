# Project Contract: LinkedIn Agent-First Web Platform (India Tech/SaaS Edition)

## Canonical 13 Agent IDs & Strict Tier Ownership
FREE (8):
1. `agent_curation` — Industry Signal Curation Agent (Route: `/`)
2. `agent_publishing` — Thought-Leadership Publishing Agent (Route: `/`)
3. `agent_role_discovery` — Role Discovery Agent (Route: `/jobs`)
4. `agent_application` — Application Submission Agent (Route: `/jobs`)
5. `agent_graph` — Graph Expansion Agent (Route: `/network`)
6. `agent_referral` — Warm-Referral Pathfinding Agent (Route: `/network`) [NEW B3]
7. `agent_peer_circle` — Verified-Anonymous Peer Circle Agent (Route: `/circles`) [NEW B1]
8. `agent_identity` — Identity Positioning Agent (Route: `/profile`)

PREMIUM-ONLY (5):
9. `agent_telemetry` — Application Signal & Callback Telemetry Agent (Route: `/jobs`) [NEW A1]
10. `agent_skill_proof` — Verified Skill-Proof Assessment Agent (Route: `/jobs`) [NEW A2]
11. `agent_outreach` — Direct Outreach Agent (Route: `/messaging`)
12. `agent_employer_intel` — Employer Intelligence Agent (Route: `/companies`)
13. `agent_commercial` — Commercial Promotion & Booking Agent (Route: `/companies`)

## Visual Density & Scale Standards (Phase 5+)
- Card Geometry: Minimum `p-6` padding, `rounded-2xl` corners, `gap-6` grid spacing, `text-lg` (`18px`) card titles, `h-11` primary CTAs.
- Anti-Overload Cap: Never render more than 3 list items (jobs, posts, connections, threads) by default; place remaining items behind a clean `"Show all (N)"` toggle. Max 3 visual metric pills per card; cap descriptive body text to 2 lines (`line-clamp-2`).
- Visual-First Representation: Prefer self-contained SVG logos, SVG avatars, circular Match % rings, mini risk-gauge bars, and Lucide icons over plain text strings. Zero external unverified image URLs.
- Smart Grid Rule: Stack compact/visual agents horizontally (`lg:grid-cols-2` or `lg:grid-cols-12`) to expose 2+ agents above the fold on `/`, `/jobs`, `/network`, and `/companies`. Keep `/circles` threads, Home feed posts, and `/messaging` vertical.
