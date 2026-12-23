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
	{ id: 'AI & Automation', label: 'AI & Automation', icon: Sparkles },
	{ id: 'Architecture', label: 'Architecture', icon: Network },
	{ id: 'Fleet Governance', label: 'Fleet Governance', icon: ShieldCheck },
	{ id: 'Leadership & Product', label: 'Leadership & Product', icon: Award },
	{ id: 'Nike', label: 'Nike', icon: Building2 }
];

export const PROJECTS = [
	{
		id: 'managed-ai',
		title: 'AI Platform Security & Google I/O Launch Unblocking',
		org: 'Google',
		period: '2025–2026',
		category: 'AI & Automation',
		metric: '3,000+ AI Projects',
		accentBg: 'from-purple-50 via-white to-rose-50',
		summary: `Architected a managed Vertex AI platform for sensitive data
			across ~600 teams and 3,000+ projects, replacing heavyweight legacy
			controls with scalable access boundaries to unblock Google I/O AI
			launches.`,
		highlights: [
			`Built reusable Terraform modules and governance controls to prevent
			data exfiltration from models running sensitive data, supporting
			managed Vertex AI rollout across ~600 teams and 3,000+ projects.`,
			`Unblocked Google I/O launches for AI developer tooling and an
			external SaaS product by replacing heavyweight legacy controls with
			a suite of lightweight access boundaries achieving equivalent
			protection.`
		],
		tags: [
			'AI Security',
			'Vertex AI',
			'Model Exfiltration',
			'IAM',
			'Terraform',
			'Policy-as-Code'
		]
	},
	{
		id: 'daice-supply-chain',
		title: 'Production LLM Security Reviewer (Vertex AI RAG)',
		org: 'Google',
		period: '2025–2026',
		category: 'AI & Automation',
		metric: '~$0.15 / Review',
		accentBg: 'from-emerald-50 via-white to-teal-50',
		summary: `Shipped a Vertex AI RAG GitHub App on Cloud Run for automated
			PR security reviews at ~$0.15/review, plus SLSA-equivalent build
			attestation and SBOM traceability across 1,000+ orgs.`,
		highlights: [
			`Architected and launched an automated PR review service on Cloud
			Run using Vertex AI Vector Search RAG, policy-linking storage,
			Firestore, and an LLM-as-judge eval and test-generation suite.`,
			`Enabled security teams to author policies in natural language
			instead of static regex rules, keeping automated review costs around
			~$0.15 per PR.`,
			`Drove internal SLSA-equivalent build-attestation enforcement for
			internal Git and GitHub-hosted Cloud Run workloads across 1,000+
			GCP orgs (~725K projects) 2 quarters ahead of schedule, delivering
			verifiable code provenance and SBOM traceability.`
		],
		tags: [
			'LLM Security',
			'RAG',
			'LLM-as-Judge',
			'Cloud Run',
			'SLSA',
			'SBOM'
		]
	},
	{
		id: 'egress-platform',
		title: 'Enterprise Cloud Egress & AI Workload Isolation',
		org: 'Google',
		period: '2026',
		category: 'Architecture',
		metric: '500K+ Project Scale',
		accentBg: 'from-rose-50 via-white to-pink-50',
		summary: `Designed Google’s centralized GCP egress platform—building a
			Go/Spanner control plane and custom Terraform provider that shards
			past GCP’s 250-spoke limit with single-tenant AI isolation.`,
		highlights: [
			`Built a custom Go/Spanner control plane and Terraform provider to
			shard workloads dynamically across projects, scaling past GCP’s
			250-spoke ceiling for 500K+ GCP projects.`,
			`Added dedicated single-tenant hub isolation for AI model evaluation
			workloads alongside cross-region gateway discovery.`
		],
		tags: [
			'Go',
			'Spanner',
			'Terraform Provider',
			'Zero Trust',
			'Cloud Egress',
			'AI Isolation'
		]
	},
	{
		id: 'webhook-governance',
		title: 'Private Webhook Gateway & Fleet Governance',
		org: 'Google',
		period: '2026',
		category: 'Fleet Governance',
		metric: '35.2M Webhooks/mo',
		accentBg: 'from-sky-50 via-white to-indigo-50',
		summary: `Architected a Private Service Connect networking layer for
			GitHub Enterprise Apps handling 35.2M webhooks/mo—eliminating public
			ingress for compute and AI teams.`,
		highlights: [
			`Built and launched a multi-tenant Private Service Connect (PSC)
			reverse proxy to move GitHub Enterprise apps (35.2M webhooks/mo
			across 1,400+ orgs) off public ingress.`,
			`Fixed the root cause of a ~6,000-org false firewall violation
			backlog and automated lifecycle decommissioning for 20,715 abandoned
			GCP projects.`
		],
		tags: [
			'Private Service Connect',
			'Zero Trust',
			'Cloud Run',
			'GitHub Enterprise',
			'Org Policies',
			'Network Security'
		]
	},
	{
		id: 'corp-run',
		title: 'Hardened Internal Serverless Platform & P0 Response',
		org: 'Google',
		period: '2022–2025',
		category: 'Leadership & Product',
		metric: '400+ Teams · 2K+ Apps',
		accentBg: 'from-amber-50 via-white to-rose-50',
		summary: `Co-initiated the deprecation of a legacy serverless platform,
			migrating 400+ teams and 2,000+ apps onto a hardened Cloud Run
			replacement with secure-by-default CI/CD and guardrails.`,
		highlights: [
			`Partnered with corporate engineering and security leadership to
			launch a hardened Cloud Run platform; co-authored mandatory
			service-identity enforcement, IAM Deny, and Org Policy ingress
			guardrails and migrated major internal apps (including a 35K-MAU
			developer tool).`,
			`Found a 91-day P0 regression exposing internal production services
			to ~320 unauthenticated external App Engine apps and coordinated
			remediation.`
		],
		tags: [
			'Serverless Security',
			'Cloud Run',
			'Platform Security',
			'SDLC',
			'Incident Response',
			'Terraform'
		]
	},
	{
		id: 'iam-compliance',
		title: 'Enterprise IAM & Compliance Governance',
		org: 'Google',
		period: '2022–2024',
		category: 'Fleet Governance',
		metric: '273+ Services Mapped',
		accentBg: 'from-slate-50 via-white to-blue-50',
		summary: `Owned company-wide GCP IAM Deny adoption, classified 273+
			internal cloud services to get Google’s hybrid-connectivity access
			policy approved after three stalled attempts, shipped 20+
			compliance checks, and co-founded an internal Terraform code-review
			certification program.`,
		highlights: [],
		tags: [
			'IAM',
			'Policy-as-Code',
			'Cloud Governance',
			'Compliance Automation',
			'Go',
			'SQL'
		]
	},
	{
		id: 'gnotebooks',
		title: 'AI-Synced Knowledge Workspace & Chrome Extension',
		org: 'Google',
		period: '2022–2026',
		category: 'Leadership & Product',
		metric: '8K MAU (+600%)',
		accentBg: 'from-orange-50 via-white to-amber-50',
		summary: `Sole owner and maintainer of a 20% internal productivity tool
			serving 8K monthly active users (+600% after migrating from App
			Engine to Cloud Run) and a companion Manifest V3 Chrome extension
			(4K MAU) with bidirectional NotebookLM sync, Drive conflict
			resolution, and Tab Groups.`,
		highlights: [
			`Migrated web hosting from legacy App Engine to a hardened internal
			Cloud Run platform, eliminating cold starts and growing monthly
			active users by 600% to 8K MAU.`,
			`Built a monorepo Angular Manifest V3 Chrome extension (4K MAU)
			with bidirectional NotebookLM sync, Google Drive conflict-resolution
			sync, Tab Groups, and Workspace Docs comments.`,
			`Automated the Chrome Web Store release and cryptographically
			verified extension build pipeline.`
		],
		tags: [
			'TypeScript',
			'Angular',
			'Chrome Extension (MV3)',
			'Cloud Run',
			'CI/CD'
		]
	},
	{
		id: 'nike-governance',
		title: 'GCP Security Posture & Azure Firewall IaC',
		org: 'Nike',
		period: '2019–2022',
		category: 'Nike',
		metric: 'Weeks → Minutes',
		accentBg: 'from-zinc-50 via-white to-stone-100',
		summary: `Owned Nike’s greenfield GCP security posture via centralized
			IaC and replaced ServiceNow Azure firewall queues with self-service
			Python/Terraform—cutting changes from weeks to minutes.`,
		highlights: [
			`Managed Nike’s greenfield GCP security baseline via centralized IaC
			covering Org Policies, IAM, firewalls, centralized log exports, and
			automated violation remediation.`,
			`Handled internal consulting and third-party vendor integrations
			connecting Google services into GCP, bringing GCP governance to
			parity with Nike’s other cloud providers.`
		],
		tags: [
			'GCP',
			'Azure',
			'CSPM',
			'Terraform',
			'Python',
			'Network Security'
		]
	},
	{
		id: 'nike-aws-fullstack',
		title: 'AWS Fleet WAF & Full-Stack Automation',
		org: 'Nike',
		period: '2018–2019',
		category: 'Nike',
		metric: '~1,000 AWS Accounts',
		accentBg: 'from-amber-50 via-white to-stone-100',
		summary: `Automated centralized WAF across ~1,000 AWS accounts, built
			Lambda offboarding cutting revocation from 1 month to 1 day, and
			shipped TypeScript/Lambda tools scaling Shopify sales 20x.`,
		highlights: [
			`Built Jenkins and Python pipelines to maintain a centralized IP
			allow/deny list and deploy central WAF rules across ~1,000 AWS
			accounts; also automated employee offboarding in a 1-minute AWS
			Lambda script, cutting access revocation from 1 month to 1 day.`,
			`Built TypeScript and AWS Lambda inventory sync and employee RBAC
			automation between a third-party warehouse and an internal Shopify
			store, replacing weekly spreadsheets with bi-hourly updates (20x
			sales in 6 months).`
		],
		tags: [
			'AWS',
			'AWS Lambda',
			'WAF',
			'Security Automation',
			'Python',
			'TypeScript'
		]
	}
];

export default PROJECTS;
