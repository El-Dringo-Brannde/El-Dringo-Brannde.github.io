import React, { useState } from 'react';
import { CAREER_STEPS } from '../../config/bio';

const CareerStepper = () => {
	const [activeStepId, setActiveStepId] = useState('security');

	const activeStep =
		CAREER_STEPS.find(step => step.id === activeStepId) || CAREER_STEPS[4];
	const ActiveStepIcon = activeStep.icon;

	return (
		<div className="pt-1">
			<p className="text-xs font-bold uppercase tracking-wider text-muted mb-3">
				Background — Select a role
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
										? 'bg-ink text-white border-ink shadow-sm'
										: 'bg-white text-ink border-line-strong hover:border-ink'
								}`}
							>
								{step.label}
							</button>
							{idx < CAREER_STEPS.length - 1 && (
								<span className="text-line-strong text-xs select-none">
									→
								</span>
							)}
						</React.Fragment>
					);
				})}
			</div>

			<div className="mt-3.5 p-4 rounded-2xl bg-surface border border-line flex items-start gap-3.5">
				<div className="w-9 h-9 rounded-full bg-white border border-line flex items-center justify-center shrink-0 shadow-xs mt-0.5">
					<ActiveStepIcon className="w-4 h-4 text-brand" />
				</div>
				<div>
					<h2 className="text-sm font-bold text-ink">
						{activeStep.title}
					</h2>
					<p className="text-sm text-muted mt-1 leading-relaxed">
						{activeStep.insight}
					</p>
				</div>
			</div>
		</div>
	);
};

export default CareerStepper;
