/**
 * Entry of public/storyblok-live-preview.js, the browser part of the
 * Storyblok Visual Editor integration. Rendered by the Twig function
 * storyblok_js_bridge_scripts(). Rebuild it with "npm run build".
 */
import { createLivePreviewHandler, onStoryblokEditorEvent } from '@storyblok/live-preview';

export * from '@storyblok/live-preview';

/**
 * Reloads the page when the story is saved or published in the Visual
 * Editor. With livePreview, also re-renders the page on the server on each
 * "input" event and morphs the new <body> into the page.
 *
 * Outside the Visual Editor, it does nothing.
 *
 * @param {{ livePreview?: boolean, debounceMs?: number }} options
 * @returns {() => void} stops listening to the Visual Editor
 */
export function startStoryblokPreview({ livePreview = false, debounceMs } = {}) {
    const handler = livePreview
        ? createLivePreviewHandler({
            currentRoot: () => document.body,
            update: async ({ story, signal }) => {
                const response = await fetch(window.location.href, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ story }),
                    signal,
                });

                if (!response.ok) {
                    throw new Error(`[Storyblok] Failed to render the live preview: ${response.status} ${response.statusText}`);
                }

                return new DOMParser().parseFromString(await response.text(), 'text/html').body;
            },
            debounceMs,
            // Keep attributes changed in the browser, such as an open <details>.
            morph: { preserveElementAttributes: true },
        })
        : undefined;

    const stopListening = onStoryblokEditorEvent((story) => {
        void handler?.handle({ action: 'input', story });
    });

    return () => {
        stopListening();
        handler?.dispose();
    };
}
