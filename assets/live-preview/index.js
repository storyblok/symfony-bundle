/**
 * Entry of public/storyblok-live-preview.js, the browser part of the
 * Storyblok Visual Editor integration. Rendered by the Twig function
 * storyblok_js_bridge_scripts(). Rebuild it with "npm run build".
 */
import { onStoryblokEditorEvent } from '@storyblok/live-preview';

export * from '@storyblok/live-preview';

/**
 * Reloads the page when the story is saved or published in the Visual
 * Editor.
 *
 * Outside the Visual Editor, it does nothing.
 *
 * @returns {() => void} stops listening to the Visual Editor
 */
export function startStoryblokPreview() {
    return onStoryblokEditorEvent(() => {});
}
