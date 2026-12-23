import React, { useEffect, useState, useRef } from 'react';
import { X } from 'lucide-react';

import { BulletList, TagList } from '../common/ui';

const TRANSITION_MS = 220;

const ProjectModal = ({ project, onClose }) => {
	const [renderedProject, setRenderedProject] = useState(project);
	const [isVisible, setIsVisible] = useState(false);
	const closeTimerRef = useRef(null);

	useEffect(() => {
		if (closeTimerRef.current) {
			clearTimeout(closeTimerRef.current);
			closeTimerRef.current = null;
		}

		if (project) {
			setRenderedProject(project);
			let rafInner = 0;
			const rafOuter = requestAnimationFrame(() => {
				rafInner = requestAnimationFrame(() => setIsVisible(true));
			});
			return () => {
				cancelAnimationFrame(rafOuter);
				if (rafInner) cancelAnimationFrame(rafInner);
			};
		}

		setIsVisible(false);
		closeTimerRef.current = setTimeout(() => {
			setRenderedProject(null);
			closeTimerRef.current = null;
		}, TRANSITION_MS);

		return () => {
			if (closeTimerRef.current) {
				clearTimeout(closeTimerRef.current);
				closeTimerRef.current = null;
			}
		};
	}, [project]);

	useEffect(() => {
		if (!project) return undefined;
		const handleKeyDown = e => {
			if (e.key === 'Escape') {
				onClose();
			}
		};
		window.addEventListener('keydown', handleKeyDown);
		return () => window.removeEventListener('keydown', handleKeyDown);
	}, [project, onClose]);

	if (!renderedProject) return null;

	return (
		<div
			role="dialog"
			aria-modal="true"
			className={`no-print fixed inset-0 z-50 flex items-center justify-center p-4 ${
				isVisible ? 'pointer-events-auto' : 'pointer-events-none'
			}`}
			style={{
				backgroundColor: isVisible
					? 'rgba(17, 17, 17, 0.35)'
					: 'rgba(17, 17, 17, 0)',
				backdropFilter: isVisible ? 'blur(12px)' : 'blur(0px)',
				WebkitBackdropFilter: isVisible ? 'blur(12px)' : 'blur(0px)',
				opacity: isVisible ? 1 : 0,
				transition: `opacity ${TRANSITION_MS}ms ease, background-color ${TRANSITION_MS}ms ease, backdrop-filter ${TRANSITION_MS}ms ease, -webkit-backdrop-filter ${TRANSITION_MS}ms ease`
			}}
			onClick={onClose}
		>
			<div
				className="bg-white w-full max-w-2xl rounded-3xl shadow-2xl border border-line overflow-hidden max-h-[90vh] flex flex-col"
				style={{
					opacity: isVisible ? 1 : 0,
					transform: isVisible
						? 'translateY(0) scale(1)'
						: 'translateY(8px) scale(0.97)',
					transition: `opacity ${TRANSITION_MS}ms cubic-bezier(0.16, 1, 0.3, 1), transform ${TRANSITION_MS}ms cubic-bezier(0.16, 1, 0.3, 1)`
				}}
				onClick={e => e.stopPropagation()}
			>
				<div className="px-6 py-4 border-b border-line flex items-center justify-between">
					<div className="flex items-center gap-2">
						<span className="text-xs font-bold uppercase tracking-wider text-brand">
							{renderedProject.category}
						</span>
						<span className="text-line-strong">·</span>
						<span className="text-xs font-semibold text-muted">
							{renderedProject.org} ({renderedProject.period})
						</span>
					</div>
					<button
						type="button"
						onClick={onClose}
						className="p-2 rounded-full hover:bg-surface text-ink transition-colors cursor-pointer"
						aria-label="Close modal"
					>
						<X className="w-5 h-5" />
					</button>
				</div>

				<div className="p-6 sm:p-8 overflow-y-auto space-y-6">
					<div className="flex flex-wrap items-start justify-between gap-3">
						<h3 className="text-2xl font-extrabold text-ink leading-tight">
							{renderedProject.title}
						</h3>
						<span className="px-3.5 py-1.5 rounded-full bg-brand-soft text-brand text-xs font-extrabold shrink-0">
							{renderedProject.metric}
						</span>
					</div>

					<p className="text-base text-muted leading-relaxed">
						{renderedProject.summary}
					</p>

					<div className="p-5 rounded-2xl bg-surface border border-line space-y-3">
						<h4 className="text-xs font-extrabold uppercase tracking-wider text-ink">
							Key Outcomes &amp; Architecture
						</h4>
						<BulletList
							items={renderedProject.highlights}
							className="text-ink"
						/>
					</div>

					<div>
						<h4 className="text-xs font-extrabold uppercase tracking-wider text-muted mb-2.5">
							Technologies &amp; Scope
						</h4>
						<TagList
							tags={renderedProject.tags}
							variant="pill"
							className="gap-2"
						/>
					</div>
				</div>
			</div>
		</div>
	);
};

export default ProjectModal;
