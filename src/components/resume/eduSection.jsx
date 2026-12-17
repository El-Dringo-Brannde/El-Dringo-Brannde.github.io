import React from 'react';
import { GraduationCap } from 'lucide-react';

const EduSection = ({ school, degree, honors, period }) => (
	<div className="p-5 rounded-2xl bg-surface border border-line flex flex-col sm:flex-row sm:items-center justify-between gap-3">
		<div className="flex items-center gap-4">
			<div className="w-12 h-12 rounded-xl bg-white border border-line flex items-center justify-center shrink-0 shadow-xs">
				<GraduationCap className="w-6 h-6 text-brand" />
			</div>
			<div>
				<h3 className="text-base sm:text-lg font-bold text-ink">
					{school}
				</h3>
				<p className="text-sm text-muted">
					{degree} ·{' '}
					<span className="font-semibold text-ink">{honors}</span>
				</p>
			</div>
		</div>
		<span className="text-sm font-semibold text-muted">{period}</span>
	</div>
);

export default EduSection;
