import { Keyboard, ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { BillInputCard } from '@/components/BillInputCard';
import { CurrencySelector } from '@/components/CurrencySelector';
import { PeopleCounterCard } from '@/components/PeopleCounterCard';
import { ResetButton } from '@/components/ResetButton';
import { ResultCard } from '@/components/ResultCard';
import { TipSelectorCard } from '@/components/TipSelectorCard';
import { CURRENCIES } from '@/constants/currencies';
import { useTipCalculator } from '@/hooks/useTipCalculator';
import { ui } from '@/styles/ui';

export default function HomeScreen() {
  const {
    billAmount,
    changeBill,
    tipInput,
    isCustomTip,
    changeTip,
    selectTipPreset,
    peopleCount,
    incrementPeople,
    decrementPeople,
    canIncrementPeople,
    canDecrementPeople,
    currency,
    setCurrency,
    canReset,
    reset,
    result,
  } = useTipCalculator();

  const handleReset = () => {
    Keyboard.dismiss();
    reset();
  };

  return (
    <View className={ui.page}>
      <SafeAreaView style={{ flex: 1 }}>
        <ScrollView
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode="on-drag"
          contentContainerStyle={{ padding: 16, gap: 16 }}
        >
          <CurrencySelector selected={currency} onSelect={setCurrency} />

          <BillInputCard
            value={billAmount}
            onChangeText={changeBill}
            currencySymbol={CURRENCIES[currency].symbol}
          />

          <TipSelectorCard
            tipInput={tipInput}
            isCustom={isCustomTip}
            onSelectPreset={selectTipPreset}
            onChangeCustom={changeTip}
          />

          <PeopleCounterCard
            count={peopleCount}
            onIncrement={incrementPeople}
            onDecrement={decrementPeople}
            canIncrement={canIncrementPeople}
            canDecrement={canDecrementPeople}
          />

          <ResultCard result={result} currency={CURRENCIES[currency]} />

          <ResetButton onPress={handleReset} disabled={!canReset} />
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}