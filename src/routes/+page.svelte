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
</div>



    <p>I started this little project to help people identify the games that have disclosed AI usage, but your support and ideas have made me realize we can expand that vision to all creative spaces. Thanks for your support!</p>

