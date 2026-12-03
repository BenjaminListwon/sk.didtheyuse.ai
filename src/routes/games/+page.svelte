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


	const handleSort = (el: HTMLElement) => {
		let siblings = el.parentElement?.children;
		console.log(siblings);
		if (siblings) {
			for (let i=0; i<siblings.length; i++) {
				siblings[i].classList.remove('toggle-selected');
			};
		}
		el.classList.add('toggle-selected');
	}

</script>

<header>
	<h1>Video Games</h1>
	<p>Focused on games available from Steam, itch, and other independent platforms. <a href="#">More info</a></p>
</header>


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
				onclick={ () => { sortOrder='ascending'; handleSort(this); } }>Ascending</button>
			<button class="toggle-right"
				onclick={ () => { sortOrder='descending'; handleSort(this); } }>Descending</button>
		</div>
	</div>

</form>

<div class="card-wrapper">
{#each derivedData as game (game.game.id)}
	<div class="card card-video-game">

		<div class="card-image" 
			style="background-image: url({game.game.key_image_url})"></div>

		<div class="card-content">
			<h2>{game.game.title}</h2>
			<p>Last Checked: 
				<time datetime={game.game_disclosure?.date_checked!.toISOString()}>
					{formatDate(game.game_disclosure?.date_checked!)}
				</time>
			</p>
		</div>

		<div class="card-ai-stats">
			{#if game.game_disclosure?.disclosed == true}
			<p class="card-ai-disclosed">🚨 AI Disclosed</p>
			{:else if game.game_disclosure?.disclosed == undefined}
			<p class="card-ai-reported">⚠️ AI Reported</p>
			{:else}
			<p class="card-no-disclosures">🆗 No Known Disclosures</p>
			{/if}
		</div>

	</div>
{/each}
</div>




<p><a href="/games/create">Create New Entry</a></p>