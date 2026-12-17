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
			'Designed managed Vertex AI security controls—including Terraform ' +
			'modules and IAM Deny model-exfiltration guardrails—scaling ' +
			'adoption from ~600 teams to 3,000+ projects. Replaced ' +
			'scaling-capped VPC-SC perimeters with org-wide access boundaries ' +
			'to unblock internal AI launches for Google I/O.',
		highlights: [
			'Built reusable Terraform modules, IAM Deny model-exfiltration ' +
				'controls, and least-privilege custom roles to support managed ' +
				'Vertex AI rollout across 3,000+ projects.',
			'Unblocked Google I/O launches for internal AI developer tooling ' +
				'and self-service cloud platforms by replacing VPC-SC perimeters ' +
				'with Principal Access Boundaries, Hierarchical Firewalls, and ' +
				'Identity-Aware Proxy (IAP) org policies.',
			'Brought 10 failing organizational security policies into ' +
				'compliance while keeping internal AI applications private by ' +
				'default.'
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
			'Built and shipped a Vertex AI RAG GitHub App on Cloud Run that ' +
			'runs automated Terraform and security PR reviews from ' +
			'natural-language policies at ~$0.15 per review. Also co-launched ' +
			'SLSA Level 3 build attestation across 1,000+ GCP orgs.',
		highlights: [
			'Architected and launched an automated PR review service on Cloud ' +
				'Run using Vertex AI Vector Search RAG, policy-linking storage, ' +
				'Firestore, and an LLM-as-judge evaluation suite to measure ' +
				'review quality.',
			'Allowed security teams to write policies in natural language ' +
				'instead of static regex rules, keeping automated review costs ' +
				'around ~$0.15 per PR.',
			'Co-launched SLSA Level 3 build-attestation enforcement for ' +
				'internal Git and GitHub-hosted Cloud Run workloads, advancing ' +
				'readiness across 1,000+ GCP orgs (~725K projects) ahead of a Q2 ' +
				'2027 roadmap.'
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
			"GCP's Network Connectivity Center (NCC) caps out at 250 spokes " +
			'per hub. I authored the architecture and led engineering for ' +
			"Google's centralized internal egress platform—building a " +
			'Go/Spanner control plane and custom Terraform provider to shard ' +
			'past that limit with dedicated AI tenant isolation and regional ' +
			'TLS 1.2+ inspection.',
		highlights: [
			'Built a Go/Spanner control-plane broker and custom Terraform ' +
				'provider to shard workloads dynamically across NCC hubs, scaling ' +
				'past GCP’s 250-spoke ceiling.',
			'Added dedicated single-tenant hub isolation for AI research ' +
				'workloads alongside cross-region gateway discovery and colocated ' +
				'regional Private CA TLS 1.2+ inspection.',
			'Rewrote the GitHub Enterprise egress compiler to treat GCP as ' +
				'the live source of truth, adding malformed-tenant quarantine and ' +
				'blocking presubmit validation.'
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
			'Removed public ingress across 8 GitHub-to-Cloud Run integrations ' +
			'handling 35.2M webhooks/month (1,400+ orgs) using a multi-tenant ' +
			'Private Service Connect reverse proxy. Also closed a fleet-wide ' +
			'Cloud NAT firewall bypass, cleared a ~6,000-org violation ' +
			'backlog, and automated cleanup of 20.7K abandoned projects.',
		highlights: [
			'Built a multi-tenant Private Service Connect (PSC) reverse proxy ' +
				'and Terraform modules to move 8 GitHub Enterprise integrations ' +
				'(35.2M webhooks/mo across 1,400+ orgs) off public ingress.',
			'Identified and proved a fleet-wide firewall bypass via regional ' +
				'Cloud NAT, then added custom Org Policies and IAM Deny ' +
				'spoke-lockout controls to baseline governance.',
			'Fixed the root cause of a ~6,000-org false firewall violation ' +
				'backlog and automated lifecycle decommissioning for 20,715 ' +
				'abandoned GCP projects.'
		],
		tags: [
			'Private Service Connect',
			'Cloud Run',
			'GitHub Enterprise',
			'Org Policies'
		]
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
			'Audited ~41K legacy App Engine apps (~32K publicly exposed) and ' +
			'aligned corporate engineering and security leadership to launch ' +
			'a hardened internal serverless platform now used by 400+ teams. ' +
			'Also coordinated a 15-day remediation of a 91-day P0 exposing ' +
			'internal production RPCs.',
		highlights: [
			'Partnered with corporate engineering and security leadership to ' +
				'launch a hardened Cloud Run platform; co-authored mandatory ' +
				'service-identity enforcement, IAM Deny, and Org Policy ingress ' +
				'guardrails and migrated major internal apps (including a 35K-MAU ' +
				'developer tool).',
			'Found a 91-day P0 regression exposing internal production RPCs ' +
				'to ~320 unauthenticated external App Engine apps and coordinated ' +
				'remediation within 15 days.',
			'Removed legacy RPC delegation opt-outs and disabled console ' +
				'self-service enablement, reducing new proxy enablements from ' +
				'~25/month to under 1/week.'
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
			'Owned company-wide GCP IAM Deny adoption, classified 273+ ' +
			'internal cloud services to get Google’s hybrid-connectivity ' +
			'access policy approved after three stalled attempts, shipped 20+ ' +
			'Go/SQL compliance checks, and co-founded an internal Terraform ' +
			'code-review certification program.',
		highlights: [
			'Owned company-wide GCP IAM Deny adoption and acted as Cloud IAM ' +
				'product liaison, advising on federated third-party GitHub ' +
				'Actions OIDC identity and mandatory VM SSH lockouts.',
			'Audited and classified 273+ internal cloud services by data ' +
				'sensitivity to co-author and pass Google’s hybrid-connectivity ' +
				'access policy after three prior stalled attempts.',
			'Wrote 20+ Go, SQL, and Cloud Asset Inventory compliance checks ' +
				'and co-founded an internal Terraform peer-review certification ' +
				'program and style guide.'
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
			'Sole owner and maintainer of a 20% internal research workspace ' +
			'serving 6K–8K monthly active users (+600% after migrating from ' +
			'App Engine to Cloud Run) and a companion Manifest V3 Chrome ' +
			'extension (2.6K MAU) with bidirectional NotebookLM sync, Drive ' +
			'conflict resolution, and Tab Groups.',
		highlights: [
			'Migrated web hosting from legacy App Engine to a hardened ' +
				'internal Cloud Run platform, eliminating cold starts and growing ' +
				'monthly active users by 600% to 6K–8K MAU.',
			'Built a monorepo Angular Manifest V3 Chrome extension (2.6K MAU) ' +
				'with bidirectional NotebookLM sync, Google Drive ' +
				'conflict-resolution sync, Tab Groups, and Workspace Docs ' +
				'comments.',
			'Automated the weekly Chrome Web Store release and ' +
				'cryptographically verified extension build pipeline.'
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
			'Owned Nike’s Google Cloud security posture through centralized ' +
			'IaC workflows—managing Org Policies, federated IAM, firewalls, ' +
			'logging, and vendor integrations to match parity with Nike’s ' +
			'other cloud providers. Earlier, replaced ticket-driven Azure ' +
			'firewall changes with self-service Terraform.',
		highlights: [
			'Managed Nike’s GCP security baseline via a centralized IaC ' +
				'repository covering Org Policies, IAM, firewalls, centralized ' +
				'log exports, and automated violation remediation.',
			'Handled internal consulting and third-party vendor integrations ' +
				'connecting Google services into GCP, bringing GCP governance in ' +
				'line with Nike’s other cloud providers.',
			'Automated Azure firewall rule import, editing, and deployment ' +
				'with Python and Terraform—replacing ServiceNow ticket queues ' +
				'with self-service configs reviewed by Networking (weeks → ' +
				'minutes)—and built Python Hybrid Worker VM backup and agent ' +
				'checks.'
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
			'Automated central WAF deployments across ~1,000 AWS accounts, ' +
			'built a 1-minute AWS Lambda offboarding script that cut access ' +
			'revocation from a month to 1 day, and shipped TypeScript/Lambda ' +
			'automation that scaled an internal Shopify store’s sales 20x.',
		highlights: [
			'Built Jenkins and Python pipelines to maintain a centralized IP ' +
				'allow/deny list and deploy central WAF rules across ~1,000 AWS ' +
				'accounts; also automated employee offboarding in a 1-minute AWS ' +
				'Lambda script, cutting access revocation from 1 month to ' +
				'1 day.',
			'Built TypeScript + AWS Lambda inventory sync and employee RBAC ' +
				'automation between a third-party warehouse and an internal ' +
				'Shopify store, replacing weekly spreadsheets with bi-hourly ' +
				'updates and growing sales 20x.',
			'Built JavaScript print-ready artwork automation saving ~4 hours ' +
				'per design (adopted by Nike By You / Nike iD) and a React/MobX ' +
				'frontend to program custom shoe-manufacturing equipment.'
		],
		tags: ['AWS Lambda', 'Python', 'TypeScript', 'React', 'WAF']
	}
];

export default PROJECTS;
