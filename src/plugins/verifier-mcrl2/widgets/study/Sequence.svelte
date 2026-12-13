<!-- A UML sequence diagram (named.ts, uml-sequence), in its notation unaltered: a lifeline per participant, a head
     box and a dashed line down; each message an arrow from sender to receiver with its label, in order from top to
     bottom. The latest message is the accent; older ones stay, and the card scrolls to the newest. The drawing is laid out at the
     card's width, so its words are read at their own size; in a card too narrow for the lifelines it scrolls across. -->
<script module lang="ts">
  export interface Message {
    from: string;
    to: string;
    label: string;
    title?: string;
  }
</script>

<script lang="ts">
  interface Props {
    label: string;
    lifelines: readonly string[];
    messages: readonly Message[];
    /** How many of the last messages are drawn. */
    last?: number;
  }
  let { label, lifelines, messages, last = 40 }: Props = $props();

  /** The card's width: the drawing is laid out at it, one unit a pixel, so its words are read at their own size. */
  let room = $state(0);
  /** The root text scale (--text-scale): the drawing's units are that many pixels, so its words follow the text size. */
  let ts = $state(1);
  let root: HTMLDivElement | undefined = $state();
  $effect(() => {
    void room;
    if (root) ts = parseFloat(getComputedStyle(root).getPropertyValue("--text-scale")) || 1;
  });
  /** The room each lifeline needs at least, for the longest label between neighbours; narrower, the card scrolls. */
  const LEAST = 88;
  const W = $derived(Math.max(room / ts, lifelines.length * LEAST));
  const STEP = 38;
  const shown = $derived(messages.slice(-last));
  /** A head box as wide as its lifeline's share, up to a most. */
  const headW = $derived(Math.min(132, (W - 24) / Math.max(1, lifelines.length) - 12));
  const margin = $derived(Math.max(headW / 2 + 8, 40));
  const lx = (who: string) => {
    const i = Math.max(0, lifelines.indexOf(who));
    return lifelines.length === 1 ? W / 2 : margin + (i * (W - 2 * margin)) / (lifelines.length - 1);
  };
  const H = $derived(12 + shown.length * STEP + 24);
  let box: HTMLDivElement | undefined = $state();
  $effect(() => {
    void shown.length;
    if (box) box.scrollTo({ top: box.scrollHeight, behavior: "smooth" });
  });
</script>

<div class="sequence" bind:clientWidth={room} bind:this={root}>
  <!-- The heads stay in view; the messages scroll under them. -->
  <!-- Scrolled across in a card too narrow for the lifelines, so the keyboard reaches it. -->
  <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
  <div class="across" role="region" tabindex="0" aria-label="{label}: drawing">
    <svg class="heads" style:inline-size="calc({W}px * var(--text-scale, 1))" viewBox="0 0 {W} 40" aria-hidden="true">
      {#each lifelines as l (l)}
        <rect class="headbox" x={lx(l) - headW / 2} y="4" width={headW} height="30" rx="4" />
        <text class="who" x={lx(l)} y="24" text-anchor="middle">{l}</text>
      {/each}
    </svg>
    <div class="body" bind:this={box}>
      <svg style:inline-size="calc({W}px * var(--text-scale, 1))" viewBox="0 0 {W} {H}" role="img" aria-label={label}>
        {#each lifelines as l (l)}
          <line class="life" x1={lx(l)} x2={lx(l)} y1="0" y2={H - 8} />
        {/each}
        {#each shown as m, i (i)}
          {@const y = 12 + i * STEP + 22}
          {@const x1 = lx(m.from)}
          {@const x2 = lx(m.to)}
          {@const dir = Math.sign(x2 - x1) || 1}
          <g class="msg" class:latest={i === shown.length - 1}>
            <line x1={x1} x2={x2 - dir * 1} y1={y} y2={y} />
            <path class="head" d="M {x2} {y} L {x2 - dir * 9} {y - 4.5} L {x2 - dir * 9} {y + 4.5} Z" />
            <text x={(x1 + x2) / 2} y={y - 7} text-anchor="middle">{m.label}</text>
            {#if m.title}<title>{m.title}</title>{/if}
          </g>
        {/each}
      </svg>
    </div>
  </div>
</div>

<style>
  .sequence {
    display: flex;
    flex-direction: column;
    block-size: 100%;
    min-block-size: 0;
    min-inline-size: 0;
  }
  /* Where the lifelines need more than the card has, the whole drawing scrolls across, heads and messages together. */
  .across {
    flex: 1;
    min-block-size: 0;
    display: flex;
    flex-direction: column;
    overflow-x: auto;
    overflow-y: hidden;
  }
  .across:focus-visible {
    outline: var(--border-width-focus) solid var(--color-focus);
  }
  .heads {
    flex: none;
    display: block;
  }
  .body {
    flex: 1;
    min-block-size: 0;
    min-inline-size: min-content;
    overflow-y: auto;
  }
  svg {
    display: block;
    block-size: auto;
    flex: none;
  }
  text {
    font-family: var(--font-family-body);
  }
  .headbox {
    fill: var(--color-surface-raised);
    stroke: var(--color-border-strong);
    stroke-width: 1.2;
  }
  .who {
    font-size: calc(var(--font-size-sm) / var(--text-scale, 1));
    font-weight: var(--font-weight-strong);
    fill: var(--color-text);
  }
  .life {
    stroke: var(--color-border-strong);
    stroke-width: 1;
    stroke-dasharray: 3 4;
  }
  .msg line {
    stroke: var(--color-text-muted);
    stroke-width: 1.2;
  }
  .msg .head {
    fill: var(--color-text-muted);
  }
  .msg text {
    font-size: calc(var(--font-size-sm) / var(--text-scale, 1));
    fill: var(--color-text-muted);
  }
  /* The latest message is where the run is now: the accent, as the current state is in the graph and the timeline. */
  .msg.latest line {
    stroke: var(--color-accent);
    stroke-width: 1.8;
  }
  .msg.latest .head {
    fill: var(--color-accent);
  }
  .msg.latest text {
    fill: var(--color-accent);
    font-weight: var(--font-weight-strong);
  }
</style>
