<script lang="ts">
	import type { PageData } from './$types';
	import { m } from '#lib/paraglide/messages.js';
	import { goto } from '$app/navigation';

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
	};

	const handleCardTap = (id: string) => {
		goto(`/games/${id}`);
	}

</script>

<header>
	<h1>{m.least_sunny_manatee_bask()}</h1>
	<p>{m.loved_active_eel_peel()} <a href="#">More info</a></p>
</header>


<form action="" class="search-and-sort">

	<div>
		<label for="sort_by">{m.smug_tense_haddock_pause()}</label>
		<select id="sort_by" name="sort_by" bind:value={sortBy}>
			<option value="date_checked">{m.equal_hour_hare_expand()}</option>
			<option value="title">{m.late_bright_bulldog_intend()}</option>
		</select>
	</div>

	<div>
		<label for="sort_order">{m.least_nimble_jellyfish_pull()}</label>
		<div class="toggle-container">
			<button class="toggle-left toggle-selected" 
				onclick={ () => { sortOrder='ascending'; handleSort(this); } }>{m.teal_super_worm_harbor()}</button>
			<button class="toggle-right"
				onclick={ () => { sortOrder='descending'; handleSort(this); } }>{m.mean_muddy_peacock_approve()}</button>
		</div>
	</div>

</form>

<div class="card-wrapper">
{#each derivedData as game (game.game.id)}
	<div class="card card-video-game">

		<div class="card-image" 
			style="background-image: url({game.game.key_image_url})"></div>

		<div class="card-content">
			<h2><a class="card-link" href="/games/{game.game.id}" title={game.game.title}>{game.game.title}</a></h2>
			<p>{m.few_fresh_trout_roam()} 
				<time datetime={game.game_disclosure?.date_checked!.toISOString()}>
					{formatDate(game.game_disclosure?.date_checked!)}
				</time>
			</p>
		</div>

		{#if game.game_disclosure?.disclosed == true}
		<div class="card-ai-stats card-ai-disclosed">
			<p>{m.royal_such_bat_forgive()}</p>
		</div>
		{:else if game.game_disclosure?.disclosed == undefined}
		<div class="card-ai-stats card-ai-reported">
			<p>{m.dry_smart_puma_catch()}</p>
		</div>
		{:else}
		<div class="card-ai-stats card-no-disclosures">
			<p>{m.grand_just_elk_fulfill()}</p>
		</div>
		{/if}

	</div>
{/each}
</div>
