<script lang="ts">
    import type { PageProps } from './$types';
    export const prerender = true;

    let { data }: PageProps = $props();
</script>



<article>
    <header>
        <h1>FAQ</h1>
    </header>

    <section class="faq-section">
        <header>
            <h2>General Questions</h2>
        </header>

        <ul>
            <li>
                <p class="question">Are you affiliated with Steam? Itch? Etc.</p>
                <p>No. I am an indie dev working on his first game, someone who loves to play games, and most importantly, someone who believes in supporting everyone that contributes to human-made games.</p>
            </li>
            
            <li>
                <p class="question">Can I contribute to the database?</p>
                <p>Soon! I am working on some code to allow submissions to the database. At first, I will probably moderate submissions until we can figure out how to build a trusted community of contributors together.</p>
            </li>

            <li>
                <p class="question">I have a feature idea. How can I share it with you?</p>
                <p>Ideas are definitely welcome! For now, please send your thoughts, ideas, bug reports, etc. to <span id="content-link"></span> or send me a message on <a href="https://blacksky.community/profile/benjaminlistwon.com">Blacksky</a>/<a href="https://bsky.app/profile/benjaminlistwon.com">Bluesky</a>.</p>
            </li>

            <li>
                <p class="question">Can I contribute in other ways?</p>
                <p>I do need help localizing the site into other languages. If you are fluent in another language, get in touch at the email above and we'll talk about how to help. Thank you in advance! 🙏</p>
            </li>
        </ul>
    </section>



    <section class="faq-section">
        <header>
            <h2>Video Game Disclosures</h2>
        </header>

        <ul>
            <li>
                <p class="question">How do you determine AI usage in a game?</p>
                <p>I do not make or claim any independent determiniation of AI usage in the games I check on. All the information shown on the site is gathered from:</p>
                <ul>
                    <li>Developer AI disclosure on Steam, Itch, or the respective platform of distribution</li>
                    <li>Developer including freeform AI statements in the game description</li>
                    <li>Other developer provided dicslosures (noted here in the "notes" field)</li>
                </ul>
            </li>
            <li>
                <p class="question">Does "No Known Disclosures" (etc) mean no AI was used?</p>
                <p>No. This simply means that no disclosure was made by the developer as to the use of AI in their game. It is still possible AI was used and not disclosed.</p>
            </li>
        </ul>

    </section>

</article>