import { Keyboard, Pressable, Text, TextInput, View } from 'react-native';

import { TIP_PRESETS } from '@/constants/tipPresets';
import { cx, ui, usePlaceholderColor } from '@/styles/ui';

type Props = {
    tipInput: string;
    isCustom: boolean;
    onSelectPreset: (percent: number) => void;
    onChangeCustom: (text: string) => void;
};

export function TipSelectorCard({
    tipInput,
    isCustom,
    onSelectPreset,
    onChangeCustom,
}: Props) {
    const placeholderColor = usePlaceholderColor();

    return (
        <View className={ui.card}>
            <Text className={ui.label}>Borravaló százaléka</Text>

            <View className={ui.row}>
                {TIP_PRESETS.map((percent) => {
                    const selected = !isCustom && tipInput === String(percent);

                    return (
                        <Pressable
                            key={percent}
                            onPress={() => {
                                Keyboard.dismiss();
                                onSelectPreset(percent);
                            }}
                            accessibilityRole="button"
                            accessibilityLabel={`${percent} százalék borravaló`}
                            accessibilityState={{ selected }}
                            className={cx(ui.chip, selected ? ui.chipActive : ui.chipIdle)}
                        >
                            <Text
                                className={cx(
                                    ui.chipText,
                                    selected ? ui.chipTextActive : ui.chipTextIdle,
                                )}
                            >
                                {percent}%
                            </Text>
                        </Pressable>
                    );
                })}

                <View className={cx(ui.chipInput, isCustom ? ui.chipActive : ui.chipIdle)}>
                    <TextInput
                        className={cx(
                            ui.chipField,
                            isCustom ? ui.chipTextActive : ui.chipTextIdle,
                        )}
                        value={isCustom ? tipInput : ''}
                        onChangeText={onChangeCustom}
                        keyboardType="decimal-pad"
                        placeholder="Más"
                        placeholderTextColor={placeholderColor}
                        returnKeyType="done"
                        accessibilityLabel="Egyedi borravaló százalék"
                    />
                    {isCustom && (
                        <Text className={cx(ui.chipText, ui.chipTextActive)}>%</Text>
                    )}
                </View>
            </View>
        </View>
    );
}