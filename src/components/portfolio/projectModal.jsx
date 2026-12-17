import React, { useEffect, useState, useRef } from 'react';
import { X } from 'lucide-react';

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
				className="bg-white w-full max-w-2xl rounded-3xl shadow-2xl border border-[#EBEBEB] overflow-hidden max-h-[90vh] flex flex-col"
				style={{
					opacity: isVisible ? 1 : 0,
					transform: isVisible
						? 'translateY(0) scale(1)'
						: 'translateY(8px) scale(0.97)',
					transition: `opacity ${TRANSITION_MS}ms cubic-bezier(0.16, 1, 0.3, 1), transform ${TRANSITION_MS}ms cubic-bezier(0.16, 1, 0.3, 1)`
				}}
				onClick={e => e.stopPropagation()}
			>
				<div className="px-6 py-4 border-b border-[#EBEBEB] flex items-center justify-between">
					<div className="flex items-center gap-2">
						<span className="text-xs font-bold uppercase tracking-wider text-[#FF5A5F]">
							{renderedProject.category}
						</span>
						<span className="text-[#DDDDDD]">·</span>
						<span className="text-xs font-semibold text-[#717171]">
							{renderedProject.org} ({renderedProject.period})
						</span>
					</div>
					<button
						type="button"
						onClick={onClose}
						className="p-2 rounded-full hover:bg-[#F7F7F7] text-[#222222] transition-colors cursor-pointer"
						aria-label="Close modal"
					>
						<X className="w-5 h-5" />
					</button>
				</div>

				<div className="p-6 sm:p-8 overflow-y-auto space-y-6">
					<div className="flex flex-wrap items-start justify-between gap-3">
						<h3 className="text-2xl font-extrabold text-[#222222] leading-tight">
							{renderedProject.title}
						</h3>
						<span className="px-3.5 py-1.5 rounded-full bg-[#FFF0F1] text-[#FF5A5F] text-xs font-extrabold shrink-0">
							{renderedProject.metric}
						</span>
					</div>

					<p className="text-base text-[#717171] leading-relaxed">
						{renderedProject.summary}
					</p>

					<div className="p-5 rounded-2xl bg-[#F7F7F7] border border-[#EBEBEB] space-y-3">
						<h4 className="text-xs font-extrabold uppercase tracking-wider text-[#222222]">
							Key Outcomes &amp; Architecture
						</h4>
						<ul className="space-y-2.5 text-sm text-[#222222]">
							{renderedProject.highlights.map((item, i) => (
								<li key={i} className="flex items-start gap-2.5">
									<span className="w-1.5 h-1.5 rounded-full bg-[#FF5A5F] mt-2 shrink-0" />
									<span className="leading-relaxed">
										{item}
									</span>
								</li>
							))}
						</ul>
					</div>

					<div>
						<h4 className="text-xs font-extrabold uppercase tracking-wider text-[#717171] mb-2.5">
							Technologies &amp; Scope
						</h4>
						<div className="flex flex-wrap gap-2">
							{renderedProject.tags.map(tag => (
								<span
									key={tag}
									className="px-3 py-1.5 rounded-full bg-[#F7F7F7] border border-[#EBEBEB] text-xs font-semibold text-[#222222]"
								>
									{tag}
								</span>
							))}
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default ProjectModal;
