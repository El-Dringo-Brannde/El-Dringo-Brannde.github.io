import React from 'react';
import { ArrowRight } from 'lucide-react';

const PortfolioCard = ({ project, onSelect }) => (
	<article
		onClick={() => onSelect(project)}
		className="group bg-white rounded-2xl border border-[#DDDDDD]/80 overflow-hidden flex flex-col hover:shadow-[0_6px_20px_rgba(0,0,0,0.08)] transition-all duration-200 cursor-pointer"
	>
		<div
			className={`p-5 bg-gradient-to-br ${project.accentBg} border-b border-[#EBEBEB] flex items-center justify-between gap-2`}
		>
			<div>
				<span className="text-[11px] font-bold uppercase tracking-wider text-[#FF5A5F]">
					{project.category}
				</span>
				<div className="text-xs font-semibold text-[#717171] mt-0.5">
					{project.org} · {project.period}
				</div>
			</div>
			<span className="px-2.5 py-1 rounded-full bg-white border border-[#EBEBEB] text-[11px] font-extrabold text-[#222222] shadow-xs shrink-0">
				{project.metric}
			</span>
		</div>

		<div className="p-5 flex-1 flex flex-col">
			<h3 className="text-base font-bold text-[#222222] group-hover:text-[#FF5A5F] transition-colors leading-snug">
				{project.title}
			</h3>
			<p className="text-sm text-[#717171] mt-2 leading-relaxed flex-1">
				{project.summary}
			</p>

			<div className="flex flex-wrap gap-1.5 mt-4">
				{project.tags.map(tag => (
					<span
						key={tag}
						className="px-2.5 py-1 rounded-md bg-[#F7F7F7] text-[11px] font-semibold text-[#717171]"
					>
						{tag}
					</span>
				))}
			</div>

			<div className="no-print mt-4 pt-3 border-t border-[#EBEBEB] flex items-center justify-between text-xs font-bold text-[#222222]">
				<span className="group-hover:text-[#FF5A5F] transition-colors">
					Read the case study
				</span>
				<ArrowRight className="w-4 h-4 text-[#717171] group-hover:text-[#FF5A5F] group-hover:translate-x-0.5 transition-all" />
			</div>
		</div>
	</article>
);

export default PortfolioCard;
