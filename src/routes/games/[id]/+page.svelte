<script lang="ts">
    import { m } from '#lib/paraglide/messages.js';
    import type { PageProps } from './$types';

    let { data }: PageProps = $props();

    const game = $derived(data.videoGame.vg_info);
    const game_disclosure = $derived(data.videoGame.vg_disclosure);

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

</script>


<p class="return-link">
    <a href="/games" title={m.watery_wise_tern_startle()}>{m.fit_main_panda_mop()}</a>
</p>

<article class="details-wrapper">
    <header class="details-header">
        <div class="details-header-image">
            <img src={game.key_image_url} 
                alt="Game artwork from the source">
        </div>
        <div class="details-header-text">
            <h1>{game.title}</h1>

            {#if game_disclosure?.disclosed == true}
            <div class="card-ai-stats card-ai-disclosed">
                <p>{m.royal_such_bat_forgive()}</p>
            </div>
            {:else if game_disclosure?.disclosed == undefined}
            <div class="card-ai-stats card-ai-reported">
                <p>{m.dry_smart_puma_catch()}</p>
            </div>
            {:else}
            <div class="card-ai-stats card-no-disclosures">
                <p>{m.grand_just_elk_fulfill()}</p>
            </div>
            {/if}
        </div>
    </header>

    <section class="details-info">
        <header>
            <h2>Disclosure Details</h2>
        </header>

        <table>
            <tbody>
                <tr>
                    <td>Last Checked</td>
                    <td>
                        <time datetime={game_disclosure?.date_checked!.toISOString()}>
                            {formatDate(game_disclosure?.date_checked!)}
                        </time>
                    </td>
                </tr>
                <tr>
                    <td>URL Checked</td>
                    <td><a href={game_disclosure?.url} 
                        title="Platform page link" 
                        style="text-transform: capitalize;"
                        rel="nofollow">{game_disclosure?.url_type} page</a></td>
                </tr>
                <tr>
                    <td>Disclosed AI?</td>
                    <td>{game_disclosure?.disclosed ? "Yes" : "No"}</td>
                </tr>
                <tr>
                    <td>Disclosure Text</td>
                    <td>{game_disclosure?.disclosure_text ? game_disclosure?.disclosure_text : "None recorded"}</td>
                </tr>
                <tr>
                    <td>Additional Notes</td>
                    <td>{game_disclosure?.notes ? game_disclosure?.notes : "None recorded"}</td>
                </tr>
            </tbody>
        </table>
    </section>
</article>