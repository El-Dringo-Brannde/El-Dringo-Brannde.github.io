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
		title: 'Calm Under Pressure & Rapid Triage',
		insight:
			'Before writing a single line of production code, emergency medical response taught me how to stay composed when everything is on fire—rapidly isolating root causes, communicating clearly under stress, and acting decisively on what matters most.'
	},
	{
		id: 'uiux',
		label: 'UI/UX Engineer',
		icon: LayoutTemplate,
		title: 'Security People Actually Want to Use',
		insight:
			'Designing user interfaces left me with a lasting conviction: security guardrails fail when they feel like friction. Every platform I build starts with developer empathy—making the secure path the intuitive, effortless path.'
	},
	{
		id: 'swe',
		label: 'Software Engineer',
		icon: Code2,
		title: '0-to-1 Systems & Production Craft',
		insight:
			'Building full-stack software gave me the engineering depth to ship Go/Spanner control planes, custom Terraform providers, and production web apps myself—rather than handing teams a policy doc and hoping for the best.'
	},
	{
		id: 'automation',
		label: 'Automation Engineer',
		icon: Workflow,
		title: 'Replacing Ticket Queues with Paved Roads',
		insight:
			'Instead of fighting fires manually, I learned to turn recurring bottlenecks into self-service IaC pipelines, policy-as-code, and automated remediation that scale cleanly across thousands of projects.'
	},
	{
		id: 'security',
		label: 'Cloud Security Engineer',
		icon: ShieldCheck,
		title: 'Solving Ambiguity at Fleet Scale',
		insight:
			'Today, every prior chapter comes together: stepping into Google’s hardest, least-defined cloud and AI security problems and turning them into durable platforms that unlock launches instead of blocking them.'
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
	headline: 'The security engineer who builds paved roads—not roadblocks.',
	bio: 'My career started as an EMT, evolved through UI/UX and full-stack software engineering, and landed in cloud security—a path that taught me how systems fail under pressure and why developers route around controls that slow them down. Today at Google, I seek out ambiguous, high-stakes problems with no playbook and build end-to-end platforms—from Go/Spanner control planes and custom Terraform providers to Vertex AI security automation—that keep the fleet safe while helping teams ship faster.',
	stats: [
		{ value: '8+ yrs', label: 'Cloud & Security Eng.' },
		{ value: '1,531', label: 'Merged Code Reviews' },
		{ value: '3,000+', label: 'AI Projects Secured' },
		{ value: '35.2M/mo', label: 'Private Webhooks' }
	]
};

export const CONTACT_INFO = {
	heading: 'Let’s Connect',
	description:
		'Hiring for senior/staff security, cloud platform, or AI governance leadership? I’d love to chat about building secure platforms that move teams faster.',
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
