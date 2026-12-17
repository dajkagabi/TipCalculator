import { ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { BillInputCard } from '@/components/BillInputCard';
import { CurrencySelector } from '@/components/CurrencySelector';
import { PeopleCounterCard } from '@/components/PeopleCounterCard';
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
    result,
  } = useTipCalculator();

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
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}