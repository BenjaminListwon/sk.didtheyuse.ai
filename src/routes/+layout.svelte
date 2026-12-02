<script lang="ts">
	import type { Path } from '$app/types';
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import { locales, localizeHref } from '#lib/paraglide/runtime.js';
	import favicon from '#lib/assets/favicon.svg';
	import '#lib/assets/css/app.css';
	import type { LayoutProps } from './$types';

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
		<p>This site was (hastily) made by <a href="https://ben.online" rel="nofollow" target="_blank">Ben</a> in 2026.</p>
		<p style="">
			{#each locales as locale (locale)}
				<a
					href={resolve(localizeHref(page.url.pathname, { locale }) as Path)}
				>{locale}</a>&nbsp;
			{/each}
		</p>
	</footer>
</div>


