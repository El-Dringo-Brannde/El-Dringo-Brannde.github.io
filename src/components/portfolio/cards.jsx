import React from 'react';
import { ArrowRight } from 'lucide-react';

import { TagList } from '../common/ui';

const PortfolioCard = ({ project, onSelect }) => (
	<article
		onClick={() => onSelect(project)}
		className="group bg-white rounded-2xl border border-line-strong/80 overflow-hidden flex flex-col hover:shadow-[0_6px_20px_rgba(0,0,0,0.08)] transition-all duration-200 cursor-pointer"
	>
		<div
			className={`p-5 bg-gradient-to-br ${project.accentBg} border-b border-line flex items-center justify-between gap-2`}
		>
			<div>
				<span className="text-[11px] font-bold uppercase tracking-wider text-brand">
					{project.category}
				</span>
				<div className="text-xs font-semibold text-muted mt-0.5">
					{project.org} · {project.period}
				</div>
			</div>
			<span className="px-2.5 py-1 rounded-full bg-white border border-line text-[11px] font-extrabold text-ink shadow-xs shrink-0">
				{project.metric}
			</span>
		</div>

		<div className="p-5 flex-1 flex flex-col">
			<h3 className="text-base font-bold text-ink group-hover:text-brand transition-colors leading-snug">
				{project.title}
			</h3>
			<p className="text-sm text-muted mt-2 leading-relaxed flex-1">
				{project.summary}
			</p>

			<TagList
				tags={project.tags}
				variant="card"
				className="gap-1.5 mt-4"
			/>

			<div className="no-print mt-4 pt-3 border-t border-line flex items-center justify-between text-xs font-bold text-ink">
				<span className="group-hover:text-brand transition-colors">
					Highlights
				</span>
				<ArrowRight className="w-4 h-4 text-muted group-hover:text-brand group-hover:translate-x-0.5 transition-all" />
			</div>
		</div>
	</article>
);

export default PortfolioCard;
