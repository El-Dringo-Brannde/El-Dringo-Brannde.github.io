import React from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

const ExpSection = ({ job, isExpanded, onToggle }) => {
	const borderClass = job.isCurrent
		? 'border-[#FF5A5F]/40'
		: 'border-[#DDDDDD]';
	const dotClass = job.isCurrent ? 'bg-[#FF5A5F]' : 'bg-[#222222]';

	return (
		<div className={`relative pl-6 border-l-2 ${borderClass}`}>
			<span
				className={`absolute -left-[9px] top-1 w-4 h-4 rounded-full ${dotClass} border-4 border-white shadow-sm`}
			/>
			<div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
				<h3 className="text-xl font-bold text-[#222222]">
					{job.company}{' '}
					<span className="font-medium text-[#717171]">
						— {job.title}
					</span>
				</h3>
				<span className="text-sm font-semibold text-[#717171]">
					{job.period}
				</span>
			</div>

			{job.subtitle && (
				<p className="text-xs sm:text-sm font-semibold text-[#FF5A5F] mt-1">
					{job.subtitle}
				</p>
			)}

			{job.summary && (
				<p className="text-sm text-[#717171] leading-relaxed mt-2.5">
					{job.summary}
				</p>
			)}

			<button
				type="button"
				onClick={onToggle}
				className="no-print mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-[#222222] underline underline-offset-4 hover:text-[#FF5A5F] transition-colors cursor-pointer"
			>
				<span>{isExpanded ? 'Hide highlights' : 'Show highlights'}</span>
				{isExpanded ? (
					<ChevronUp className="w-3.5 h-3.5" />
				) : (
					<ChevronDown className="w-3.5 h-3.5" />
				)}
			</button>

			{isExpanded && (
				<ul className="mt-3 space-y-2.5 text-sm text-[#717171]">
					{job.highlights.map(item => (
						<li key={item.label} className="flex items-start gap-2.5">
							<span className="w-1.5 h-1.5 rounded-full bg-[#FF5A5F] mt-2 shrink-0" />
							<span>
								<strong className="text-[#222222]">
									{item.label}
								</strong>{' '}
								{item.text}
							</span>
						</li>
					))}
				</ul>
			)}
		</div>
	);
};

export default ExpSection;
