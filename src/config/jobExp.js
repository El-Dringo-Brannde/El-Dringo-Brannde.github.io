const jobExp = [
	{
		id: 'google',
		company: 'Google',
		title: 'Senior Security Engineer (L5)',
		period: 'Feb 2022 – Present',
		subtitle: 'Promoted Oct 2024 · AI & Cloud Security Tech Lead',
		summary:
			'Tech Lead building cloud infrastructure to secure AI ' +
			'applications—from managed Vertex AI across 3,000+ projects' +
			' to a scalable egress ' +
			'architecture designed for 500K+ GCP projects.',
		isCurrent: true,
		highlights: [
			{
				label: 'Managed AI Security:',
				text:
					'Architected managed secure Vertex AI platform ' +
					'for secure internal AI usage with NTK data that scaled to ~600 teams & ' +
					'3,000+ projects, and unblocked Google I/O AI ' +
					'developer launches by replacing heavy weight ' +
					'legacy controls with scalable access boundaries.'
			},
			{
				label: 'Production LLM & RAG Security Automation:',
				text:
					'Built and shipped a Vertex AI Vector Search ' +
					'RAG GitHub App on Cloud Run that runs automated ' +
					'security PR reviews from natural-language policy ' +
					'documents at ~$0.15 per review, backed by an ' +
					'LLM-as-judge evaluation pipeline.'
			},
			{
				label: 'Supply-Chain Security & Code Provenance:',
				text:
					'Drove internal SLSA Level 3 build attestation for ' +
					'Cloud Run workloads, enabling verifiable code ' +
					'provenance and secure SBOMs across 1,000+ ' +
					'orgs.'
			},
			{
				label: 'Enterprise Cloud Egress & AI Isolation:',
				text:
					"Designed and led Google's centralized internal " +
					'GCP egress platform, building a Go/Spanner control ' +
					'plane and custom Terraform provider to automatically shard past ' +
					"GCP's 250-spoke limit with regional TLS 1.2+ " +
					'inspection and single-tenant isolation for AI ' +
					'research workloads.'
			},
			{
				label: 'GitHub Events Networking Architecture:',
				text:
					'Built a scalable, private networking architecture ' +
					'(Private Service Connect) for GitHub Apps used by ' +
					'compute and AI teams—eliminating public ingress ' +
					'across 35.2M webhooks/mo and serving as the ' +
					'foundation for Google’s GitHub events platform.'
			},
			{
				label: 'Serverless Platform & IaC Governance:',
				text:
					'Co-initiated the deprecation of a legacy ' +
					'insecure serverless platform and migrated ~400+ ' +
					'teams and 2,000+ apps onto a hardened replacement ' +
					'with full SDLC, and co-founded an org-wide ' +
					'Terraform code-quality certification program.'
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
