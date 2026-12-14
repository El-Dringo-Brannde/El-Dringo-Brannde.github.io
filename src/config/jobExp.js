const jobExp = [
	{
		id: 'google',
		company: 'Google',
		title: 'Senior Security Engineer (L5)',
		period: 'Feb 2022 – Present',
		subtitle:
			'Promoted Oct 2024 · Cloud Security & Networking Tech Lead · 1,531 merged code reviews',
		summary:
			'Serving as Tech Lead for cloud networking security and go-to builder for Google’s most ambiguous internal cloud and AI security challenges—turning fleet-wide risks into self-service platforms that unblock major product launches.',
		isCurrent: true,
		highlights: [
			{
				label: 'Enterprise Cloud Egress:',
				text: 'Sole-authored Google’s centralized internal GCP egress platform (Secure Web Proxy + Network Connectivity Center), building a Go/Spanner control plane and custom Terraform provider to dynamically shard past GCP’s 250-spoke limit with regional TLS 1.2+ inspection.'
			},
			{
				label: 'Managed AI & Launch Unblocking:',
				text: 'Architected managed Vertex AI security (Terraform + IAM Deny exfiltration controls) to scale adoption to 3,000+ projects, and unblocked flagship Google I/O AI launches and internal cloud platforms with org-wide access boundaries.'
			},
			{
				label: 'Serverless, AI Automation & Governance:',
				text: 'Co-initiated a hardened internal serverless platform (400+ teams), led 15-day remediation of a 91-day P0 internal RPC exposure, shipped an automated Vertex AI RAG PR security reviewer (~$0.15/review), eliminated public ingress across 35.2M webhooks/mo, and co-founded an org-wide Terraform code-quality certification program.'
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
