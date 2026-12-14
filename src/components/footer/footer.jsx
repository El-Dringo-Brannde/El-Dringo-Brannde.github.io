import React from 'react';
import { MapPin } from 'lucide-react';

import { NAV_ITEMS, PROFILE } from '../../config/bio';
import { scrollToSection } from '../../utils/dom';

const Foot = ({ onNavigate = scrollToSection }) => (
	<footer className="bg-[#F7F7F7] border-t border-[#EBEBEB]">
		<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-[#717171]">
			<div className="flex items-center gap-2">
				<span>
					© {PROFILE.copyrightYear} {PROFILE.name}
				</span>
				<span>·</span>
				<span className="inline-flex items-center gap-1">
					<MapPin className="w-3.5 h-3.5 text-[#FF5A5F]" />
					{PROFILE.location}
				</span>
			</div>
			<div className="no-print flex items-center gap-5 font-medium">
				{NAV_ITEMS.map(item => (
					<button
						key={item.id}
						type="button"
						onClick={() => onNavigate(item.id)}
						className="hover:text-[#222222] transition-colors cursor-pointer"
					>
						{item.label}
					</button>
				))}
			</div>
		</div>
	</footer>
);

export default Foot;
