import React from 'react';

export const Container = ({
	as: Tag = 'div',
	className = '',
	children,
	...props
}) => (
	<Tag
		className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 ${className}`.trim()}
		{...props}
	>
		{children}
	</Tag>
);

export const SectionHeading = ({ children, className = '' }) => (
	<h2
		className={`text-2xl sm:text-3xl font-extrabold tracking-tight text-ink ${className}`.trim()}
	>
		{children}
	</h2>
);

export const BulletList = ({ items, className = '' }) => (
	<ul className={`space-y-2.5 text-sm ${className}`.trim()}>
		{items.map((item, idx) => (
			<li key={idx} className="flex items-start gap-2.5">
				<span className="w-1.5 h-1.5 rounded-full bg-brand mt-2 shrink-0" />
				<span className="leading-relaxed">
					{typeof item === 'string' ? (
						item
					) : (
						<>
							<strong className="text-ink">{item.label}</strong>{' '}
							{item.text}
						</>
					)}
				</span>
			</li>
		))}
	</ul>
);

const TAG_VARIANTS = {
	card: 'px-2.5 py-1 rounded-md bg-surface text-[11px] font-semibold text-muted',
	pill: 'px-3 py-1.5 rounded-full bg-surface border border-line text-xs font-semibold text-ink',
	stack: 'px-4 py-2 rounded-full bg-white border border-line-strong text-sm font-semibold text-ink shadow-xs hover:border-brand hover:text-brand transition-colors'
};

export const TagList = ({ tags, variant = 'card', className = '' }) => (
	<div className={`flex flex-wrap ${className}`.trim()}>
		{tags.map(tag => (
			<span key={tag} className={TAG_VARIANTS[variant]}>
				{tag}
			</span>
		))}
	</div>
);
