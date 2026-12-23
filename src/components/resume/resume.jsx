import React, { useState } from 'react';

import jobExp from '../../config/jobExp';
import eduExp from '../../config/eduExp';
import techStack from '../../config/skills';
import { Container, SectionHeading, TagList } from '../common/ui';
import ExpSection from './expSection';
import EduSection from './eduSection';
import ConnectCard from './connectCard';

const Resume = ({ onToast }) => {
	const [expandedRoles, setExpandedRoles] = useState(() =>
		Object.fromEntries(jobExp.map(job => [job.id, true]))
	);

	const toggleRole = key => {
		setExpandedRoles(prev => ({ ...prev, [key]: !prev[key] }));
	};

	return (
		<Container as="section" id="experience" className="py-14 lg:py-20">
			<div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
				<div className="lg:col-span-8 space-y-12">
					<div>
						<SectionHeading className="mb-8">
							Experience &amp; Leadership
						</SectionHeading>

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

					<div id="education" className="pt-8 border-t border-line">
						<h2 className="text-2xl font-extrabold tracking-tight text-ink mb-5">
							Education
						</h2>
						<div className="space-y-4">
							{eduExp.map(edu => (
								<EduSection key={edu.school} {...edu} />
							))}
						</div>
					</div>

					<div className="pt-8 border-t border-line">
						<h2 className="text-2xl font-extrabold tracking-tight text-ink mb-5">
							Core Stack &amp; Platforms
						</h2>
						<TagList
							tags={techStack}
							variant="stack"
							className="gap-2.5"
						/>
					</div>
				</div>

				<ConnectCard onToast={onToast} />
			</div>
		</Container>
	);
};

export default Resume;
