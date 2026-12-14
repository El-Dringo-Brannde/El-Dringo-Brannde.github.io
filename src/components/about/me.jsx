import React from 'react';

import { PROFILE } from '../../config/bio';
import CareerStepper from './careerStepper';
import ProfileCard from './profileCard';

const AboutMe = ({ onToast }) => (
	<section
		id="about"
		className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-14 lg:pt-16 lg:pb-20 border-b border-[#EBEBEB]"
	>
		<div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
			<div className="lg:col-span-7 space-y-6">
				<div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FFF0F1] border border-[#FF5A5F]/20 text-[#FF5A5F] text-xs sm:text-sm font-semibold">
					<span className="w-2 h-2 rounded-full bg-[#FF5A5F]" />
					<span>{PROFILE.badge}</span>
				</div>

				<h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#222222] leading-[1.12]">
					{PROFILE.headline}
				</h1>

				<CareerStepper />

				<p className="text-base text-[#717171] leading-relaxed pt-1">
					{PROFILE.bio}
				</p>
			</div>

			<div className="lg:col-span-5">
				<ProfileCard onToast={onToast} />
			</div>
		</div>
	</section>
);

export default AboutMe;
