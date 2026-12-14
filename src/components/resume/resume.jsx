import React, { useState } from 'react';

import jobExp from '../../config/jobExp';
import eduExp from '../../config/eduExp';
import techStack from '../../config/skills';
import ExpSection from './expSection';
import EduSection from './eduSection';
import ConnectCard from './connectCard';

const Resume = ({ onToast }) => {
	const [expandedRoles, setExpandedRoles] = useState({
		google: true,
		nike: true
	});

	const toggleRole = key => {
		setExpandedRoles(prev => ({ ...prev, [key]: !prev[key] }));
	};

	return (
		<section
			id="experience"
			className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20"
		>
			<div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
				<div className="lg:col-span-8 space-y-12">
					<div>
						<h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#222222] mb-8">
							Experience &amp; Leadership
						</h2>

						<div className="space-y-8">
							{jobExp.map(job => (
								<ExpSection
									key={job.id}
									job={job}
									isExpanded={Boolean(expandedRoles[job.id])}
									onToggle={() => toggleRole(job.id)}
								/>
							))}
						</div>
					</div>

					<div id="education" className="pt-8 border-t border-[#EBEBEB]">
						<h2 className="text-2xl font-extrabold tracking-tight text-[#222222] mb-5">
							Education
						</h2>
						<div className="space-y-4">
							{eduExp.map(edu => (
								<EduSection
									key={edu.school}
									school={edu.school}
									degree={edu.degree}
									honors={edu.honors}
									period={edu.period}
								/>
							))}
						</div>
					</div>

					<div className="pt-8 border-t border-[#EBEBEB]">
						<h2 className="text-2xl font-extrabold tracking-tight text-[#222222] mb-5">
							Core Stack &amp; Platforms
						</h2>
						<div className="flex flex-wrap gap-2.5">
							{techStack.map(tech => (
								<span
									key={tech}
									className="px-4 py-2 rounded-full bg-white border border-[#DDDDDD] text-sm font-semibold text-[#222222] shadow-xs hover:border-[#FF5A5F] hover:text-[#FF5A5F] transition-colors"
								>
									{tech}
								</span>
							))}
						</div>
					</div>
				</div>

				<ConnectCard onToast={onToast} />
			</div>
		</section>
	);
};

export default Resume;
