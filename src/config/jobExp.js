const jobExp = [
	{
		id: 'google',
		company: 'Google',
		title: 'Senior Security Engineer (L5)',
		period: 'Feb 2022 – Present',
		subtitle:
			'Promoted Oct 2024 · AI & Cloud Security Tech Lead · 1,531 merged code reviews',
		summary:
			'Tech Lead driving AI and cloud security architecture at Google—securing managed Vertex AI across 3,000+ projects, shipping production LLM/RAG security automation, and building Go/Spanner infrastructure that isolates AI research workloads and unblocks flagship AI launches.',
		isCurrent: true,
		highlights: [
			{
				label: 'Managed AI Security & Google I/O Launches:',
				text: 'Architected managed Vertex AI security (Terraform modules + IAM Deny model-exfiltration controls) to safely scale adoption from ~600 teams to 3,000+ projects, and unblocked flagship Google I/O AI developer launches by replacing scaling-capped VPC-SC perimeters with org-wide access boundaries.'
			},
			{
				label: 'Production LLM & RAG Security Automation:',
				text: 'Conceived and shipped an automated Vertex AI Vector Search RAG GitHub App on Cloud Run—turning natural-language security policies into PR reviews at ~$0.15 each backed by an LLM-as-judge evaluation suite—while driving SLSA Level 3 attestation across 1,000+ GCP orgs.'
			},
			{
				label: 'Enterprise Cloud Egress & AI Isolation:',
				text: 'Sole-authored Google’s centralized internal GCP egress platform (Secure Web Proxy + Network Connectivity Center), building a Go/Spanner control plane and custom Terraform provider to shard past GCP’s 250-spoke limit with regional TLS 1.2+ inspection and dedicated single-tenant isolation for high-sensitivity AI research workloads.'
			},
			{
				label: 'Serverless Platform & P0 Leadership:',
				text: 'Co-initiated a hardened internal serverless platform (400+ teams), led 15-day remediation of a 91-day P0 internal RPC exposure, eliminated public ingress across 35.2M webhooks/mo, and co-founded an org-wide Terraform code-quality certification program.'
			}
		]
	},
	{
		id: 'nike',
		company: 'Nike',
		title: 'Senior Cloud Security Engineer',
		period: 'Sep 2018 – Mar 2022',
		subtitle:
			'4 roles in 3.5 yrs: Automation Eng → Full Stack Eng → Cloud Eng → Senior Cloud Security Eng · Beaverton, OR',
		summary:
			'Progressed across four engineering roles spanning AWS, Azure, GCP, and full-stack product delivery—turning manual security, offboarding, and manufacturing bottlenecks into automated self-service platforms.',
		isCurrent: false,
		highlights: [
			{
				label: 'GCP Security Posture & Parity (2020–2022):',
				text: 'Owned Nike’s Google Cloud security landscape via centralized IaC workflows—governing Org Policies, IAM, firewalls, automated remediation, and vendor integrations to match governance parity with Nike’s other CSPs.'
			},
			{
				label: 'Azure Firewall IaC & Hybrid Ops (2019–2020):',
				text: 'Automated Azure firewall import, editing, and deployment with Python and Terraform—replacing manual ServiceNow ticket queues with developer self-service (weeks → minutes)—and built Python Hybrid Worker VM health/backup POCs.'
			},
			{
				label: 'Full-Stack & Nike By You Automation (2019):',
				text: 'Built TypeScript/AWS Lambda inventory sync and RBAC for an internal Shopify store (20x sales growth), print-ready artwork automation adopted by Nike By You (~4 hrs saved/design), and a React/MobX shoe-manufacturing UI.'
			},
			{
				label: 'AWS Fleet WAF & Offboarding (2018–2019):',
				text: 'Automated Jenkins/Python WAF deployments across ~1,000 AWS accounts from a unified IP allow/deny source of truth, and built a 1-minute AWS Lambda termination script cutting access revocation from 1 month to 1 day.'
			}
		]
	}
];

export default jobExp;
