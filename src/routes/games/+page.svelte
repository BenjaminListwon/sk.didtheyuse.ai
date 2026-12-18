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
	let sortOrder = $state('descending');
	let search = $state('');
	let filterAi = $state('all');

	let derivedData = $derived.by(() => {

		let filtered;

		if (search && search != '') {
			filtered = data.videoGames.filter((item) => {
				const matchesSearch = item.vg_game.title
					.toLowerCase()
					.includes(search.toLowerCase());
				return matchesSearch;
			});
		} else {
			filtered = structuredClone(data.videoGames);
		}


		if (filterAi == 'no_ai') {
			filtered = filtered.filter((item) => {
				const matchesSearch = item.vg_game?.has_disclosure == false;
				return matchesSearch;
			});
		} else if (filterAi == 'yes_ai') {
			filtered = filtered.filter((item) => {
				const matchesSearch = item.vg_game?.has_disclosure == true;
				return matchesSearch;
			});
		}

		return filtered.toSorted((a, b) => {
			let comparison = 0;
			if (sortBy === 'title') {
				comparison = a.vg_game.title.localeCompare(b.vg_game.title);
			}
			// } else if (sortBy === 'date_checked') {
			// 	comparison = a.vg_disclosure!.date_checked!.getTime() - b.vg_disclosure!.date_checked!.getTime();
			// }
			return sortOrder === 'ascending' ? comparison : -comparison;
		});
	});


	const handleSortChange = (el: EventTarget | null) => {
		try {
			let siblings = el!.parentElement?.children;
			if (siblings) {
				for (let i=0; i<siblings.length; i++) {
					siblings[i].classList.remove('toggle-selected');
				};
			}
			el!.classList.add('toggle-selected');
		} catch (error) {
			console.log('Toggle failed');
		}
		
	};




</script>

<header>
	<h1>{m.least_sunny_manatee_bask()}</h1>
	<p>{m.loved_active_eel_peel()}</p>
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
				onclickcapture={ (e) => { sortOrder='ascending'; handleSortChange(e.target); } }>{m.teal_super_worm_harbor()}</button>
			<button class="toggle-right"
				onclickcapture={ (e) => { sortOrder='descending'; handleSortChange(e.target); } }>{m.mean_muddy_peacock_approve()}</button>
		</div>
	</div>

	<div>
		<label for="filter_ai">{m.brave_chunky_frog_hunt()}</label>
		<select id="filter_ai" name="filter_ai" bind:value={filterAi}>
			<option value="all">{m.slimy_chunky_gadfly_pick()}</option>
			<option value="no_ai">{m.top_north_hyena_compose()}</option>
			<option value="yes_ai">{m.kind_bland_opossum_cheer()}</option>
		</select>
	</div>

	<div>
		<label for="search">{m.lucky_these_tapir_bend()}</label>
		<input type="text" id="search" name="search" bind:value={search}>
	</div>

</form>

<div class="card-wrapper">
{#each derivedData as game (game.vg_game.id)}
	<div class="card card-video-game">

		<div class="card-image" 
			style="background-image: url({game.vg_game.image_url})"></div>

		<div class="card-content">
			<h2><a class="card-link" href="/games/{game.vg_game.id}" title={game.vg_game.title}>{game.vg_game.title}</a></h2>
			<!-- <p>{m.few_fresh_trout_roam()} 
				<time datetime={game.vg_disclosure?.date_checked!.toISOString()}>
					{formatDate(game.vg_disclosure?.date_checked!)}
				</time>
			</p> -->
		</div>

		{#if game.vg_game?.has_disclosure == true}
		<div class="card-ai-stats card-ai-disclosed">
			<p>{m.royal_such_bat_forgive()}</p>
		</div>
		{:else if game.vg_game?.has_reporting == true}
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
