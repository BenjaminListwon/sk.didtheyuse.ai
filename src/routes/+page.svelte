<script lang="ts">
	import type { PageData } from './$types';
	import { m } from '#lib/paraglide/messages.js';

	let { data }: { data: PageData } = $props();

</script>

<header class="hero">
    <h1>Tracking AI usage.<br>
        Supporting human made work.</h1>
</header>

<div class="current-stats">
    <div class="current-stats-card">
        <header>
            <h2>Video Games</h2>
        </header>

        <div class="stats">
            <p class="stat">
                <span class="stat-label">Checked</span>
                <span class="stat-value">{data.allGameCount}</span>
            </p>
            <p class="stat">
                <span class="stat-label">AI Disclosed</span>
                <span class="stat-value">{data.aiGameCount}</span>
            </p>
        </div>

        <a class="cta" href="/games">Go to Video Games</a>
    </div>

    <div class="current-stats-card">
        <header>
            <h2>What's next?</h2>
        </header>

        <div class="coming-soon">
            <p>Tabletops? Books? Blogs?</p>
            <p><strong>Help me decide!</strong></p>
            <p>After <a href="/games">Video Games</a> is fully up and running, I'll post a poll for what's next!</p>
        </div>
    </div>

    <div class="current-stats-card">
        <header>
            <h2>Support</h2>
        </header>

        <div class="coming-soon">
            <p>So far, I've managed to keep most of the site free, but if you find it helpful and want to help keep the lights on, you can <a href="https://ko-fi.com/benjaminlistwon">buy me a coffee</a>.</p>
        </div>
    </div>
</div>

<!-- <div>
    <img src="/images/human-made-solid-white.png" 
        alt="100% Human Made Content, No AI Used"
        class="human-made-badge" />
</div> -->


