<script lang="ts">
    import type { PageProps } from './$types';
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
                <p class="question">Did you use AI to make this site?</p>
                <p>
                    LOL, no. The CSS, HTML, Javascript/Typescript, and database queries are all (quite poorly) written by me. I don't even use Tailwind because I'm too stubborn.</p>
                <p>
                    <img src="/images/human-made-solid-black.png" 
                        alt="100% Human Made Content, No AI Used"
                        class="human-made-badge" />
                    That's why I have Aimee Cozza's wonderful badge in the footer. Hop over to her site, <a href="https://www.aimeecozza.com/human-made/" title="Aimee Cozza's badge page">grab a badge for your human-made site</a>, and say hi!</p>
            </li>

            <li>
                <p class="question">Are you affiliated with Steam? Itch? Etc.</p>
                <p>No. I am an indie dev working on his first game, someone who loves to play games, and most importantly, someone who believes in supporting everyone that contributes to human-made games.</p>
            </li>

            <li>
                <p class="question">I have a feature idea. How can I share it with you?</p>
                <p>Ideas are definitely welcome! For now, please send your thoughts, ideas, bug reports, etc. to <span id="content-link"></span> or send me a message on <a href="https://blacksky.community/profile/benjaminlistwon.com" title="Ben's profile on Blacksky">Blacksky</a>/<a href="https://bsky.app/profile/benjaminlistwon.com" title="Ben's profile on Bluesky">Bluesky</a>.</p>
            </li>
        </ul>
    </section>

    <section class="faq-section">
        <header>
            <h2>Contributing</h2>
        </header>
        <ul>
            <li>
                <p class="question">Can I contribute to the database?</p>
                <p>Soon! I am working on some code to allow submissions to the database. At first, I will probably moderate submissions until we can figure out how to build a trusted community of contributors together.</p>
            </li>

            <li>
                <p class="question">Can I toss my Witcher a coin?</p>
                <p>That would be amazing! I've done what I can to keep costs down, but there is some hosting involved. You can buy me a coffee (or a few) on <a href="https://ko-fi.com/benjaminlistwon" title="Ben's Ko-Fi support page">my Ko-Fi page</a>. I promise it has a good chance of being used for actual coffee to keep me at 100%!</p>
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
            <li>
                <p class="question">I've spotted an error in disclosure reporting. How can I let you know?</p>
                <p>Sometimes a game might disclose after I checked, or maybe I missed something. Maybe the developer walked AI use back. I'll eventually get a form up to handle correction requests or re-checks soon, but in the meantime, send me a not at <span id="content-link"></span> or send me a message on <a href="https://blacksky.community/profile/benjaminlistwon.com" title="Ben's profile on Blacksky">Blacksky</a>/<a href="https://bsky.app/profile/benjaminlistwon.com" title="Ben's profile on Bluesky">Bluesky</a>.</p>
            </li>
        </ul>

    </section>

</article>