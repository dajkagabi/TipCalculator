import { useMemo, useState } from 'react';

import { CURRENCIES, DEFAULT_CURRENCY } from '@/constants/currencies';
import {
  DEFAULT_TIP,
  MAX_BILL,
  MAX_PEOPLE,
  MAX_TIP,
  MIN_PEOPLE,
} from '@/constants/limits';
import type { Currency } from '@/types';
import { calculateTip } from '../utils/calculation';
import { parseNumberInput, sanitizeNumberInput } from '../utils/sanitizeNumberInput';

export const useTipCalculator = () => {
  // A beviteli mezők szövegként tárolódnak, mert a felhasználó szöveget gépel
  const [billAmount, setBillAmount] = useState('');
  const [tipInput, setTipInput] = useState(String(DEFAULT_TIP));
  const [isCustomTip, setIsCustomTip] = useState(false);
  const [peopleCount, setPeopleCount] = useState(MIN_PEOPLE);
  const [currency, setCurrency] = useState<Currency>(DEFAULT_CURRENCY);

  // Szövegből szám (üres mező -> null, beírt nulla -> 0)
  const bill = parseNumberInput(billAmount);
  const tipPercentage = parseNumberInput(tipInput);

  const changeBill = (text: string) => {
    const cleaned = sanitizeNumberInput(text);
    const value = parseNumberInput(cleaned);

    // Túl nagy számot nem fogadunk el, a mező marad a régi értéken
    if (value !== null && value > MAX_BILL) {
      return;
    }
    setBillAmount(cleaned);
  };

  // Az egyedi százalék mezőbe gépelés
  const changeTip = (text: string) => {
    const cleaned = sanitizeNumberInput(text);
    const value = parseNumberInput(cleaned);

    if (value !== null && value > MAX_TIP) {
      return;
    }
    setTipInput(cleaned);
    setIsCustomTip(true);
  };

  // Gyorsgomb (10 / 15 / 20 %) megnyomása
  const selectTipPreset = (percent: number) => {
    setTipInput(String(percent));
    setIsCustomTip(false);
  };

  const incrementPeople = () => {
    setPeopleCount((current) => Math.min(current + 1, MAX_PEOPLE));
  };

  const decrementPeople = () => {
    setPeopleCount((current) => Math.max(current - 1, MIN_PEOPLE));
  };

  // A pénznem megmarad a beállításokban,
  //  nem resetelődik, ezért nincs resetCurrency
  const reset = () => {
    setBillAmount('');
    setTipInput(String(DEFAULT_TIP));
    setIsCustomTip(false);
    setPeopleCount(MIN_PEOPLE);
  };

  // Igaz, ha bármi eltér az alapértékektől,
  //  tehát van mit visszaállítani
  const canReset =
    billAmount !== '' ||
    isCustomTip ||
    tipInput !== String(DEFAULT_TIP) ||
    peopleCount !== MIN_PEOPLE;

  const result = useMemo(() => {
    // Amíg a számla vagy a borravaló üres, nincs mit számolni
    if (bill === null || tipPercentage === null) {
      return null;
    }

    return calculateTip(
      bill,
      tipPercentage,
      peopleCount,
      CURRENCIES[currency].decimals,
    );
  }, [bill, tipPercentage, peopleCount, currency]);

  return {
    billAmount,
    changeBill,
    tipInput,
    isCustomTip,
    tipPercentage,
    changeTip,
    selectTipPreset,
    peopleCount,
    incrementPeople,
    decrementPeople,
    canIncrementPeople: peopleCount < MAX_PEOPLE,
    canDecrementPeople: peopleCount > MIN_PEOPLE,
    currency,
    setCurrency,
    canReset,
    reset,
    result,
  };
};