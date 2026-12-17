import React from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

import { BulletList } from '../common/ui';

const ExpSection = ({ job, isExpanded, onToggle }) => {
	const borderClass = job.isCurrent
		? 'border-brand/40'
		: 'border-line-strong';
	const dotClass = job.isCurrent ? 'bg-brand' : 'bg-ink';

	return (
		<div className={`relative pl-6 border-l-2 ${borderClass}`}>
			<span
				className={`absolute -left-[9px] top-1 w-4 h-4 rounded-full ${dotClass} border-4 border-white shadow-sm`}
			/>
			<div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
				<h3 className="text-xl font-bold text-ink">
					{job.company}{' '}
					<span className="font-medium text-muted">
						— {job.title}
					</span>
				</h3>
				<span className="text-sm font-semibold text-muted">
					{job.period}
				</span>
			</div>

			{job.subtitle && (
				<p className="text-xs sm:text-sm font-semibold text-brand mt-1">
					{job.subtitle}
				</p>
			)}

			{job.summary && (
				<p className="text-sm text-muted leading-relaxed mt-2.5">
					{job.summary}
				</p>
			)}

			<button
				type="button"
				onClick={onToggle}
				className="no-print mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-ink underline underline-offset-4 hover:text-brand transition-colors cursor-pointer"
			>
				<span>
					{isExpanded ? 'Hide highlights' : 'Show highlights'}
				</span>
				{isExpanded ? (
					<ChevronUp className="w-3.5 h-3.5" />
				) : (
					<ChevronDown className="w-3.5 h-3.5" />
				)}
			</button>

			{isExpanded && (
				<BulletList
					items={job.highlights}
					className="mt-3 text-muted"
				/>
			)}
		</div>
	);
};

export default ExpSection;
