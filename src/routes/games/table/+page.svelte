<script lang="ts">
    import type { PageProps } from './$types';

    let { data }: PageProps = $props();
</script>

<table class="magic games">
    <thead>
        <tr>
            <th>&nbsp;</th>
            <th>Title</th>
            <th>AI Disclosed?</th>
        </tr>
    </thead>
    <tbody>
        <tr>
            <td class="game_key">&nbsp;</td>
            <td data-label="Title">Light of Atlantis</td>
            <td data-label="AI Disclosed?" data-value="false"><span>No</span></td>
        </tr>
        <tr>
            <td class="game_key">&nbsp;</td>
            <td data-label="Title">Starship Crafter</td>
            <td data-label="AI Disclosed?" data-value="true"><span>Yes</span></td>
        </tr>
    </tbody>
</table>