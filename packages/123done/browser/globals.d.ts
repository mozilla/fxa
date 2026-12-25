// jQuery 1.x comes from static/components, and no types for it are installed.
declare const $: any;

// The page scripts share these through the window.
declare let loggedInState: any;
declare var loggedInEmail: string | null;
declare var loggedInSubscriptions: string[];
declare const State: { save(): void; load(): void; merge(): void };
interface Window {
  State: typeof State;
}
