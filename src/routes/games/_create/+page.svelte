<script lang="ts">
	import { enhance } from '$app/forms';
	import type { ActionData } from './$types';

	let { form }: { form: ActionData } = $props();
</script>

<form method="POST" use:enhance>
    <fieldset>
        <legend>Game Info</legend>
        
        <div>
            <label>
                <span>Title</span>
                <input name="title" type="text" value={form?.title ?? ''} required />
            </label>
        </div>

        <div>
            <label>
                <span>Key Image URL (?)</span>
                <input name="key_image_url" type="url" value={form?.key_image_url ?? ''} />
            </label>
        </div>
        
    </fieldset>

    <fieldset>
        <legend>Disclosure Info</legend>

        <div>
            <label>
                <span>URL Checked (Steam, etc)</span>
                <input name="url" type="url" value={form?.url ?? ''} required />
            </label>
        </div>

        <div>
            <label>
                <span>URL Type</span>
                <select name="url_type">
                    <option value="">Select One</option>
                    <option value="steam">Steam</option>
                    <option value="itch">Itch</option>
                    <option value="other">Other</option>
                </select>
            </label>
        </div>

        <div>
            <label>
                <span>Disclosed AI?</span>
                <input type="radio" name="disclosed" value="false" defaultChecked /> No <br/>
                <input type="radio" name="disclosed" value="true" /> Yes <br/>
            </label>
        </div>

        <div>
            <label>
                <span>Disclosure Text</span>
                <textarea name="disclosure_text">{form?.disclosure_text ?? ''}</textarea>
            </label>
        </div>

        <div>
            <label>
                <span>Extra Info</span>
                <textarea name="notes">{form?.notes ?? ''}</textarea>
            </label>
        </div>
    </fieldset>

    
	<button type="submit">Create Game Entry</button>
</form>

{#if form?.error}
	<p style="color: red;">{form.error}</p>
{/if}

{#if form?.success}
	<p style="color: green;">Created game entry for: {form.game.title}</p>
{/if}
