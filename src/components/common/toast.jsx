import React from 'react';
import { Check } from 'lucide-react';

const Toast = ({ message }) => {
	if (!message) return null;

	return (
		<div className="no-print fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2 px-5 py-3 rounded-full bg-[#222222] text-white text-sm font-semibold shadow-xl">
			<Check className="w-4 h-4 text-[#FF5A5F]" />
			<span>{message}</span>
		</div>
	);
};

export default Toast;
