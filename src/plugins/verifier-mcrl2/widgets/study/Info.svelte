<!-- The explanation behind an (i): a quiet button, the icon set's info, that shows a short text under it, so that a card or a
     view keeps at most one line of its own and the rest waits a click away. <Info label="About the hubs">…</Info>.
     Whether the text is shown is this component's own state: a click, Enter or Space on the button shows and hides it,
     Escape hides it and gives the focus back to the button, and a press outside it or the focus leaving it hides it. The
     button has its name for screen readers and on hover, says whether the text is shown (aria-expanded) and points at it;
     the text, once shown, is a note named like the button. Its colours, sizes and motion are the theme's custom properties,
     so it follows light and dark in the UI and in a view's frame alike. One of the widget set. -->
<script lang="ts">
  import type { Snippet } from "svelte";
  import InfoIcon from "@lucide/svelte/icons/info";

  interface Props {
    /** The button's name for screen readers and on hover, and the note's: "About the hubs". */
    label: string;
    /** The explanation. */
    children: Snippet;
    /** The edge of the button the text lines up with: "end" (the default) for a button at the right of a header. */
    align?: "start" | "end";
  }
  let { label, children, align = "end" }: Props = $props();
  const id = $props.id();

  let open = $state(false);
  let root: HTMLElement | undefined = $state();
  let button: HTMLButtonElement | undefined = $state();

  const hide = (refocus: boolean) => {
    open = false;
    if (refocus) button?.focus();
  };
  const onKey = (ev: KeyboardEvent) => {
    if (ev.key !== "Escape" || !open) return;
    ev.preventDefault();
    ev.stopPropagation();
    hide(true);
  };
  const onFocusOut = (ev: FocusEvent) => {
    if (open && root && !root.contains(ev.relatedTarget as Node | null) && ev.relatedTarget !== null) hide(false);
  };
  const onWindowPointer = (ev: PointerEvent) => {
    if (open && root && !root.contains(ev.target as Node)) hide(false);
  };
</script>

<svelte:window onpointerdown={onWindowPointer} />

<!-- svelte-ignore a11y_no_static_element_interactions -->
<span class="info" bind:this={root} onkeydown={onKey} onfocusout={onFocusOut}>
  <button
    type="button"
    class="trigger"
    bind:this={button}
    aria-label={label}
    aria-expanded={open}
    aria-controls={open ? `${id}-text` : undefined}
    title={label}
    onclick={() => (open = !open)}
  >
    <InfoIcon class="glyph" aria-hidden="true" />
  </button>
  {#if open}
    <div class="panel" class:start={align === "start"} id="{id}-text" role="note" aria-label={label}>
      {@render children()}
    </div>
  {/if}
</span>

<style>
  .info {
    position: relative;
    display: inline-flex;
  }
  .trigger {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-block-size: var(--size-target);
    min-inline-size: var(--size-target);
    padding: var(--space-none);
    color: var(--color-text-muted);
    background: none;
    border: none;
    border-radius: var(--radius-sm);
    cursor: pointer;
    transition: color var(--motion-duration-fast) var(--motion-easing-standard);
  }
  .trigger:hover,
  .trigger[aria-expanded="true"] {
    color: var(--color-accent);
  }
  .trigger:focus-visible {
    outline: var(--border-width-focus) solid var(--color-focus);
    outline-offset: calc(-1 * var(--border-width-thin));
  }
  .info :global(.glyph) {
    inline-size: var(--font-size-md);
    block-size: var(--font-size-md);
    stroke-width: 1.5;
  }
  .panel {
    position: absolute;
    z-index: 20;
    inset-block-start: 100%;
    inset-inline-end: 0;
    display: flex;
    flex-direction: column;
    gap: var(--space-xs);
    margin: var(--space-xs) 0 0;
    padding: var(--space-sm) var(--space-md);
    inline-size: max-content;
    min-inline-size: var(--size-dropdown-width);
    max-inline-size: min(calc(3 * var(--size-dropdown-width)), 80vw);
    max-block-size: 60dvh;
    overflow: auto;
    font-size: var(--font-size-sm);
    font-weight: var(--font-weight-regular);
    color: var(--color-text);
    text-align: start;
    white-space: normal;
    background: var(--color-surface-raised);
    border: var(--border-width-thin) solid var(--color-border-soft);
    border-radius: var(--radius-md);
    box-shadow: var(--shadow-overlay);
    animation: shown var(--motion-duration-fast) var(--motion-easing-standard);
  }
  .panel.start {
    inset-inline-end: auto;
    inset-inline-start: 0;
  }
  .panel :global(p) {
    margin: 0;
  }
  @keyframes shown {
    from {
      opacity: 0;
    }
    to {
      opacity: 1;
    }
  }
  @media (pointer: coarse) {
    .trigger {
      min-block-size: var(--size-touch);
      min-inline-size: var(--size-touch);
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .trigger {
      transition: none;
    }
    .panel {
      animation: none;
    }
  }
</style>
