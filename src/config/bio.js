import {
	HeartPulse,
	LayoutTemplate,
	Code2,
	Workflow,
	ShieldCheck,
	Bike,
	Box,
	Flag,
	Flame,
	Footprints,
	Hammer,
	Snowflake
} from 'lucide-react';

export const CAREER_STEPS = [
	{
		id: 'emt',
		label: 'EMT',
		icon: HeartPulse,
		title: 'Incident Triage Under Pressure',
		insight: `Turns out following diagnostic processes is basically
			debugging. Working as an EMT accidentally taught me to think like an
			engineer.`
	},
	{
		id: 'uiux',
		label: 'UI/UX Engineer',
		icon: LayoutTemplate,
		title: 'Usability & Developer Empathy',
		insight: `Building user interfaces reinforced a simple rule: if a
			security control adds unnecessary friction, people will work around
			it. Good guardrails fit how developers already work.`
	},
	{
		id: 'swe',
		label: 'Software Engineer',
		icon: Code2,
		title: 'Full-Stack & Systems Engineering',
		insight: `Full-stack product work gave me the background to write
			services and control planes to abstract the complexity of cloud
			rather than stopping at policy docs.`
	},
	{
		id: 'automation',
		label: 'Automation Engineer',
		icon: Workflow,
		title: 'Self-Service Infrastructure',
		insight: `Focused on replacing manual ticket queues with Terraform
			pipelines, policy-as-code, and automated remediation that scale
			across thousands of cloud accounts and projects.`
	},
	{
		id: 'security',
		label: 'Cloud Security Engineer',
		icon: ShieldCheck,
		title: 'Cloud & AI Security Architecture',
		insight: `At Google, I design and build cloud and AI security
			infrastructure—from centralized egress and IAM controls to automated
			PR security reviews.`
	}
];

export const PROFILE = {
	name: 'Brandon Dring',
	headshot: '/headshot.jpg',
	roleSummary: 'Senior Security Engineer · Tech Lead at Google',
	badge: 'Senior Security Engineer · Google · Portland, OR',
	location: 'Portland, OR',
	headline: 'Cloud & AI Security Infrastructure.',
	bio: `I started as an EMT before doing UI/UX, full-stack software
		engineering, and automation before landing in cloud security. That
		unusual path has made me well-rounded and given me a unique perspective
		about the overall user experience. The fun part about security work is
		making things as transparent and frictionless as possible, while keeping
		them functional and scalable. Engineers are smart, if you create an
		arduous process, they're just going to find clever ways around it. At
		Google, I architect and build end-to-end secure cloud and AI
		platforms.`,
	stats: [
		{ value: '8+ yrs', label: 'Cloud & Security' },
		{ value: '3 Clouds', label: 'GCP · AWS · Azure' },
		{ value: 'Tech Lead', label: 'Google · L5' },
		{ value: 'B.S. CS \n UI/UX Specialization', label: 'Magna Cum Laude' }
	]
};

export const HOBBIES = [
	{ label: 'Marathon training', icon: Footprints },
	{ label: 'Golfing', icon: Flag },
	{ label: '3D printing', icon: Box },
	{ label: 'Home renovation', icon: Hammer },
	{ label: 'Snowboarding', icon: Snowflake },
	{ label: 'Motorcycle riding', icon: Bike },
	{ label: 'BBQing', icon: Flame }
];

export const CONTACT_INFO = {
	heading: 'Contact',
	description: `Open to roles and conversations in cloud security
		architecture, AI security, and platform engineering.`,
	email: 'brandon.lee.dring@gmail.com',
	linkedinUrl: 'https://www.linkedin.com/in/brandon-dring/',
	portfolioUrl: 'https://portfolio.eldringobrannde.dev/',
	emailSubject: 'Connecting from your portfolio'
};

export const NAV_ITEMS = [
	{ id: 'about', label: 'About' },
	{ id: 'impact', label: 'Impact' },
	{ id: 'experience', label: 'Experience' },
	{ id: 'education', label: 'Education' }
];

export default PROFILE;
