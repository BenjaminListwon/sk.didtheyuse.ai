<script lang="ts">
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();

	const formatter = new Intl.DateTimeFormat('en-US', {
		dateStyle: 'medium',
		timeStyle: 'short'
	});

	const formatDate = (ts: string) => {
		
		return formatter.format(new Date(ts));
	}
</script>

<p><a href="/games/create">Create New Entry</a></p>

<h2>Games List</h2>



<table class="magic games ">
    <thead>
        <tr>
            <th>&nbsp;</th>
            <th>Title</th>
            <th>AI Disclosed?</th>
			<th>Date Checked</th>
        </tr>
    </thead>
    <tbody>

		{#each data.games as game (game.game.id)}
        <tr>
            <td class="game_key" style="background-image: url({game.game.key_image_url})">&nbsp;</td>
            <td data-label="Title">{game.game.title}</td>
			{#if game.game_disclosure?.disclosed}
	            <td data-label="AI Disclosed?" data-value="true"><span>Yes</span></td>
			{:else}
			<td data-label="AI Disclosed?" data-value="false"><span>No</span></td>
			{/if}
			<td data-label="Date Checked">
				<time datetime={game.game_disclosure?.date_checked}>{formatDate(game.game_disclosure?.date_checked)}</time>
			</td>
        </tr>
		{/each}

    </tbody>
</table>