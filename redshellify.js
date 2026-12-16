const SELECTORS = [
	'ytd-thumbnail yt-image',
'yt-thumbnail-view-model .ytThumbnailViewModelImage',
'yt-thumbnail-view-model yt-image',
'.ytp-videowall-still-image'
].join(', ');

const EXCLUDED = [
	'ytd-video-preview',
'#inline-preview-player',
'ytd-reel-item-renderer',
'ytm-shorts-lockup-view-model',
'ytm-shorts-lockup-view-model-v2'
].join(', ');

function injectStyles() {
	if (document.getElementById('redshellify-style')) return;
	const style = document.createElement('style');
	style.id = 'redshellify-style';
	style.textContent = `
	.redshellify-overlay {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		object-fit: cover;
		pointer-events: none;
		z-index: 1;
		transition: opacity 0.15s ease;
	}

	ytd-thumbnail:hover .redshellify-overlay,
	yt-thumbnail-view-model:hover .redshellify-overlay,
	ytd-playlist-panel-video-renderer:hover .redshellify-overlay,
	yt-lockup-view-model:hover .redshellify-overlay,
	#inline-preview-player .redshellify-overlay,
	ytd-video-preview .redshellify-overlay {
		opacity: 0 !important;
	}
	`;
	(document.head || document.documentElement).appendChild(style);
}

function applyRedshell() {
	injectStyles();

	document.querySelectorAll(SELECTORS).forEach(el => {
		if (el.dataset.redshellified) return;
		if (el.closest(EXCLUDED)) return;

		el.dataset.redshellified = 'true';

		if (getComputedStyle(el).position === 'static') {
			el.style.position = 'relative';
		}

		const img = document.createElement('img');
		img.src = chrome.runtime.getURL('shell.png');
		img.className = 'redshellify-overlay';

		el.appendChild(img);
	});
}

applyRedshell();

const observer = new MutationObserver(applyRedshell);
observer.observe(document.body || document.documentElement, {
	subtree: true,
	childList: true
});
