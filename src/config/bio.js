import {
	HeartPulse,
	LayoutTemplate,
	Code2,
	Workflow,
	ShieldCheck
} from 'lucide-react';

export const CAREER_STEPS = [
	{
		id: 'emt',
		label: 'EMT',
		icon: HeartPulse,
		title: 'Incident Triage Under Pressure',
		insight:
			'Working in emergency response trained me to stay calm during high-stakes incidents, isolate root causes quickly, and focus on the highest-impact actions first.'
	},
	{
		id: 'uiux',
		label: 'UI/UX Engineer',
		icon: LayoutTemplate,
		title: 'Usability & Developer Empathy',
		insight:
			'Building user interfaces reinforced a simple rule: if a security control adds unnecessary friction, people will work around it. Good guardrails fit how developers already work.'
	},
	{
		id: 'swe',
		label: 'Software Engineer',
		icon: Code2,
		title: 'Full-Stack & Systems Engineering',
		insight:
			'Full-stack product work gave me the background to write Go/Spanner control planes, custom Terraform providers, and internal web apps directly rather than stopping at policy docs.'
	},
	{
		id: 'automation',
		label: 'Automation Engineer',
		icon: Workflow,
		title: 'Self-Service Infrastructure',
		insight:
			'Focused on replacing manual ticket queues with Terraform pipelines, policy-as-code, and automated remediation that scale across thousands of cloud accounts and projects.'
	},
	{
		id: 'security',
		label: 'Cloud Security Engineer',
		icon: ShieldCheck,
		title: 'Cloud & AI Security Architecture',
		insight:
			'At Google, I take on loosely defined cloud and AI security problems and turn them into production platforms that protect the fleet without blocking launches.'
	}
];

export const PROFILE = {
	wordmark: 'Brandon Dring',
	name: 'Brandon Dring',
	initials: 'BD',
	headshot: null, // Set to e.g. '/headshot.jpg' once placed in public/
	roleSummary: 'Senior Security Engineer · Tech Lead at Google',
	badge: 'Senior Security Engineer (L5) · Google · Portland, OR',
	location: 'Portland, OR',
	copyrightYear: '2026',
	headline: 'Building cloud and AI security systems teams actually use.',
	bio: 'I started out as an EMT before moving through UI/UX, full-stack software engineering, and automation into cloud security. That background shapes how I work: calm incident triage, practical developer workflows, and shipping the underlying infrastructure myself—from Go/Spanner control planes and custom Terraform providers to Vertex AI security automation.',
	stats: [
		{ value: '8+ yrs', label: 'Cloud & Security Eng.' },
		{ value: '1,531', label: 'Merged Code Reviews' },
		{ value: '3,000+', label: 'AI Projects Secured' },
		{ value: '35.2M/mo', label: 'Private Webhooks' }
	]
};

export const CONTACT_INFO = {
	heading: 'Contact',
	description:
		'Open to roles and conversations in cloud security architecture, AI security, and platform engineering.',
	email: 'brandon.lee.dring@gmail.com',
	phone: '+(1) 541-510-5034',
	portfolioUrl: 'https://portfolio.eldringobrannde.dev/',
	portfolioDisplay: 'portfolio.eldringobrannde.dev',
	emailSubject: 'Connecting%20from%20your%20portfolio'
};

export const NAV_ITEMS = [
	{ id: 'about', label: 'About' },
	{ id: 'impact', label: 'Impact' },
	{ id: 'experience', label: 'Experience' },
	{ id: 'education', label: 'Education' }
];

export default PROFILE;
