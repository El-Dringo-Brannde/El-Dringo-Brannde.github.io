import React from 'react';

import { PROFILE } from '../../config/bio';
import { Container } from '../common/ui';
import CareerStepper from './careerStepper';
import ProfileCard from './profileCard';

const AboutMe = () => (
	<Container
		as="section"
		id="about"
		className="pt-10 pb-14 lg:pt-16 lg:pb-20 border-b border-line"
	>
		<div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
			<div className="lg:col-span-7 space-y-6">
				<div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-soft border border-brand/20 text-brand text-xs sm:text-sm font-semibold">
					<span className="w-2 h-2 rounded-full bg-brand" />
					<span>{PROFILE.badge}</span>
				</div>

				<h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-ink leading-[1.12]">
					{PROFILE.headline}
				</h1>

				<CareerStepper />

				<p className="text-base text-muted leading-relaxed pt-1">
					{PROFILE.bio}
				</p>
			</div>

			<div className="lg:col-span-5">
				<ProfileCard />
			</div>
		</div>
	</Container>
);

export default AboutMe;
