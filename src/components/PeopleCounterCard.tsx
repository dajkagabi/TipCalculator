import { Pressable, Text, View } from 'react-native';

import { cx, ui } from '@/styles/ui';

type StepButtonProps = {
    label: string;
    accessibilityLabel: string;
    onPress: () => void;
    disabled: boolean;
};

// Egy kerek + vagy - gomb.
// A letiltott gomb halványabb és nem reagál.
function StepButton({
    label,
    accessibilityLabel,
    onPress,
    disabled,
}: StepButtonProps) {
    return (
        <Pressable
            onPress={onPress}
            disabled={disabled}
            hitSlop={8}
            accessibilityRole="button"
            accessibilityLabel={accessibilityLabel}
            accessibilityState={{ disabled }}
            className={cx(ui.stepButton, disabled && ui.disabled)}
        >
            <Text className={ui.stepButtonText}>{label}</Text>
        </Pressable>
    );
}

type Props = {
    count: number;
    onIncrement: () => void;
    onDecrement: () => void;
    canIncrement: boolean;
    canDecrement: boolean;
};

export function PeopleCounterCard({
    count,
    onIncrement,
    onDecrement,
    canIncrement,
    canDecrement,
}: Props) {
    return (
        <View className={ui.card}>
            <Text className={ui.label}>Személyek száma</Text>

            <View className="flex-row items-center justify-between">
                <StepButton
                    label="–"
                    accessibilityLabel="Egy fővel kevesebb"
                    onPress={onDecrement}
                    disabled={!canDecrement}
                />

                <Text
                    className={ui.textStrong}
                    accessibilityLiveRegion="polite"
                >
                    {count} fő
                </Text>

                <StepButton
                    label="+"
                    accessibilityLabel="Egy fővel több"
                    onPress={onIncrement}
                    disabled={!canIncrement}
                />
            </View>
        </View>
    );
}