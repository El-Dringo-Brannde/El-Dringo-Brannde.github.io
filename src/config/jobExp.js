const jobExp = [
	{
		id: 'google',
		company: 'Google',
		title: 'Senior Security Engineer (L5)',
		period: 'Feb 2022 – Present',
		subtitle:
			'Promoted Oct 2024 · AI & Cloud Security Tech Lead · 1,531 merged ' +
			'code reviews',
		summary:
			'Tech Lead focused on AI and cloud security architecture—securing ' +
			'managed Vertex AI across 3,000+ projects, shipping production ' +
			'LLM/RAG security automation, and designing Go/Spanner networking ' +
			'infrastructure.',
		isCurrent: true,
		highlights: [
			{
				label: 'Managed AI Security & Launch Unblocking:',
				text:
					'Architected managed Vertex AI security ' +
					'(Terraform modules and IAM Deny model-exfiltration ' +
					'controls) to scale adoption from ~600 teams to ' +
					'3,000+ projects, and unblocked Google I/O AI ' +
					'developer launches by replacing scaling-capped ' +
					'VPC-SC perimeters with org-wide access boundaries.'
			},
			{
				label: 'Production LLM & RAG Security Automation:',
				text:
					'Built and shipped a Vertex AI Vector Search ' +
					'RAG GitHub App on Cloud Run that runs automated ' +
					'security PR reviews from natural-language policies ' +
					'at ~$0.15 per review, backed by an LLM-as-judge ' +
					'evaluation suite, while driving SLSA Level 3 ' +
					'attestation across 1,000+ GCP orgs.'
			},
			{
				label: 'Enterprise Cloud Egress & AI Isolation:',
				text:
					'Designed and led Google’s centralized internal ' +
					'GCP egress platform (Secure Web Proxy + Network ' +
					'Connectivity Center), building a Go/Spanner control ' +
					'plane and custom Terraform provider to shard past ' +
					'GCP’s 250-spoke limit with regional TLS 1.2+ ' +
					'inspection and single-tenant isolation for AI ' +
					'research workloads.'
			},
			{
				label: 'Serverless Platform & P0 Response:',
				text:
					'Co-initiated a hardened internal serverless ' +
					'platform (400+ teams), led 15-day remediation of a ' +
					'91-day P0 internal RPC exposure, removed public ' +
					'ingress across 35.2M webhooks/mo, and co-founded an ' +
					'org-wide Terraform code-quality certification ' +
					'program.'
			}
		]
	},
	{
		id: 'nike',
		company: 'Nike',
		title: 'Senior Cloud Security Engineer',
		period: 'Sep 2018 – Mar 2022',
		subtitle:
			'4 roles in 3.5 yrs: Automation Eng → Full Stack Eng → Cloud Eng ' +
			'→ Senior Cloud Security Eng · Beaverton, OR',
		summary:
			'Worked across four engineering roles covering AWS, Azure, GCP, ' +
			'and full-stack development—automating cloud security posture, ' +
			'firewall workflows, offboarding, and internal tools.',
		isCurrent: false,
		highlights: [
			{
				label: 'GCP Security Posture & Parity (2020–2022):',
				text:
					'Owned Nike’s Google Cloud security posture ' +
					'through centralized IaC workflows—managing Org ' +
					'Policies, IAM, firewalls, automated remediation, and ' +
					'vendor integrations to match parity with Nike’s ' +
					'other cloud providers.'
			},
			{
				label: 'Azure Firewall IaC & Hybrid Ops (2019–2020):',
				text:
					'Automated Azure firewall import, editing, and ' +
					'deployment with Python and Terraform—moving from ' +
					'ServiceNow ticket queues to developer self-service ' +
					'(weeks → minutes)—and built Python Hybrid Worker VM ' +
					'health and backup checks.'
			},
			{
				label: 'Full-Stack & Nike By You Automation (2019):',
				text:
					'Built TypeScript/AWS Lambda inventory sync and ' +
					'RBAC for an internal Shopify store (20x sales ' +
					'growth), print-ready artwork automation adopted by ' +
					'Nike By You (~4 hrs saved/design), and a React/MobX ' +
					'shoe-manufacturing UI.'
			},
			{
				label: 'AWS Fleet WAF & Offboarding (2018–2019):',
				text:
					'Automated Jenkins/Python WAF deployments ' +
					'across ~1,000 AWS accounts from a centralized IP ' +
					'allow/deny list, and built a 1-minute AWS Lambda ' +
					'termination script cutting access revocation from 1 ' +
					'month to 1 day.'
			}
		]
	}
];

export default jobExp;
