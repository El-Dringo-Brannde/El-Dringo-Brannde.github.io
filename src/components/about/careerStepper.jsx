import React, { useState } from 'react';
import { CAREER_STEPS } from '../../config/bio';

const CareerStepper = () => {
	const [activeStepId, setActiveStepId] = useState('security');

	const activeStep =
		CAREER_STEPS.find(step => step.id === activeStepId) || CAREER_STEPS[4];
	const ActiveStepIcon = activeStep.icon;

	return (
		<div className="pt-1">
			<p className="text-xs font-bold uppercase tracking-wider text-[#717171] mb-3">
				From EMT to Security Tech Lead — Explore each chapter
			</p>
			<div className="flex flex-wrap items-center gap-2">
				{CAREER_STEPS.map((step, idx) => {
					const isActive = step.id === activeStepId;
					return (
						<React.Fragment key={step.id}>
							<button
								type="button"
								onClick={() => setActiveStepId(step.id)}
								className={`px-3.5 py-2 rounded-full text-xs sm:text-sm font-semibold border transition-all cursor-pointer ${
									isActive
										? 'bg-[#222222] text-white border-[#222222] shadow-sm'
										: 'bg-white text-[#222222] border-[#DDDDDD] hover:border-[#222222]'
								}`}
							>
								{step.label}
							</button>
							{idx < CAREER_STEPS.length - 1 && (
								<span className="text-[#DDDDDD] text-xs select-none">
									→
								</span>
							)}
						</React.Fragment>
					);
				})}
			</div>

			<div className="mt-3.5 p-4 rounded-2xl bg-[#F7F7F7] border border-[#EBEBEB] flex items-start gap-3.5">
				<div className="w-9 h-9 rounded-full bg-white border border-[#EBEBEB] flex items-center justify-center shrink-0 shadow-xs mt-0.5">
					<ActiveStepIcon className="w-4 h-4 text-[#FF5A5F]" />
				</div>
				<div>
					<h2 className="text-sm font-bold text-[#222222]">
						{activeStep.title}
					</h2>
					<p className="text-sm text-[#717171] mt-1 leading-relaxed">
						{activeStep.insight}
					</p>
				</div>
			</div>
		</div>
	);
};

export default CareerStepper;
