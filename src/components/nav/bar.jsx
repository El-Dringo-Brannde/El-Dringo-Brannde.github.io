import React from 'react';

import { NAV_ITEMS, PROFILE } from '../../config/bio';
import { scrollToSection } from '../../utils/dom';
import { Container } from '../common/ui';

const NavBar = ({ onNavigate = scrollToSection }) => (
	<header className="no-print sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-line">
		<Container className="h-20 flex items-center justify-between gap-4">
			<button
				type="button"
				onClick={() => onNavigate('about')}
				className="flex items-center gap-1 text-xl font-extrabold tracking-tight text-ink hover:opacity-80 transition-opacity cursor-pointer shrink-0"
			>
				<span>{PROFILE.name}</span>
				<span className="w-2 h-2 rounded-full bg-brand inline-block mt-1" />
			</button>

			<nav
				aria-label="Primary Navigation"
				className="hidden md:flex items-center bg-white border border-line-strong rounded-full px-2 py-1.5 shadow-[0_1px_2px_rgba(0,0,0,0.08),0_4px_12px_rgba(0,0,0,0.05)]"
			>
				{NAV_ITEMS.map((item, idx) => (
					<React.Fragment key={item.id}>
						<button
							type="button"
							onClick={() => onNavigate(item.id)}
							className="px-4 py-1.5 rounded-full text-sm font-semibold text-ink hover:bg-surface transition-colors cursor-pointer"
						>
							{item.label}
						</button>
						{idx < NAV_ITEMS.length - 1 && (
							<span className="h-4 w-px bg-line-strong" />
						)}
					</React.Fragment>
				))}
			</nav>

			<div className="flex items-center gap-2 sm:gap-3 shrink-0">
				<button
					type="button"
					onClick={() => onNavigate('connect')}
					className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-brand to-brand-deep hover:opacity-95 shadow-sm hover:shadow-md transition-all active:scale-95 cursor-pointer"
				>
					<span>Contact</span>
				</button>
			</div>
		</Container>

		<div className="md:hidden border-t border-line px-4 py-2 flex items-center gap-2 overflow-x-auto no-scrollbar bg-white">
			{NAV_ITEMS.map(item => (
				<button
					key={item.id}
					type="button"
					onClick={() => onNavigate(item.id)}
					className="shrink-0 px-3.5 py-1.5 rounded-full text-xs font-semibold text-ink bg-surface border border-line"
				>
					{item.label}
				</button>
			))}
		</div>
	</header>
);

export default NavBar;
