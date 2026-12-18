import { useColorScheme } from 'react-native';

// Egyhelyre gyűjtöttük a Tailwind osztályokat, hogy ne kelljen minden komponensben külön-külön megadni őket.

// global.css helyett itt vannak a Tailwind osztályok.



type ClassValue = string | false | null | undefined;

// Osztálylistákat fűz össze, a hamis/üres értékeket kihagyja.
// Használat: cx(ui.chip, selected ? ui.chipActive : ui.chipIdle)
// Ha selected igaz, akkor a chipActive osztályt adja hozzá, különben a chipIdle-t. Ha bármelyik érték hamis, null vagy undefined, azt kihagyja.
export const cx = (...parts: ClassValue[]): string =>
    parts.filter(Boolean).join(' ');

// A placeholder színe prop, nem osztály, ezért itt van megadva.
const placeholder = { light: '#8c4f0d', dark: '#f2b573' } as const;

export const usePlaceholderColor = (): string =>
    useColorScheme() === 'dark' ? placeholder.dark : placeholder.light;

export const ui = {
    // Elrendezés
    page: 'flex-1 bg-brand-100 dark:bg-brand-950',
    screen: 'flex-1 gap-4 bg-brand-100 p-4 dark:bg-brand-950',
    card: 'gap-3 rounded-2xl bg-white p-5 dark:bg-brand-900',
    row: 'flex-row gap-2',
    rowBetween: 'flex-row items-center justify-between',

    // Szövegek
    label: 'text-xs font-semibold uppercase tracking-widest text-brand-800 dark:text-brand-300',
    textBody: 'text-base text-brand-900 dark:text-brand-200',
    textStrong: 'text-3xl font-bold text-brand-950 dark:text-white',
    textMuted: 'text-2xl font-semibold text-brand-800 dark:text-brand-300',

    // Számla beviteli mező
    billRow: 'flex-row items-center gap-2',
    billInput: 'flex-1 py-2 text-4xl font-bold text-brand-950 dark:text-white',

    // Választógombok (borravaló %)
    chip: 'h-12 flex-1 items-center justify-center rounded-2xl',
    chipInput: 'h-12 flex-1 flex-row items-center justify-center rounded-2xl px-2',
    chipIdle: 'bg-brand-100 dark:bg-brand-950',
    chipActive: 'bg-brand-800 dark:bg-brand-400',
    chipText: 'text-base font-semibold',
    chipTextIdle: 'text-brand-950 dark:text-brand-100',
    chipTextActive: 'text-white dark:text-brand-950',
    chipField: 'min-w-0 flex-1 text-center text-base font-semibold',

    // Kerek léptetőgomb (+ és -)
    stepButton:
        'h-12 w-12 items-center justify-center rounded-full bg-brand-100 active:bg-brand-200 dark:bg-brand-950 dark:active:bg-brand-800',
    stepButtonText: 'text-2xl font-semibold text-brand-950 dark:text-brand-100',

    // Reset gomb 
    resetButton:
        'h-12 items-center justify-center rounded-xl border-2 border-brand-800 dark:border-brand-400',
    resetButtonText: 'text-base font-semibold text-brand-800 dark:text-brand-400',

    // Állapotok
    disabled: 'opacity-40',

    // Pénznem csempék (rács)
    grid: 'flex-row flex-wrap gap-2',
    tile: 'h-16 basis-[22%] grow items-center justify-center rounded-2xl',
    tileSub: 'text-xs',

    // Eredménykártya
    resultCard: 'gap-3 rounded-2xl bg-brand-800 p-5 dark:bg-brand-400',
    resultLabel: 'text-sm font-medium text-brand-100 dark:text-brand-950',
    resultValue: 'text-lg font-semibold text-white dark:text-brand-950',
    resultHero: 'text-4xl font-bold text-white dark:text-brand-950',
    resultDivider: 'h-px bg-brand-400 dark:bg-brand-600',
} as const;