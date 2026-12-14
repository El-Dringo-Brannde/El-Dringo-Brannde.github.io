import React, { useState } from 'react';
import { Copy, Check, ExternalLink, FileDown, Mail } from 'lucide-react';

import { CONTACT_INFO } from '../../config/bio';
import { copyTextToClipboard } from '../../utils/dom';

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

	return (
		<aside id="connect" className="lg:col-span-4 lg:sticky lg:top-28">
			<div className="bg-white rounded-2xl border border-[#DDDDDD] shadow-[0_6px_16px_rgba(0,0,0,0.12)] p-6">
				<div className="mb-5">
					<h3 className="text-xl font-extrabold text-[#222222]">
						{CONTACT_INFO.heading}
					</h3>
					<p className="text-sm text-[#717171] mt-1">
						{CONTACT_INFO.description}
					</p>
				</div>

				<div className="rounded-xl border border-[#DDDDDD] divide-y divide-[#DDDDDD] overflow-hidden mb-5">
					<div className="p-3.5 flex items-center justify-between gap-2 bg-white hover:bg-[#F7F7F7]/60 transition-colors">
						<div className="min-w-0">
							<div className="text-[10px] font-extrabold uppercase tracking-wider text-[#222222]">
								Email
							</div>
							<div className="text-sm text-[#717171] truncate">
								{CONTACT_INFO.email}
							</div>
						</div>
						<button
							type="button"
							onClick={() =>
								handleCopy(CONTACT_INFO.email, 'email', 'Email')
							}
							className="no-print p-2 rounded-lg hover:bg-[#EBEBEB] text-[#717171] hover:text-[#222222] transition-colors shrink-0 cursor-pointer"
							title="Copy Email"
						>
							{copiedField === 'email' ? (
								<Check className="w-4 h-4 text-[#FF5A5F]" />
							) : (
								<Copy className="w-4 h-4" />
							)}
						</button>
					</div>

					<div className="p-3.5 flex items-center justify-between gap-2 bg-white hover:bg-[#F7F7F7]/60 transition-colors">
						<div className="min-w-0">
							<div className="text-[10px] font-extrabold uppercase tracking-wider text-[#222222]">
								Phone
							</div>
							<div className="text-sm text-[#717171]">
								{CONTACT_INFO.phone}
							</div>
						</div>
						<button
							type="button"
							onClick={() =>
								handleCopy(CONTACT_INFO.phone, 'phone', 'Phone')
							}
							className="no-print p-2 rounded-lg hover:bg-[#EBEBEB] text-[#717171] hover:text-[#222222] transition-colors shrink-0 cursor-pointer"
							title="Copy Phone"
						>
							{copiedField === 'phone' ? (
								<Check className="w-4 h-4 text-[#FF5A5F]" />
							) : (
								<Copy className="w-4 h-4" />
							)}
						</button>
					</div>

					<a
						href={CONTACT_INFO.portfolioUrl}
						target="_blank"
						rel="noopener noreferrer"
						className="p-3.5 flex items-center justify-between gap-2 bg-white hover:bg-[#F7F7F7]/60 transition-colors"
					>
						<div className="min-w-0">
							<div className="text-[10px] font-extrabold uppercase tracking-wider text-[#222222]">
								Portfolio
							</div>
							<div className="text-sm text-[#717171] truncate">
								{CONTACT_INFO.portfolioDisplay}
							</div>
						</div>
						<ExternalLink className="w-4 h-4 text-[#717171] shrink-0 mr-1" />
					</a>
				</div>

				<div className="no-print space-y-3">
					<button
						type="button"
						onClick={() => window.print()}
						className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-[#FF5A5F] to-[#E31C5F] text-white font-bold text-sm hover:opacity-95 shadow-sm hover:shadow-md transition-all active:scale-[0.98] flex items-center justify-center gap-2 cursor-pointer"
					>
						<FileDown className="w-4 h-4" />
						<span>Download / Print Resume</span>
					</button>
					<a
						href={`mailto:${CONTACT_INFO.email}?subject=${CONTACT_INFO.emailSubject}`}
						className="w-full py-3 px-4 rounded-xl border border-[#222222] text-[#222222] font-bold text-sm hover:bg-[#F7F7F7] transition-colors flex items-center justify-center gap-2"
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
