import React from 'react';
import { MapPin } from 'lucide-react';

import { NAV_ITEMS, PROFILE } from '../../config/bio';
import { scrollToSection } from '../../utils/dom';
import { Container } from '../common/ui';

const Foot = ({ onNavigate = scrollToSection }) => (
	<footer className="bg-surface border-t border-line">
		<Container className="py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted">
			<div className="flex items-center gap-2">
				<span>
					© {new Date().getFullYear()} {PROFILE.name}
				</span>
				<span>·</span>
				<span className="inline-flex items-center gap-1">
					<MapPin className="w-3.5 h-3.5 text-brand" />
					{PROFILE.location}
				</span>
			</div>
			<div className="no-print flex items-center gap-5 font-medium">
				{NAV_ITEMS.map(item => (
					<button
						key={item.id}
						type="button"
						onClick={() => onNavigate(item.id)}
						className="hover:text-ink transition-colors cursor-pointer"
					>
						{item.label}
					</button>
				))}
			</div>
		</Container>
	</footer>
);

export default Foot;
