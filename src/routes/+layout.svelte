<script lang="ts">
	// import type { Path } from '$app/types';
	// import { resolve } from '$app/paths';
	// import { page } from '$app/state';
	import { setLocale } from '#lib/paraglide/runtime.js';
	
	
	import favicon from '#lib/assets/favicon.svg';
	import '#lib/assets/css/app.css';
	import type { LayoutProps } from './$types';
	import { ParaglideMessage } from "@inlang/paraglide-js-svelte";
    import { m } from '#lib/paraglide/messages.js';
	import { dev, browser  } from '$app/environment';
	import { afterNavigate } from '$app/navigation';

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

<div class="navigation-wrapper">
	<nav>
		<div class="site-title"><a href="/">Did They Use <span>AI</span>?</a></div>
		<div class="site-menu">
			<ul>
				<li><a href="/about">About</a></li>
				<li><a href="/faq">FAQ</a></li>
			</ul>
		</div>
	</nav>
</div>

<div class="content-wrapper">
	<main>
		{@render children()}
	</main>

	<footer>
		<div>
			<div>
				<h4>Categories</h4>
				<ul>
					<li><a href="/games">Video Games</a></li>
				</ul>
			</div>
			<div>
				<h4>Other Pages</h4>
				<ul>
					<li><a href="/about">About</a></li>
					<li><a href="/faq">FAQ</a></li>
				</ul>
			</div>
			<div>
				<p>
					This site is not affiliated with Steam, Valve, Itch, or any other platform. Steam and the Steam logo are trademarks of Valve Corporation. All other trademarks are property of their respective owners.
				</p>
				<p>
					<img src="/images/human-made-solid-white.png" 
						alt="100% Human Made Content, No AI Used"
						class="human-made-badge" />
					<ParaglideMessage message={m.sound_home_marlin_ask} inputs={{}}>
					{#snippet link({ children, options })}
						<a href={options.to}>
						{@render children?.()}
						</a>
					{/snippet}
					</ParaglideMessage>


				</p>
					
				<!-- <div>
					<button onclick={() => setLocale('en')}>en</button>
					<button onclick={() => setLocale('fr')}>fr</button>
				</div> -->
			</div>
		</div>
	</footer>
</div>
