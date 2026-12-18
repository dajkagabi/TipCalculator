import { Pressable, Text } from 'react-native';

import { cx, ui } from '@/styles/ui';

type Props = {
    onPress: () => void;
    disabled: boolean;
};

export function ResetButton({ onPress, disabled }: Props) {
    return (
        <Pressable
            onPress={onPress}
            disabled={disabled}
            accessibilityRole="button"
            accessibilityLabel="Minden érték visszaállítása"
            accessibilityState={{ disabled }}
            className={cx(ui.resetButton, disabled && ui.disabled)}
        >
            <Text className={ui.resetButtonText}>Visszaállítás</Text>
        </Pressable>
    );
}