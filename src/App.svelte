<script lang="ts">
  import { IntlMessageFormat } from 'intl-messageformat';
  import { onDestroy } from 'svelte';
  import type { MemoryGameOptions } from './index';
  import MemoryCard from './MemoryCard.svelte';
  import { symbols } from './symbols';
  import { getMessage } from './locales';
  import type en from '../locales/en.json';

  let { locale: initialLocale = 'en', translations }: MemoryGameOptions = $props();
  /* svelte-ignore state_referenced_locally */
  let locale = $state(initialLocale);

  export function setLocale(newLocale: string): void {
    locale = newLocale;
  }

  function t(key: keyof typeof en, values?: Record<string, string | number>): string {
    const msg = translations?.[key] ?? getMessage(locale, key);
    if (!values) return msg;
    try {
      return new IntlMessageFormat(msg, locale).format(values) as string;
    } catch {
      return msg;
    }
  }

  type CardSymbol = (typeof symbols)[number];

  let cards = $state<CardSymbol[]>([]);
  let moves = $state(0);
  let isShuffling = $state(false);
  let matchedCards = $state.raw(new Set<number>());
  let openedCards = $state.raw(new Set<number>());

  const totalCards = symbols.length * 2;
  let matches = $derived(matchedCards.size);
  let isGameWon = $derived(matches === totalCards);
  let shuffleTimer: ReturnType<typeof setTimeout>;
  let matchTimer: ReturnType<typeof setTimeout>;

  onDestroy(() => {
    clearTimeout(shuffleTimer);
    clearTimeout(matchTimer);
  });

  function shuffleCards<T>(arr: T[]): T[] {
    return [...arr].sort(() => Math.random() - 0.5);
  }

  function resetGame() {
    clearTimeout(shuffleTimer);
    clearTimeout(matchTimer);
    isShuffling = true;
    moves = 0;
    matchedCards = new Set();
    openedCards = new Set();

    shuffleTimer = setTimeout(() => {
      cards = shuffleCards([...symbols, ...symbols]);
      isShuffling = false;
    }, 500);
  }

  function openCard(index: number) {
    if (openedCards.has(index) || matchedCards.has(index) || openedCards.size >= 2) return;
    openedCards = new Set([...openedCards, index]);
    moves += 1;
    if (openedCards.size === 2) {
      matchTimer = setTimeout(checkMatch, 1000);
    }
  }

  function checkMatch() {
    const [firstIndex, secondIndex] = [...openedCards];
    if (cards[firstIndex].name === cards[secondIndex].name) {
      matchedCards = new Set([...matchedCards, firstIndex, secondIndex]);
    }
    openedCards = new Set();
  }

  function getStatus(index: number): 'opened' | 'matched' | 'closed' {
    if (matchedCards.has(index)) return 'matched';
    if (openedCards.has(index)) return 'opened';
    return 'closed';
  }

  resetGame();
</script>

<div class="memory_container">
  <div class="game-info">
    <div>{t('moves')}{moves}</div>
    <div>{t('matches')}{matches} / {totalCards}</div>
  </div>

  <div class="board">
    {#each cards as card, index}
      <MemoryCard
        image={card.image}
        status={getStatus(index)}
        disabled={isShuffling || openedCards.size === 2}
        onclick={() => openCard(index)}
      />
    {/each}
  </div>

  <button onclick={resetGame}>{t('new_game')}</button>

  {#if isGameWon}
    <div class="win-message">
      {t('congratulations', { moves })}
    </div>
  {/if}
</div>

<style lang="scss">
  .memory_container {
    width: 100%;
    text-align: center;

    .game-info {
      margin-bottom: 20px;
      display: flex;
      justify-content: space-between;
      padding: 0 10px;

      div {
        font-size: 1.2rem;
        font-weight: bold;
        color: #34495e;
      }
    }

    .board {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      grid-gap: 15px;
      margin: 0 auto;
    }

    button {
      margin-top: 20px;
      padding: 5px 10px;
      background-color: #3498db;
      color: white;
      border: none;
      border-radius: 4px;
      font-size: 1rem;
      cursor: pointer;
      transition: background-color 0.3s;
      height: auto !important;

      &:hover {
        background-color: #2980b9;
      }
    }

    .win-message {
      margin-top: 20px;
      font-size: 1.5rem;
      color: #27ae60;
      font-weight: bold;
    }

    @media (max-width: 600px) {
      .board {
        grid-template-columns: repeat(3, 1fr);
      }

      :global(.card) {
        height: 100px;
      }
    }
  }
</style>
