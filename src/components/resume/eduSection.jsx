import React from 'react';
import { GraduationCap } from 'lucide-react';

const EduSection = ({ school, degree, honors, period }) => (
	<div className="p-5 rounded-2xl bg-[#F7F7F7] border border-[#EBEBEB] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
		<div className="flex items-center gap-4">
			<div className="w-12 h-12 rounded-xl bg-white border border-[#EBEBEB] flex items-center justify-center shrink-0 shadow-xs">
				<GraduationCap className="w-6 h-6 text-[#FF5A5F]" />
			</div>
			<div>
				<h3 className="text-base sm:text-lg font-bold text-[#222222]">
					{school}
				</h3>
				<p className="text-sm text-[#717171]">
					{degree} ·{' '}
					<span className="font-semibold text-[#222222]">
						{honors}
					</span>
				</p>
			</div>
		</div>
		<span className="text-sm font-semibold text-[#717171]">{period}</span>
	</div>
);

export default EduSection;
