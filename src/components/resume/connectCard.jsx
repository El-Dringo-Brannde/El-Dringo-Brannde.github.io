import React, { useState } from 'react';
import { Copy, Check, ExternalLink, Mail } from 'lucide-react';

import { CONTACT_INFO } from '../../config/bio';
import { copyTextToClipboard } from '../../utils/dom';

const formatDisplayUrl = url => url.replace(/^https?:\/\/(www\.)?|\/$/g, '');

const COPYABLE_FIELDS = [
	{ key: 'email', label: 'Email', value: CONTACT_INFO.email },
	{ key: 'phone', label: 'Phone', value: CONTACT_INFO.phone }
];

const LINK_FIELDS = [
	{ key: 'linkedin', label: 'LinkedIn', href: CONTACT_INFO.linkedinUrl },
	{ key: 'portfolio', label: 'Portfolio', href: CONTACT_INFO.portfolioUrl }
];

const ROW_CLASS =
	'p-3.5 flex items-center justify-between gap-2 bg-white hover:bg-surface/60 transition-colors';

const ConnectCard = ({ onToast }) => {
	const [copiedField, setCopiedField] = useState(null);

	const handleCopy = async (text, fieldKey, label) => {
		try {
			await copyTextToClipboard(text);
			setCopiedField(fieldKey);
			if (onToast) onToast(`${label} copied!`);
			setTimeout(() => setCopiedField(null), 1800);
		} catch {
			if (onToast) onToast(`Unable to copy ${label}`);
		}
	};

	const mailtoHref = `mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent(
		CONTACT_INFO.emailSubject
	)}`;

	return (
		<aside id="connect" className="lg:col-span-4 lg:sticky lg:top-28">
			<div className="bg-white rounded-2xl border border-line-strong shadow-[0_6px_16px_rgba(0,0,0,0.12)] p-6">
				<div className="mb-5">
					<h3 className="text-xl font-extrabold text-ink">
						{CONTACT_INFO.heading}
					</h3>
					<p className="text-sm text-muted mt-1">
						{CONTACT_INFO.description}
					</p>
				</div>

				<div className="rounded-xl border border-line-strong divide-y divide-line-strong overflow-hidden mb-5">
					{COPYABLE_FIELDS.map(({ key, label, value }) => (
						<div key={key} className={ROW_CLASS}>
							<div className="min-w-0">
								<div className="text-[10px] font-extrabold uppercase tracking-wider text-ink">
									{label}
								</div>
								<div className="text-sm text-muted truncate">
									{value}
								</div>
							</div>
							<button
								type="button"
								onClick={() => handleCopy(value, key, label)}
								className="no-print p-2 rounded-lg hover:bg-line text-muted hover:text-ink transition-colors shrink-0 cursor-pointer"
								title={`Copy ${label}`}
							>
								{copiedField === key ? (
									<Check className="w-4 h-4 text-brand" />
								) : (
									<Copy className="w-4 h-4" />
								)}
							</button>
						</div>
					))}

					{LINK_FIELDS.map(({ key, label, href }) => (
						<a
							key={key}
							href={href}
							target="_blank"
							rel="noopener noreferrer"
							className={ROW_CLASS}
						>
							<div className="min-w-0">
								<div className="text-[10px] font-extrabold uppercase tracking-wider text-ink">
									{label}
								</div>
								<div className="text-sm text-muted truncate">
									{formatDisplayUrl(href)}
								</div>
							</div>
							<ExternalLink className="w-4 h-4 text-muted shrink-0 mr-1" />
						</a>
					))}
				</div>

				<div className="no-print">
					<a
						href={mailtoHref}
						className="w-full py-3 px-4 rounded-xl border border-ink text-ink font-bold text-sm hover:bg-surface transition-colors flex items-center justify-center gap-2"
					>
						<Mail className="w-4 h-4" />
						<span>Send an Email</span>
					</a>
				</div>
			</div>
		</aside>
	);
};

export default ConnectCard;
