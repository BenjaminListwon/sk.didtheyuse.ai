<script lang="ts">
	import type { PageData } from './$types';
	import { m } from '#lib/paraglide/messages.js';

	let { data }: { data: PageData } = $props();

	const formatter = new Intl.DateTimeFormat('en-US', {
		dateStyle: 'medium',
		timeStyle: 'short'
	});

	const formatDate = (ts: string | Date) => {
		if (typeof(ts) == 'string') {
			ts = new Date(ts);
		} 
		return formatter.format(ts);
	}

	const formatForSort = (ts: string) => {
		return formatter.format(new Date(ts));
	}

	let sortBy = $state('date_checked');
	let sortOrder = $state('ascending');

	let derivedData = $derived.by(() => {

		// Always clone/filter into a new array so we never mutate `data.items` directly

		// const filtered = data.items.filter((item) => {
		// 	const matchesSearch = item.name
		// 		.toLowerCase()
		// 		.includes(searchQuery.toLowerCase());
		// 	const matchesCategory =
		// 		selectedCategory === 'all' || item.category === selectedCategory;

		// 	return matchesSearch && matchesCategory;
		// });

		const filtered = structuredClone(data.games);


		return filtered.toSorted((a, b) => {
			let comparison = 0;
			if (sortBy === 'title') {
				comparison = a.game.title.localeCompare(b.game.title);
			} else if (sortBy === 'date_checked') {
				comparison = a.game_disclosure!.date_checked!.getTime() - b.game_disclosure!.date_checked!.getTime();
			}
			return sortOrder === 'ascending' ? comparison : -comparison;
		});
	});




</script>

<svelte:head>
<!-- <script src="/js/searchable.min.js"></script>
<script src="/js/sortable.min.js"></script>
<link href="/css/searchable.css" rel="stylesheet" />
<link href="/css/sortable.css" rel="stylesheet" /> -->
</svelte:head>

<header>
	<h1>Video Games</h1>
	<p>Focused on games available from Steam, itch, and other independent platforms. <a href="#">More info</a></p>
</header>
<!-- 
<input bind:value={sortBy} />
<input bind:value={sortOrder} /> -->

<form action="" class="search-and-sort">

	<div>
		<label for="sort_by">{m.label__sort_by()}</label>
		<select id="sort_by" name="sort_by" bind:value={sortBy}>
			<option value="date_checked">Date Checked</option>
			<option value="title">Title</option>
		</select>
	</div>

	<div>
		<label for="sort_order">{m.label__sort_order()}</label>
		<div class="toggle-container">
			<button class="toggle-left toggle-selected" 
				onclick={ () => { sortOrder='ascending'; } }>Ascending</button>
			<button class="toggle-right"
				onclick={ () => { sortOrder='descending';} }>Descending</button>
		</div>
	</div>

</form>


<table class="magic games searchable sortable asc sticky">
    <!-- <thead>
        <tr>
            <th class="no-sort">&nbsp;</th>
            <th>Title</th>
            <th>AI Disclosed?</th>
			<th aria-sort="descending">Date Checked</th>
        </tr>
    </thead> -->
    <tbody>

		{#each derivedData as game (game.game.id)}
        <tr>
            <td class="game-key" 
				style="background-image: url({game.game.key_image_url})"
				data-value="">
				&nbsp;
			</td>

            <td data-label="Title"
				data-value="{game.game.title}">
				{game.game.title}
			</td>

			{#if game.game_disclosure?.disclosed}
	            <td data-label="AI Disclosed?" 
					data-value="true">
					<span>Yes</span>
				</td>
			{:else}
				<td data-label="AI Disclosed?" 
					data-value="false">
					<span>No</span>
				</td>
			{/if}

			<td data-label="Date Checked" 
				data-value={new Date(game.game_disclosure?.date_checked!).getTime()}>
				<time datetime={game.game_disclosure?.date_checked!.toISOString()}>
					{formatDate(game.game_disclosure?.date_checked!)}
				</time>
			</td>
        </tr>
		{/each}

    </tbody>
</table>




<p><a href="/games/create">Create New Entry</a></p>