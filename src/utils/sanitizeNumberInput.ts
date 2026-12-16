// Gépelés közben: csak számjegyet és egy tizedesjelet enged meg.
// A vesszőt ponttá alakítja, a mínuszjelet és a betűket eldobja.
export function sanitizeNumberInput(raw: string): string {
    const withDot = raw.replace(/,/g, ".");
    const onlyAllowed = withDot.replace(/[^0-9.]/g, "");

    const firstDot = onlyAllowed.indexOf(".");
    if (firstDot === -1) return onlyAllowed;

    const integerPart = onlyAllowed.slice(0, firstDot);
    const decimalPart = onlyAllowed.slice(firstDot + 1).replace(/\./g, "");
    return `${integerPart}.${decimalPart}`;
}

// A megtisztított szövegből számot csinál.
// Üres mező -> null (még nem írt be semmit)
// "0"       -> 0    (szándékosan nullát írt)
export function parseNumberInput(text: string): number | null {
    if (text === "" || text === ".") return null;

    const value = Number(text);
    return Number.isFinite(value) && value >= 0 ? value : null;
}
