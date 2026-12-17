import { Pressable, Text, View } from 'react-native';

import { CURRENCY_LIST } from '@/constants/currencies';
import { cx, ui } from '@/styles/ui';
import type { Currency } from '@/types';

type Props = {
    selected: Currency;
    onSelect: (currency: Currency) => void;
};

export function CurrencySelector({ selected, onSelect }: Props) {
    return (
        <View className={ui.card}>
            <Text className={ui.label}>Pénznem</Text>

            <View className={ui.grid}>
                {CURRENCY_LIST.map((info) => {
                    const isSelected = info.code === selected;
                    const textColor = isSelected ? ui.chipTextActive : ui.chipTextIdle;

                    return (
                        <Pressable
                            key={info.code}
                            onPress={() => onSelect(info.code)}
                            accessibilityRole="button"
                            accessibilityLabel={info.name}
                            accessibilityState={{ selected: isSelected }}
                            className={cx(ui.tile, isSelected ? ui.chipActive : ui.chipIdle)}
                        >
                            <Text className={cx(ui.chipText, textColor)}>{info.code}</Text>
                            <Text className={cx(ui.tileSub, textColor)}>{info.symbol}</Text>
                        </Pressable>
                    );
                })}
            </View>
        </View>
    );
}