import React, { useState } from 'react';

import { CATEGORIES, PROJECTS } from '../../config/projects';
import PortfolioCard from './cards';

const Portfolio = ({ onSelectProject }) => {
	const [activeCategory, setActiveCategory] = useState('All');

	const filteredProjects =
		activeCategory === 'All'
			? PROJECTS
			: PROJECTS.filter(project => project.category === activeCategory);

	return (
		<section
			id="impact"
			className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20 border-b border-[#EBEBEB]"
		>
			<div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
				<div>
					<h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#222222]">
						Signature Work &amp; Impact
					</h2>
					<p className="text-sm sm:text-base text-[#717171] mt-1">
						Zero-to-one systems I’ve architected and led—solving gnarly
						cloud security, AI governance, and scale problems across
						Google &amp; Nike.
					</p>
				</div>
				<span className="no-print text-xs font-semibold text-[#717171] bg-[#F7F7F7] px-3.5 py-1.5 rounded-full border border-[#EBEBEB] self-start sm:self-auto">
					Select any card for the full case study
				</span>
			</div>

			<div className="no-print flex items-center gap-6 sm:gap-8 overflow-x-auto no-scrollbar border-b border-[#EBEBEB] mb-8">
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
									? 'border-[#222222] text-[#222222]'
									: 'border-transparent text-[#717171] hover:text-[#222222] hover:border-[#DDDDDD]'
							}`}
						>
							<Icon
								className={`w-5 h-5 ${
									isActive
										? 'text-[#222222]'
										: 'text-[#717171] group-hover:text-[#222222]'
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
		</section>
	);
};

export default Portfolio;
