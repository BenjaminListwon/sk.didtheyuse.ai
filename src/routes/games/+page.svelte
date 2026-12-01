<script lang="ts">
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();

	import GameCard from '#lib/components/game_card.svelte'
</script>

<p><a href="/games/create">Create New Entry</a></p>

<h2>Games List</h2>
<ul>
	{#each data.games as game (game.id)}
		<li>{game.title}</li>
	{/each}
</ul>

<GameCard />
