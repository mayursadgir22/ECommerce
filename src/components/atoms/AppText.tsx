import React from 'react';
import { Text, StyleSheet, TextStyle, StyleProp } from 'react-native';
import COLORS from '../../constants/colors';
import { FONT_SIZE, FONT_WEIGHT } from '../../constants/spacing';

type Variant = 'display' | 'heading' | 'subheading' | 'body' | 'caption' | 'label';

interface AppTextProps {
    children: React.ReactNode;
    variant?: Variant;
    color?: string;
    style?: StyleProp<TextStyle>;
    numberOfLines?: number;
}

const AppText: React.FC<AppTextProps> = ({
    children,
    variant = 'body',
    color,
    style,
    numberOfLines,
}) => {
    return (
        <Text
            style={[styles.base, styles[variant], color ? { color } : null, style]}
            numberOfLines={numberOfLines}
        >
            {children}
        </Text>
    );
};

const styles = StyleSheet.create({
    base: {
        color: COLORS.text.primary,
    },
    display: {
        fontSize: FONT_SIZE.display,
        fontWeight: FONT_WEIGHT.extraBold,
        color: COLORS.text.primary,
    },
    heading: {
        fontSize: FONT_SIZE.xxl,
        fontWeight: FONT_WEIGHT.bold,
        color: COLORS.text.primary,
    },
    subheading: {
        fontSize: FONT_SIZE.xl,
        fontWeight: FONT_WEIGHT.semiBold,
        color: COLORS.text.primary,
    },
    body: {
        fontSize: FONT_SIZE.md,
        fontWeight: FONT_WEIGHT.regular,
        color: COLORS.text.primary,
    },
    caption: {
        fontSize: FONT_SIZE.sm,
        fontWeight: FONT_WEIGHT.regular,
        color: COLORS.text.secondary,
    },
    label: {
        fontSize: FONT_SIZE.xs,
        fontWeight: FONT_WEIGHT.semiBold,
        color: COLORS.text.secondary,
        textTransform: 'uppercase',
        letterSpacing: 0.8,
    },
});

export default AppText;