export function scrollToSection(id) {
	const el = document.getElementById(id);
	if (el) {
		el.scrollIntoView({ behavior: 'smooth', block: 'start' });
	}
}

export function copyTextToClipboard(text) {
	if (navigator.clipboard && navigator.clipboard.writeText) {
		return navigator.clipboard.writeText(text);
	}
	const el = document.createElement('textarea');
	el.value = text;
	el.style.position = 'fixed';
	el.style.opacity = '0';
	document.body.appendChild(el);
	el.select();
	const copied = document.execCommand('copy');
	document.body.removeChild(el);
	if (!copied) {
		return Promise.reject(new Error('Copy command failed'));
	}
	return Promise.resolve();
}
