<!-- A button. Variants change only its colours; every size and colour is a token. -->
<script lang="ts">
  import type { Snippet } from "svelte";
  import type { HTMLButtonAttributes } from "svelte/elements";

  interface Props extends HTMLButtonAttributes {
    variant?: "primary" | "secondary" | "ghost" | "danger";
    /** "compact" is a shorter control for dense lists under a fine pointer (a mouse or pen); a finger always gets the touch size. */
    density?: "comfortable" | "compact";
    /** Makes the button a toggle: whether it is on. Drawn with the accent, said to screen readers as pressed. */
    pressed?: boolean;
    children: Snippet;
  }

  let { variant = "secondary", density = "comfortable", pressed, type = "button", children, ...rest }: Props = $props();
</script>

<button class="button {variant}" class:compact={density === "compact"} aria-pressed={pressed} {type} {...rest}>{@render children()}</button>

<style>
  .button {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: var(--space-sm);
    min-height: var(--size-control);
    max-inline-size: 100%;
    padding: var(--space-xs) var(--space-lg);
    overflow-wrap: anywhere;
    text-align: center;
    border: var(--border-width-thin) solid var(--color-border-strong);
    border-radius: var(--radius-sm);
    background: var(--color-surface);
    color: var(--color-text);
    font: inherit;
    font-size: var(--font-size-md);
    font-weight: var(--font-weight-strong);
    cursor: pointer;
    transition: background-color var(--motion-duration-fast) var(--motion-easing-standard);
  }
  .button:hover:not(:disabled) {
    background: var(--color-surface-sunken);
  }
  .button:focus-visible {
    outline: var(--border-width-focus) solid var(--color-focus);
    outline-offset: var(--border-width-focus);
  }
  .button:disabled {
    color: var(--color-text-muted);
    cursor: not-allowed;
  }
  .button[aria-pressed="true"]:not(.primary) {
    border-color: var(--color-accent);
    color: var(--color-accent);
  }
  /* A fine pointer can aim at a smaller control: dense lists use it. A coarse pointer keeps the touch size. */
  @media (pointer: fine) {
    .compact {
      min-height: var(--size-compact);
      padding: var(--space-xs) var(--space-md);
    }
  }
  .primary {
    border-color: var(--color-accent);
    background: var(--color-accent);
    color: var(--color-on-accent);
  }
  .primary:hover:not(:disabled) {
    background: var(--color-accent-hover);
  }
  .ghost {
    border-color: transparent;
    background: transparent;
  }
  .danger {
    border-color: var(--color-danger);
    color: var(--color-danger);
  }
</style>
