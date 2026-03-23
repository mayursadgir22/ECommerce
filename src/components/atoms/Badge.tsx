import React from 'react';
import { View, StyleSheet } from 'react-native';
import COLORS from '../../constants/colors';
import { SPACING, BORDER_RADIUS, FONT_SIZE, FONT_WEIGHT } from '../../constants/spacing';
import AppText from './AppText';


interface BadgeProps {
    label: string;
    color?: string;
    textColor?: string;
}

const Badge: React.FC<BadgeProps> = ({
    label,
    color = COLORS.primary,
    textColor = COLORS.white,
}) => {
    return (
        <View style={[styles.container, { backgroundColor: color }]}>
            <AppText style={[styles.text, { color: textColor }]}>{label}</AppText>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        paddingHorizontal: SPACING.sm,
        paddingVertical: SPACING.xs / 2,
        borderRadius: BORDER_RADIUS.xs,
        alignSelf: 'flex-start',
    },
    text: {
        fontSize: FONT_SIZE.xs,
        fontWeight: FONT_WEIGHT.bold,
    },
});

export default Badge;