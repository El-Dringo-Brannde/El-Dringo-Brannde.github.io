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
		summary:
			'Enterprise AI teams move fast, and legacy VPC-SC perimeters couldn’t scale to match Google I/O AI launch timelines. I architected managed Vertex AI security—enforcing model-exfiltration controls to safely scale adoption from ~600 teams to 3,000+ projects—and replaced brittle perimeters with org-wide access boundaries to unblock flagship internal AI platforms on schedule.',
		highlights: [
			'Built reusable Terraform modules, IAM Deny model-exfiltration controls, and least-privilege custom roles that enabled managed Vertex AI rollout and safely scaled AI adoption from ~600 teams to 3,000+ projects.',
			'Unblocked flagship Google I/O launches for internal AI developer tooling and self-service cloud platforms on deadline by replacing scaling-capped VPC-SC perimeters with Principal Access Boundaries, Hierarchical Firewalls, and Identity-Aware Proxy (IAP) org policies.',
			'Drove 10 failing organizational security policies to full compliance while keeping internal AI applications private by default.'
		],
		tags: ['Vertex AI', 'Model Exfiltration', 'Terraform', 'IAM Deny']
	},
	{
		id: 'daice-supply-chain',
		title: 'Production LLM Security Reviewer (Vertex AI RAG)',
		org: 'Google',
		period: '2025–2026',
		category: 'AI & Automation',
		metric: '~$0.15 / Review',
		accentBg: 'from-emerald-50 via-white to-teal-50',
		summary:
			'Manual security reviews don’t scale to thousands of infrastructure PRs, so I conceived and shipped a production Vertex AI RAG GitHub App that turns natural-language security policies into automated code reviews at ~$0.15 each. Built with an LLM-as-judge evaluation suite, it ran alongside my work co-launching SLSA Level 3 attestation across 1,000+ GCP orgs.',
		highlights: [
			'Conceived, architected, and shipped an applied AI review service on Cloud Run powered by Vertex AI Vector Search RAG, policy-linking storage, Firestore, and an LLM-as-judge evaluation suite to benchmark precision and recall.',
			'Enabled security teams to author guardrails in natural language rather than brittle regexes—cutting automated Terraform and security PR review costs to ~$0.15 per review.',
			'Co-launched SLSA Level 3 build-attestation enforcement for internal Git and GitHub-hosted Cloud Run workloads, accelerating attestation readiness across 1,000+ GCP orgs (~725K projects) ahead of a Q2 2027 roadmap.'
		],
		tags: ['Vertex AI RAG', 'LLM-as-Judge', 'Vector Search', 'SLSA Level 3']
	},
	{
		id: 'egress-platform',
		title: 'Enterprise Cloud Egress & AI Workload Isolation',
		org: 'Google',
		period: '2026',
		category: 'Architecture',
		metric: '250+ Spoke Scale',
		accentBg: 'from-rose-50 via-white to-pink-50',
		summary:
			"High-sensitivity AI research workloads require strict egress boundaries, yet GCP's Network Connectivity Center (NCC) hits a hard 250-spoke ceiling. I sole-authored Google's centralized internal egress platform—building a Go/Spanner control plane and custom Terraform provider to shard seamlessly past that limit with dedicated AI tenant isolation and regional TLS 1.2+ inspection.",
		highlights: [
			'Architected and built a Go/Spanner control-plane broker paired with a custom Terraform provider to dynamically shard workloads across hubs, breaking past GCP’s 250-spoke NCC ceiling.',
			'Delivered dedicated single-tenant hub isolation for high-sensitivity AI research workloads, alongside cross-region global-access gateway discovery and colocated regional Private CA TLS 1.2+ inspection.',
			'Re-architected the GitHub Enterprise egress compiler to treat GCP as the live source of truth, adding malformed-tenant quarantine and blocking presubmit validation so misconfigurations never reach production.'
		],
		tags: ['Go', 'Spanner', 'Terraform', 'AI Isolation', 'GCP Networking']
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
			'Discovered and proved a fleet-wide firewall bypass via regional Cloud NAT, then landed custom Org Policies and IAM Deny spoke-lockout controls directly into enterprise baseline governance.',
			'Resolved the root cause behind a ~6,000-org false firewall violation backlog and automated lifecycle decommissioning across 20,715 abandoned GCP projects.'
		],
		tags: ['Private Service Connect', 'Cloud Run', 'GitHub Enterprise', 'Org Policies']
	},
	{
		id: 'corp-run',
		title: 'Hardened Internal Serverless Platform & P0 Response',
		org: 'Google',
		period: '2022–2025',
		category: 'Leadership & Product',
		metric: '400+ Teams',
		accentBg: 'from-amber-50 via-white to-rose-50',
		summary:
			'An audit of ~41K legacy App Engine apps (~32K publicly exposed) revealed systemic risk with no clear owner. I turned those findings into cross-org executive alignment between corporate engineering and security to launch a hardened internal serverless platform—now serving 400+ teams—while leading a 15-day remediation of a 91-day P0 exposing internal production RPCs.',
		highlights: [
			'Unified corporate engineering and security leadership around a shared serverless roadmap; co-authored mandatory service-identity enforcement, IAM Deny, and Org Policy ingress guardrails and migrated flagship internal apps (including a 35K-MAU developer tool).',
			'Uncovered a 91-day P0 regression that exposed internal production RPCs to ~320 unauthenticated external App Engine apps, coordinating full cross-team remediation in 15 days.',
			'Eliminated legacy RPC delegation opt-outs and disabled self-service console enablement, slashing risky proxy enablements from ~25/month to under 1/week.'
		],
		tags: ['Cloud Run', 'App Engine', 'Security Strategy', 'P0 Response']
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
			'Security policies stall when nobody owns the messy cross-team legwork. I took ownership of company-wide GCP IAM Deny adoption, broke a three-attempt deadlock to get an enterprise hybrid-connectivity access policy approved by classifying 273+ services, shipped 20+ Go/SQL compliance checks, and co-founded an org-wide Terraform code-quality certification program.',
		highlights: [
			'Served as company-wide GCP IAM Deny owner and Cloud IAM product liaison, advising on high-stakes initiatives including federated third-party GitHub Actions OIDC identity and mandatory VM SSH lockouts.',
			'Audited and classified 273+ internal cloud services by data sensitivity to co-author and pass Google’s hybrid-connectivity access policy after three prior stalled attempts.',
			'Engineered 20+ Go, SQL, and Cloud Asset Inventory compliance checks and co-founded an internal Terraform peer-review certification program and style guide to raise IaC quality org-wide.'
		],
		tags: ['IAM Deny', 'Go', 'SQL', 'Terraform Governance']
	},
	{
		id: 'gnotebooks',
		title: 'AI-Synced Knowledge Workspace & Chrome Extension',
		org: 'Google',
		period: '2022–2026',
		category: 'Leadership & Product',
		metric: '6K–8K MAU (+600%)',
		accentBg: 'from-orange-50 via-white to-amber-50',
		summary:
			'As sole owner of a self-initiated 20% product, I grew an internal research workspace into an everyday tool reaching 6K–8K monthly active users (+600% after migrating off legacy App Engine onto Cloud Run). I also built its companion Manifest V3 Chrome extension (2.6K MAU) from scratch with bidirectional NotebookLM AI sync, Drive conflict resolution, and Tab Groups.',
		highlights: [
			'Migrated web hosting from legacy App Engine to a hardened internal Cloud Run platform—eliminating cold starts and driving a 600% surge in monthly active users to 6K–8K MAU.',
			'Built a monorepo Angular Manifest V3 Chrome extension (2.6K MAU) from the ground up with bidirectional NotebookLM sync, Google Drive conflict-resolution sync, Tab Groups, and Workspace Docs comments.',
			'Automated the end-to-end weekly release pipeline for Chrome Web Store publishing and cryptographically verified extension builds.'
		],
		tags: ['TypeScript', 'Angular', 'NotebookLM Sync', 'Chrome MV3']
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
			'Architected TypeScript + AWS Lambda inventory sync and employee RBAC automation between a third-party warehouse and an internal Shopify store, replacing weekly spreadsheets with bi-hourly updates and growing sales 20x.',
			'Built print-ready artwork automation in JavaScript saving ~4 hours per design (later adopted by Nike By You / Nike iD) and shipped a React/MobX frontend to program custom shoe-manufacturing machinery.'
		],
		tags: ['AWS Lambda', 'Python', 'TypeScript', 'React', 'WAF']
	}
];

export default PROJECTS;
