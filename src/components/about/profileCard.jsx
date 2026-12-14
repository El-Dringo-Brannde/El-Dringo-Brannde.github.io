import React, { useState, useRef } from 'react';
import {
	Camera,
	ZoomIn,
	MoveVertical,
	ShieldCheck,
	SlidersHorizontal,
	RotateCcw
} from 'lucide-react';

import { PROFILE } from '../../config/bio';

const ProfileCard = ({ onToast }) => {
	const [photoUrl, setPhotoUrl] = useState(null);
	const [photoZoom, setPhotoZoom] = useState(1.2);
	const [photoPosY, setPhotoPosY] = useState(35);
	const [showCropControls, setShowCropControls] = useState(false);
	const fileInputRef = useRef(null);

	const handlePhotoUpload = e => {
		const file = e.target.files && e.target.files[0];
		if (!file) return;
		const reader = new FileReader();
		reader.onload = event => {
			setPhotoUrl(event.target.result);
			setPhotoZoom(1.25);
			setPhotoPosY(35);
			setShowCropControls(true);
			if (onToast) {
				onToast('Photo loaded — adjust zoom & vertical crop below');
			}
		};
		reader.readAsDataURL(file);
	};

	const resetPhoto = () => {
		setPhotoUrl(null);
		setShowCropControls(false);
		setPhotoZoom(1.2);
		setPhotoPosY(35);
		if (fileInputRef.current) fileInputRef.current.value = '';
	};

	const openFilePicker = () => {
		if (fileInputRef.current) fileInputRef.current.click();
	};

	return (
		<div className="bg-white rounded-3xl border border-[#EBEBEB] shadow-[0_6px_20px_rgba(0,0,0,0.08)] p-6 sm:p-8">
			<div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
				<div className="sm:col-span-7 flex flex-col items-center text-center">
					<div className="relative group">
						<button
							type="button"
							onClick={openFilePicker}
							className="relative w-28 h-28 rounded-full p-1 bg-gradient-to-tr from-[#FF5A5F] to-[#E31C5F] shadow-md cursor-pointer block focus:outline-none"
							title="Upload your headshot"
						>
							<div className="w-full h-full rounded-full bg-[#F7F7F7] overflow-hidden flex items-center justify-center relative">
								{photoUrl ? (
									<img
										src={photoUrl}
										alt={PROFILE.name}
										className="w-full h-full object-cover transition-transform duration-150"
										style={{
											objectPosition: `50% ${photoPosY}%`,
											transform: `scale(${photoZoom})`,
											transformOrigin: `50% ${photoPosY}%`
										}}
									/>
								) : (
									<span className="text-2xl font-extrabold tracking-tight text-[#222222]">
										{PROFILE.initials}
									</span>
								)}

								<div className="no-print absolute inset-0 bg-[#222222]/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center text-white text-[11px] font-semibold px-2">
									<Camera className="w-4 h-4 mb-1" />
									<span>
										{photoUrl
											? 'Change Photo'
											: 'Upload Photo'}
									</span>
								</div>
							</div>
						</button>

						<div className="absolute bottom-1 right-1 w-8 h-8 rounded-full bg-[#FF5A5F] text-white flex items-center justify-center border-2 border-white shadow-sm pointer-events-none">
							<ShieldCheck className="w-4 h-4" />
						</div>

						<input
							ref={fileInputRef}
							type="file"
							accept="image/*"
							onChange={handlePhotoUpload}
							className="hidden"
						/>
					</div>

					<h2 className="mt-4 text-2xl font-extrabold text-[#222222] tracking-tight">
						{PROFILE.name}
					</h2>
					<p className="text-xs font-semibold text-[#717171] mt-1">
						{PROFILE.roleSummary}
					</p>

					<div className="no-print mt-3 flex items-center gap-2">
						<button
							type="button"
							onClick={openFilePicker}
							className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#717171] hover:text-[#222222] transition-colors cursor-pointer"
						>
							<Camera className="w-3.5 h-3.5" />
							<span>{photoUrl ? 'Replace' : 'Upload Photo'}</span>
						</button>
						{photoUrl && (
							<>
								<span className="text-[#DDDDDD]">·</span>
								<button
									type="button"
									onClick={() => setShowCropControls(v => !v)}
									className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#FF5A5F] hover:opacity-80 transition-opacity cursor-pointer"
								>
									<SlidersHorizontal className="w-3.5 h-3.5" />
									<span>
										{showCropControls
											? 'Hide Crop'
											: 'Adjust Crop'}
									</span>
								</button>
							</>
						)}
					</div>
				</div>

				<div className="sm:col-span-5 grid grid-cols-2 sm:grid-cols-1 gap-3 sm:gap-0 sm:border-l border-t sm:border-t-0 border-[#EBEBEB] pt-5 sm:pt-0 sm:pl-6 sm:divide-y sm:divide-[#EBEBEB]">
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
								<div className="text-xl font-extrabold text-[#222222] leading-none">
									{stat.value}
								</div>
								<div className="text-[11px] font-semibold text-[#717171] mt-1">
									{stat.label}
								</div>
							</div>
						);
					})}
				</div>
			</div>

			{photoUrl && showCropControls && (
				<div className="no-print mt-5 pt-4 border-t border-[#EBEBEB] space-y-3">
					<div className="flex items-center justify-between">
						<span className="text-xs font-bold text-[#222222]">
							Adjust Headshot Framing
						</span>
						<button
							type="button"
							onClick={resetPhoto}
							className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#717171] hover:text-[#FF5A5F] cursor-pointer"
						>
							<RotateCcw className="w-3 h-3" />
							<span>Remove Photo</span>
						</button>
					</div>
					<div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
						<label className="block">
							<span className="flex items-center gap-1.5 text-[11px] font-semibold text-[#717171] mb-1">
								<ZoomIn className="w-3.5 h-3.5 text-[#FF5A5F]" />
								Zoom ({photoZoom.toFixed(2)}x)
							</span>
							<input
								type="range"
								min="1"
								max="3"
								step="0.05"
								value={photoZoom}
								onChange={e =>
									setPhotoZoom(parseFloat(e.target.value))
								}
								className="w-full accent-[#FF5A5F] cursor-pointer"
							/>
						</label>
						<label className="block">
							<span className="flex items-center gap-1.5 text-[11px] font-semibold text-[#717171] mb-1">
								<MoveVertical className="w-3.5 h-3.5 text-[#FF5A5F]" />
								Vertical Crop ({photoPosY}%)
							</span>
							<input
								type="range"
								min="0"
								max="100"
								step="1"
								value={photoPosY}
								onChange={e =>
									setPhotoPosY(parseInt(e.target.value, 10))
								}
								className="w-full accent-[#FF5A5F] cursor-pointer"
							/>
						</label>
					</div>
				</div>
			)}
		</div>
	);
};

export default ProfileCard;
