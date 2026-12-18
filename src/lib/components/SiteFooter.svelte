<script lang="ts">
import { ParaglideMessage } from "@inlang/paraglide-js-svelte";
import { m } from '#lib/paraglide/messages.js';
</script>


<footer>
    <div>
        <div>
            <h4>Categories</h4>
            <ul>
                <li><a href="/games">Video Games</a></li>
            </ul>
        </div>
        <div>
            <h4>Other Pages</h4>
            <ul>
                <li><a href="/about">About</a></li>
                <li><a href="/faq">FAQ</a></li>
            </ul>
        </div>
        <div>
            <p>
                This site is not affiliated with Steam, Valve, Itch, or any other platform. Steam and the Steam logo are trademarks of Valve Corporation. All other trademarks are property of their respective owners.
            </p>
            <p>
                <img src="/images/human-made-solid-white.png" 
                    alt="100% Human Made Content, No AI Used"
                    class="human-made-badge" />
                <ParaglideMessage message={m.sound_home_marlin_ask} inputs={{}}>
                {#snippet link({ children, options })}
                    <a href={options.to}>
                    {@render children?.()}
                    </a>
                {/snippet}
                </ParaglideMessage>


            </p>
                
            <!-- <div>
                <button onclick={() => setLocale('en')}>en</button>
                <button onclick={() => setLocale('fr')}>fr</button>
            </div> -->
        </div>
    </div>
</footer>