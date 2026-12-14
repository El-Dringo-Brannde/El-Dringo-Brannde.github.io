import React from 'react';
import { Printer } from 'lucide-react';

import { NAV_ITEMS, PROFILE } from '../../config/bio';
import { scrollToSection } from '../../utils/dom';

const NavBar = ({ onNavigate = scrollToSection }) => (
	<header className="no-print sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#EBEBEB]">
		<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
			<button
				type="button"
				onClick={() => onNavigate('about')}
				className="flex items-center gap-1 text-xl font-extrabold tracking-tight text-[#222222] hover:opacity-80 transition-opacity cursor-pointer shrink-0"
			>
				<span>{PROFILE.wordmark}</span>
				<span className="w-2 h-2 rounded-full bg-[#FF5A5F] inline-block mt-1" />
			</button>

			<nav
				aria-label="Primary Navigation"
				className="hidden md:flex items-center bg-white border border-[#DDDDDD] rounded-full px-2 py-1.5 shadow-[0_1px_2px_rgba(0,0,0,0.08),0_4px_12px_rgba(0,0,0,0.05)]"
			>
				{NAV_ITEMS.map((item, idx) => (
					<React.Fragment key={item.id}>
						<button
							type="button"
							onClick={() => onNavigate(item.id)}
							className="px-4 py-1.5 rounded-full text-sm font-semibold text-[#222222] hover:bg-[#F7F7F7] transition-colors cursor-pointer"
						>
							{item.label}
						</button>
						{idx < NAV_ITEMS.length - 1 && (
							<span className="h-4 w-px bg-[#DDDDDD]" />
						)}
					</React.Fragment>
				))}
			</nav>

			<div className="flex items-center gap-2 sm:gap-3 shrink-0">
				<button
					type="button"
					onClick={() => window.print()}
					className="hidden sm:inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-semibold text-[#222222] hover:bg-[#F7F7F7] transition-colors cursor-pointer"
				>
					<Printer className="w-4 h-4 text-[#717171]" />
					<span>Print / PDF</span>
				</button>
				<button
					type="button"
					onClick={() => onNavigate('connect')}
					className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-[#FF5A5F] to-[#E31C5F] hover:opacity-95 shadow-sm hover:shadow-md transition-all active:scale-95 cursor-pointer"
				>
					<span>Contact</span>
				</button>
			</div>
		</div>

		<div className="md:hidden border-t border-[#EBEBEB] px-4 py-2 flex items-center gap-2 overflow-x-auto no-scrollbar bg-white">
			{NAV_ITEMS.map(item => (
				<button
					key={item.id}
					type="button"
					onClick={() => onNavigate(item.id)}
					className="shrink-0 px-3.5 py-1.5 rounded-full text-xs font-semibold text-[#222222] bg-[#F7F7F7] border border-[#EBEBEB]"
				>
					{item.label}
				</button>
			))}
		</div>
	</header>
);

export default NavBar;
