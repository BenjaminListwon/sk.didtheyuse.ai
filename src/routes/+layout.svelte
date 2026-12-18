<script lang="ts">
	import favicon from '#lib/assets/favicon.svg';
	import '#lib/assets/css/app.css';
	import type { LayoutProps } from './$types';

	import { dev, browser  } from '$app/env';
	import { afterNavigate } from '$app/navigation';

	import SiteHeader from '#lib/components/SiteHeader.svelte';
	import SiteFooter from '#lib/components/SiteFooter.svelte';

	let { children }: LayoutProps = $props();

	afterNavigate(() => {
    	if (!browser || !window._paq) return;

		setTimeout(() => {
			window._paq.push(['setCustomUrl', window.location.href]);
			window._paq.push(['setDocumentTitle', document.title]);
			window._paq.push(['trackPageView']);
		}, 0);
	});
</script>

<svelte:head>
	<link rel="icon" href={favicon} />

	{#if browser && !dev}
	<!-- Matomo -->
	<script>
	var _paq = window._paq = window._paq || [];
	/* tracker methods like "setCustomDimension" should be called before "trackPageView" */
	_paq.push(["setDoNotTrack", true]);
	_paq.push(["disableCookies"]);
	_paq.push(['trackPageView']);
	_paq.push(['enableLinkTracking']);
	(function() {
		var u="https://benjaminlistwon.matomo.cloud/";
		_paq.push(['setTrackerUrl', u+'matomo.php']);
		_paq.push(['setSiteId', '3']);
		var d=document, g=d.createElement('script'), s=d.getElementsByTagName('script')[0];
		g.async=true; g.src='https://cdn.matomo.cloud/benjaminlistwon.matomo.cloud/matomo.js'; s.parentNode.insertBefore(g,s);
	})();
	</script>
	<noscript><p><img referrerpolicy="no-referrer-when-downgrade" src="https://benjaminlistwon.matomo.cloud/matomo.php?idsite=3&amp;rec=1" style="border:0;" alt="" /></p></noscript>
	<!-- End Matomo Code -->
	{/if}
</svelte:head>

<SiteHeader />

<div class="content-wrapper">
	<main>
		{@render children()}
	</main>

	<SiteFooter />
</div>
