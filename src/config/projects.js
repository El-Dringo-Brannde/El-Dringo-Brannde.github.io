import {
	LayoutGrid,
	Network,
	Sparkles,
	ShieldCheck,
	Award,
	Building2
} from 'lucide-react';

export const CATEGORIES = [
	{ id: 'All', label: 'All', icon: LayoutGrid },
	{ id: 'Architecture', label: 'Architecture', icon: Network },
	{ id: 'AI & Automation', label: 'AI & Automation', icon: Sparkles },
	{ id: 'Fleet Governance', label: 'Fleet Governance', icon: ShieldCheck },
	{ id: 'Leadership & Product', label: 'Leadership & Product', icon: Award },
	{ id: 'Nike', label: 'Nike', icon: Building2 }
];

export const PROJECTS = [
	{
		id: 'egress-platform',
		title: 'Enterprise Cloud Egress Platform',
		org: 'Google',
		period: '2026',
		category: 'Architecture',
		metric: '250+ Spoke Scale',
		accentBg: 'from-rose-50 via-white to-pink-50',
		summary:
			"GCP's native Network Connectivity Center (NCC) hits a hard 250-spoke ceiling—a major blocker for Google-scale centralized egress. I sole-authored the architecture and led engineering for Google's internal egress platform, building a Go/Spanner control plane and custom Terraform provider to shard seamlessly past that limit with regional TLS 1.2+ inspection.",
		highlights: [
			'Architected and built a Go/Spanner control-plane broker (cnn-hub-broker) paired with a custom Terraform provider (terraform-provider-cnn) to dynamically shard workloads across hubs, breaking past GCP’s 250-spoke NCC ceiling.',
			'Delivered cross-region global-access gateway discovery, colocated regional Private CA TLS 1.2+ inspection, and dedicated single-tenant hub isolation to support DeepMind’s strict workload boundaries.',
			'Re-architected the GitHub Enterprise egress compiler to treat GCP as the live source of truth, adding malformed-tenant quarantine and blocking presubmit validation so misconfigurations never reach production.'
		],
		tags: ['Go', 'Spanner', 'Terraform', 'SWP', 'NCC']
	},
	{
		id: 'managed-ai',
		title: 'Managed AI Security & Google I/O Unblocking',
		org: 'Google',
		period: '2025–2026',
		category: 'AI & Automation',
		metric: '3,000+ Projects',
		accentBg: 'from-purple-50 via-white to-rose-50',
		summary:
			'High-profile AI launches move fast, and legacy VPC-SC perimeters couldn’t scale to match Google I/O timelines. I architected first-party managed Vertex AI security—safely scaling adoption from ~600 teams to 3,000+ projects—and replaced brittle perimeters with org-wide boundaries to unblock internal AI Studio and EasyGCP on schedule.',
		highlights: [
			'Built reusable Terraform modules, IAM Deny model-exfiltration controls, and least-privilege custom roles that enabled Vertex AI Public Preview and safely scaled adoption from ~600 teams to 3,000+ projects.',
			'Unblocked flagship Google I/O launches for internal AI Studio and EasyGCP on deadline by replacing scaling-capped VPC-SC perimeters with PAB, Hierarchical Firewalls, Direct IAP, and custom IAP org policies.',
			'Drove 10 failing organizational security policies to full compliance while keeping internal applications private by default.'
		],
		tags: ['Vertex AI', 'Terraform', 'IAM Deny', 'Org Policies']
	},
	{
		id: 'webhook-governance',
		title: 'Private Webhook Gateway & Fleet Governance',
		org: 'Google',
		period: '2026',
		category: 'Fleet Governance',
		metric: '35.2M Webhooks/mo',
		accentBg: 'from-sky-50 via-white to-indigo-50',
		summary:
			'Eight critical GitHub-to-Cloud Run integrations were processing 35.2M webhooks a month across 1,400+ orgs over public ingress. I eliminated that exposure with a multi-tenant Private Service Connect reverse proxy—and along the way uncovered a fleet-wide Cloud NAT firewall bypass, cleared a ~6,000-org violation backlog, and automated cleanup of 20.7K abandoned projects.',
		highlights: [
			'Designed and shipped a multi-tenant Private Service Connect (PSC) reverse proxy and reusable Terraform modules, moving 8 GitHub Enterprise integrations (35.2M webhooks/mo across 1,400+ orgs) completely off public ingress.',
			'Discovered and proved a fleet-wide firewall bypass via regional Cloud NAT, then landed a custom OrgPolicy and IAM Deny spoke-lockout controls directly into Google’s baseline governance.',
			'Resolved the root cause behind a ~6,000-org false firewall violation backlog and automated Shredder decommissioning across 20,715 abandoned GCP projects.'
		],
		tags: ['PSC', 'Cloud Run', 'GitHub Enterprise', 'Org Policies']
	},
	{
		id: 'corp-run',
		title: 'Internal Serverless Platform (Corp Run) & P0 Remediation',
		org: 'Google',
		period: '2022–2025',
		category: 'Leadership & Product',
		metric: '400+ Teams',
		accentBg: 'from-amber-50 via-white to-rose-50',
		summary:
			'An audit of ~41K legacy App Engine apps (~32K publicly exposed) revealed systemic risk with no clear owner. I turned those findings into cross-org executive alignment between CorpEng and Security to launch Corp Run—now serving 400+ teams—while leading a 15-day remediation of a 91-day P0 exposing internal Prod RPCs.',
		highlights: [
			'Unified CorpEng and Security leadership around a shared serverless roadmap to create Corp Run; co-authored mandatory Uberproxy P4SA, IAM Deny, and OrgPolicy ingress enforcement and migrated flagship apps including gPaste (35K MAU) and gNotebooks.',
			'Uncovered a 91-day P0 regression that exposed internal Prod RPCs to ~320 unauthenticated external App Engine apps, coordinating full cross-team remediation in 15 days.',
			'Eliminated Stubby delegation opt-outs and turned off console self-service enablement, slashing legacy RPC proxy enablements from ~25/month to under 1/week.'
		],
		tags: ['Cloud Run', 'App Engine', 'Security Strategy', 'P0 Response']
	},
	{
		id: 'daice-supply-chain',
		title: 'AI Security Automation (DAICE) & Supply-Chain Parity',
		org: 'Google',
		period: '2025–2026',
		category: 'AI & Automation',
		metric: '~$0.15 / Review',
		accentBg: 'from-emerald-50 via-white to-teal-50',
		summary:
			'Manual security reviews don’t scale to thousands of Terraform PRs, so I built DAICE—a production Vertex AI RAG GitHub App that turns natural-language security policies into automated PR reviews at ~$0.15 each. Alongside it, I co-launched SLSA/BCID Level 3 supply-chain attestation for Cloud Run and accelerated readiness across 1,000+ GCP orgs.',
		highlights: [
			'Conceived, architected, and shipped DAICE on Cloud Run using Vertex AI Vector Search RAG, Datastore policy linking, Firestore, and an LLM-as-judge evaluation suite to keep review quality measurable.',
			'Co-launched SLSA/BCID Level 3 build attestation enforcement for both Git-on-Borg and GitHub-hosted Cloud Run workloads, bringing external repos to internal supply-chain parity.',
			'Accelerated multi-org binary attestation readiness across 1,000+ GCP orgs (~725K projects), pulling forward milestones ahead of a Q2 2027 roadmap.'
		],
		tags: ['Vertex AI RAG', 'GitHub App', 'SLSA/BCID L3', 'Cloud Run']
	},
	{
		id: 'iam-compliance',
		title: 'Enterprise IAM & Compliance Governance',
		org: 'Google',
		period: '2022–2024',
		category: 'Fleet Governance',
		metric: '273+ Services Mapped',
		accentBg: 'from-slate-50 via-white to-blue-50',
		summary:
			'Security policies stall when nobody owns the messy cross-team legwork. I took ownership of company-wide GCP IAM Deny adoption, broke a three-attempt deadlock to get Google’s Hybrid Connect Access Policy approved by classifying 273+ services, shipped 20+ Go/SQL compliance checks, and co-founded Google’s Terraform Readability program.',
		highlights: [
			'Served as company-wide GCP IAM Deny owner and Cloud IAM PM liaison, advising on high-stakes initiatives including 3P GitHub Actions BYOID and mandatory GCE SSH lockouts.',
			'Audited and classified 273+ Bifrost services by data sensitivity to co-author and finally pass Google’s Hybrid Connect Access Policy after three prior stalled attempts.',
			'Engineered 20+ Go, SQL, and Cloud Asset Inventory compliance checks and co-founded Google’s Terraform Readability program and official style guide to raise IaC quality org-wide.'
		],
		tags: ['IAM Deny', 'Go', 'SQL', 'Terraform Readability']
	},
	{
		id: 'gnotebooks',
		title: 'gNotebooks (20% Full-Stack Product)',
		org: 'Google',
		period: '2022–2026',
		category: 'Leadership & Product',
		metric: '6K–8K MAU (+600%)',
		accentBg: 'from-orange-50 via-white to-amber-50',
		summary:
			'As sole owner of an internal 20% product, I grew gNotebooks into an everyday productivity tool reaching 6K–8K monthly active users (+600% after migrating off App Engine onto Corp Run). I also built its companion Manifest V3 Chrome extension (2.6K MAU) from scratch with Drive, Tab Groups, and NotebookLM sync.',
		highlights: [
			'Migrated web hosting from legacy App Engine to Cloud Run on Corp Run—eliminating cold starts and driving a 600% surge in monthly active users to 6K–8K MAU.',
			'Built a monorepo Angular Manifest V3 Chrome extension (2.6K MAU) from the ground up with Google Drive conflict-resolution sync, Tab Groups, Workspace Docs comments, and bidirectional NotebookLM sync.',
			'Automated the end-to-end weekly release pipeline for Chrome Web Store publishing and Verified Extension Build signing.'
		],
		tags: ['TypeScript', 'Angular', 'Chrome MV3', 'Cloud Run']
	},
	{
		id: 'nike-governance',
		title: 'GCP Security Posture & Azure Firewall IaC',
		org: 'Nike',
		period: '2019–2022',
		category: 'Nike',
		metric: 'Weeks → Minutes',
		accentBg: 'from-zinc-50 via-white to-stone-100',
		summary:
			'As Nike’s GCP Senior Cloud Security Engineer, I owned overall cloud security posture—building centralized DevOps/IaC guardrails, federated IAM, and vendor integrations to match parity with Nike’s other cloud providers. Earlier as a Cloud Engineer, I replaced ticket-driven Azure firewall changes with self-service Terraform.',
		highlights: [
			'Owned Nike’s Google Cloud security landscape end to end—governing Org Policies, IAM, firewalls, centralized log exports, and automated violation remediation through a centralized IaC repository.',
			'Led internal consulting and third-party vendor integrations connecting Google services into GCP, bringing GCP governance and operational security to parity with Nike’s other cloud providers.',
			'Automated Azure firewall rule import, editing, and deployment via Python and Terraform—replacing ServiceNow ticket queues with developer self-service reviewed by Networking (weeks → minutes) and building Python Hybrid Worker automation for Linux VM backup/agent checks.'
		],
		tags: ['GCP', 'Azure', 'Terraform', 'Python', 'IAM']
	},
	{
		id: 'nike-aws-fullstack',
		title: 'AWS Fleet WAF & Full-Stack Automation',
		org: 'Nike',
		period: '2018–2019',
		category: 'Nike',
		metric: '~1,000 AWS Accounts',
		accentBg: 'from-amber-50 via-white to-stone-100',
		summary:
			'Starting in Nike’s Automation and Full Stack roles, I shipped high-leverage security and product systems across AWS and React—automating central WAF deployments across ~1,000 AWS accounts, cutting employee offboarding revocation from a month to 1 day, and scaling an internal Shopify store’s sales 20x.',
		highlights: [
			'Automated Jenkins and Python pipelines to maintain a single source-of-truth IP allow/deny list and roll out central WAF rules across ~1,000 AWS accounts; also built a 1-minute AWS Lambda offboarding script shrinking access revocation from 1 month to 1 day.',
			'Architected TypeScript + AWS Lambda inventory sync and employee RBAC automation between a 3P warehouse and an internal Shopify store, replacing weekly spreadsheets with bi-hourly updates and growing sales 20x.',
			'Built print-ready artwork automation in JavaScript saving ~4 hours per design (later adopted by Nike By You / Nike iD) and shipped a React/MobX frontend to program custom shoe-manufacturing machinery.'
		],
		tags: ['AWS Lambda', 'Python', 'TypeScript', 'React', 'WAF']
	}
];

export default PROJECTS;
