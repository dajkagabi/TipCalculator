import { Text, TextInput, View } from 'react-native';

import { ui, usePlaceholderColor } from '@/styles/ui';

type Props = {
    value: string;
    onChangeText: (text: string) => void;
    currencySymbol: string;
};

export function BillInputCard({ value, onChangeText, currencySymbol }: Props) {
    const placeholderColor = usePlaceholderColor();

    return (
        <View className={ui.card}>
            <Text className={ui.label}>Számla összege</Text>

            <View className={ui.billRow}>
                <TextInput
                    className={ui.billInput}
                    value={value}
                    onChangeText={onChangeText}
                    keyboardType="decimal-pad"
                    placeholder="0"
                    placeholderTextColor={placeholderColor}
                    returnKeyType="done"
                    accessibilityLabel="Számla összege"
                />
                <Text className={ui.textMuted}>{currencySymbol}</Text>
            </View>
        </View>
    );
}