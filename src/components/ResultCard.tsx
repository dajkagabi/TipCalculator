import { Text, View } from 'react-native';

import { ui } from '@/styles/ui';
import type { CalculationResult, CurrencyInfo } from '@/types';
import { formatMoney } from '@/utils/formatMoney';

type Props = {
    result: CalculationResult | null;
    currency: CurrencyInfo;
};

// Amíg nincs érvényes bevitel, nem 0-t, hanem kötőjelet mutatunk
const EMPTY = '–';

type RowProps = { label: string; value: string };

function Row({ label, value }: RowProps) {
    return (
        <View className={ui.rowBetween}>
            <Text className={ui.resultLabel}>{label}</Text>
            <Text className={ui.resultValue}>{value}</Text>
        </View>
    );
}

export function ResultCard({ result, currency }: Props) {
    const money = (amount: number | undefined) =>
        amount === undefined ? EMPTY : formatMoney(amount, currency);

    return (
        <View className={ui.resultCard}>
            <Text className={ui.resultLabel}>Fejenként fizetendő</Text>
            <Text className={ui.resultHero} accessibilityLiveRegion="polite">
                {money(result?.perPersonAmount)}
            </Text>

            <View className={ui.resultDivider} />

            <Row label="Borravaló" value={money(result?.tipAmount)} />
            <Row label="Összesen" value={money(result?.totalAmount)} />
        </View>
    );
}