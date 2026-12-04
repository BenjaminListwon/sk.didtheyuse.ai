<script lang="ts">
	import type { Path } from '$app/types';
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import { locales, localizeHref, setLocale } from '#lib/paraglide/runtime.js';
	
	
	import favicon from '#lib/assets/favicon.svg';
	import '#lib/assets/css/app.css';
	import type { LayoutProps } from './$types';
    import { m } from '#lib/paraglide/messages.js';

	let { children }: LayoutProps = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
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
		<p>{m.sound_home_marlin_ask({ link: 'https://ben.online' })}</p>
		<div>
			<button onclick={() => setLocale('en')}>en</button>
			<button onclick={() => setLocale('fr')}>fr</button>
		</div>
	</footer>
</div>





