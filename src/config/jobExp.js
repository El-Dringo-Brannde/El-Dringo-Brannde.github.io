const jobExp = [
	{
		id: 'google',
		company: 'Google',
		title: 'Senior Security Engineer (L5)',
		period: 'Feb 2022 – Present',
		subtitle: 'Promoted Oct 2024 · AI & Cloud Security Tech Lead',
		summary: `Tech Lead building secure-by-default cloud and AI
			infrastructure—from managed Vertex AI across 3,000+ projects to a
			centralized egress architecture built for 500K+ GCP projects.`,
		isCurrent: true,
		highlights: [
			{
				label: 'Enterprise Cloud Egress & AI Isolation:',
				text: `Designed and led Google’s centralized internal GCP egress
					platform, building a Go/Spanner control plane and custom
					Terraform provider that shards past GCP’s 250-spoke limit
					with single-tenant isolation for AI evaluation test suites.`
			},
			{
				label: 'Managed AI Security:',
				text: `Architected a managed Vertex AI platform for
					sensitive/restricted data (~600 teams, 3,000+ projects) and
					unblocked Google I/O AI developer launches by replacing
					heavyweight legacy controls with scalable access boundaries
					for an external SaaS product.`
			},
			{
				label: 'Production LLM & RAG Security Automation:',
				text: `Shipped a Vertex AI Vector Search RAG GitHub App on Cloud
					Run for automated PR security reviews from natural-language
					policies (~$0.15/review), backed by an LLM-as-judge eval
					pipeline and automated test-generation suite.`
			},
			{
				label: 'Supply-Chain Security & Code Provenance:',
				text: `Drove internal SLSA-equivalent build attestation for
					Cloud Run workloads across 1,000+ internal orgs, delivering
					verifiable code provenance and end-to-end SBOM
					traceability.`
			},
			{
				label: 'GitHub Events Networking Architecture:',
				text: `Architected a Private Service Connect networking layer
					for GitHub Enterprise Apps handling 35.2M webhooks/mo—
					eliminating public ingress for compute and AI teams and
					serving as the foundation for the events platform.`
			},
			{
				label: 'Serverless Platform & IaC Governance:',
				text: `Co-initiated the deprecation of a legacy insecure
					serverless platform, migrating 400+ teams and 2,000+ apps
					onto a hardened replacement with secure-by-default CI/CD and
					guardrails, and co-founded an org-wide Terraform
					code-quality certification program.`
			}
		]
	},
	{
		id: 'nike',
		company: 'Nike',
		title: 'Senior Cloud Security Engineer',
		period: 'Sep 2018 – Mar 2022',
		subtitle: `4 roles in 3.5 yrs: Automation Eng → Full Stack Eng → Cloud
			Eng → Senior Cloud Security Eng`,
		summary: `Worked across four engineering roles covering AWS, Azure, GCP,
			and full-stack development—automating cloud security posture,
			firewall workflows, employee offboarding, and internal developer
			tooling.`,
		isCurrent: false,
		highlights: [
			{
				label: 'GCP Security Posture & Parity (2020–2022):',
				text: `Owned Nike’s greenfield Google Cloud security posture
					through centralized IaC workflows—managing Org Policies,
					IAM, firewalls, automated remediation, and vendor
					integrations to reach parity with other cloud providers.`
			},
			{
				label: 'Azure Firewall IaC & Hybrid Ops (2019–2020):',
				text: `Replaced ServiceNow firewall ticket queues with
					self-service Python and Terraform automation for Azure—
					cutting network changes from weeks to minutes.`
			},
			{
				label: 'Full-Stack & Nike By You Automation (2019):',
				text: `Built TypeScript/AWS Lambda inventory sync and RBAC for
					an internal Shopify store (20x sales in 6 months), automated
					Nike By You print-ready artwork prep (~4 hrs saved/design),
					and built a DSL/compiler translating low-level
					shoe-manufacturing machine instructions into a
					human-readable UI.`
			},
			{
				label: 'AWS Fleet WAF & Offboarding (2018–2019):',
				text: `Automated centralized WAF deployments across ~1,000 AWS
					accounts from a shared IP allow/deny list, and built AWS
					Lambda offboarding automation that cut access revocation
					from 1 month to 1 day.`
			}
		]
	}
];

export default jobExp;
