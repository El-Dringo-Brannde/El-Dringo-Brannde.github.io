import React, { useState } from 'react';

import { CATEGORIES, PROJECTS } from '../../config/projects';
import { Container, SectionHeading } from '../common/ui';
import PortfolioCard from './cards';

const Portfolio = ({ onSelectProject }) => {
	const [activeCategory, setActiveCategory] = useState('All');

	const filteredProjects =
		activeCategory === 'All'
			? PROJECTS
			: PROJECTS.filter(project => project.category === activeCategory);

	return (
		<Container
			as="section"
			id="impact"
			className="py-14 lg:py-20 border-b border-line"
		>
			<div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
				<div>
					<SectionHeading>Selected Work</SectionHeading>
					<p className="text-sm sm:text-base text-muted mt-1">
						Cloud security, AI automation, and infrastructure systems
						built across Google &amp; Nike.
					</p>
				</div>
				<span className="no-print text-xs font-semibold text-muted bg-surface px-3.5 py-1.5 rounded-full border border-line self-start sm:self-auto">
					Select a card for details
				</span>
			</div>

			<div className="no-print flex items-center gap-6 sm:gap-8 overflow-x-auto no-scrollbar border-b border-line mb-8">
				{CATEGORIES.map(cat => {
					const Icon = cat.icon;
					const isActive = activeCategory === cat.id;
					return (
						<button
							key={cat.id}
							type="button"
							onClick={() => setActiveCategory(cat.id)}
							className={`group shrink-0 flex flex-col items-center gap-2 pb-3 border-b-2 transition-all cursor-pointer ${
								isActive
									? 'border-ink text-ink'
									: 'border-transparent text-muted hover:text-ink hover:border-line-strong'
							}`}
						>
							<Icon
								className={`w-5 h-5 ${
									isActive
										? 'text-ink'
										: 'text-muted group-hover:text-ink'
								}`}
							/>
							<span className="text-xs font-semibold whitespace-nowrap">
								{cat.label}
							</span>
						</button>
					);
				})}
			</div>

			<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
				{filteredProjects.map(project => (
					<PortfolioCard
						key={project.id}
						project={project}
						onSelect={onSelectProject}
					/>
				))}
			</div>
		</Container>
	);
};

export default Portfolio;
