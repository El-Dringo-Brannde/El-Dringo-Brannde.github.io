import React from 'react';
import { ShieldCheck } from 'lucide-react';

import { HOBBIES, PROFILE } from '../../config/bio';

const initials = PROFILE.name
	.split(/\s+/)
	.map(part => part[0])
	.join('')
	.toUpperCase();

const ProfileCard = () => (
	<div className="bg-white rounded-3xl border border-line shadow-[0_6px_20px_rgba(0,0,0,0.08)] p-6 sm:p-8">
		<div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
			<div className="sm:col-span-7 flex flex-col items-center text-center">
				<div className="relative">
					<div className="relative w-28 h-28 rounded-full p-1 bg-gradient-to-tr from-brand to-brand-deep shadow-md">
						<div className="w-full h-full rounded-full bg-surface overflow-hidden flex items-center justify-center">
							{PROFILE.headshot ? (
								<img
									src={PROFILE.headshot}
									alt={PROFILE.name}
									className="w-full h-full object-cover"
								/>
							) : (
								<span className="text-2xl font-extrabold tracking-tight text-ink">
									{initials}
								</span>
							)}
						</div>
					</div>
				</div>

				<h2 className="mt-4 text-2xl font-extrabold text-ink tracking-tight">
					{PROFILE.name}
				</h2>
				<p className="text-xs font-semibold text-muted mt-1">
					{PROFILE.roleSummary}
				</p>
			</div>

			<div className="sm:col-span-5 grid grid-cols-2 sm:grid-cols-1 gap-3 sm:gap-0 sm:border-l border-t sm:border-t-0 border-line pt-5 sm:pt-0 sm:pl-6 sm:divide-y sm:divide-line">
				{PROFILE.stats.map((stat, idx) => {
					const paddingClass =
						idx === 0
							? 'sm:pb-2.5'
							: idx === PROFILE.stats.length - 1
								? 'sm:pt-2.5'
								: 'sm:py-2.5';
					return (
						<div
							key={stat.label}
							className={`${paddingClass} text-center sm:text-left`}
						>
							<div className="text-xl font-extrabold text-ink leading-none">
								{stat.value}
							</div>
							<div className="text-[11px] font-semibold text-muted mt-1">
								{stat.label}
							</div>
						</div>
					);
				})}
			</div>
		</div>

		<div className="mt-6 pt-5 border-t border-line">
			<p className="text-[11px] font-bold uppercase tracking-wider text-muted mb-2.5">
				Outside of Work
			</p>
			<div className="flex flex-wrap gap-2">
				{HOBBIES.map(({ label, icon: Icon }) => (
					<span
						key={label}
						className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface border border-line text-xs font-semibold text-ink"
					>
						<Icon className="w-3.5 h-3.5 text-brand shrink-0" />
						<span>{label}</span>
					</span>
				))}
			</div>
		</div>
	</div>
);

export default ProfileCard;
