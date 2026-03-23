import React from 'react';
import { View, StyleSheet } from 'react-native';
import COLORS from '../../constants/colors';
import { FONT_SIZE, SPACING } from '../../constants/spacing';
import AppText from './AppText';

interface RatingStarsProps {
    rating: number;
    showValue?: boolean;
    size?: 'sm' | 'md';
}

const RatingStars: React.FC<RatingStarsProps> = ({ rating, showValue = true, size = 'md' }) => {
    const fullStars = Math.floor(rating);
    const hasHalf = rating - fullStars >= 0.5;
    const emptyStars = 5 - fullStars - (hasHalf ? 1 : 0);

    const starSize = size === 'sm' ? FONT_SIZE.sm : FONT_SIZE.md;

    return (
        <View style={styles.row}>
            {Array(fullStars).fill('★').map((s, i) => (
                <AppText key={`full-${i}`} style={[styles.star, { fontSize: starSize, color: COLORS.rating }]}>
                    {s}
                </AppText>
            ))}
            {hasHalf && (
                <AppText style={[styles.star, { fontSize: starSize, color: COLORS.rating }]}>⯨</AppText>
            )}
            {Array(emptyStars).fill('☆').map((s, i) => (
                <AppText key={`empty-${i}`} style={[styles.star, { fontSize: starSize, color: COLORS.grey[300] }]}>
                    {s}
                </AppText>
            ))}
            {showValue && (
                <AppText style={[styles.value, { fontSize: starSize }]}>{rating.toFixed(1)}</AppText>
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 2,
    },
    star: {
        lineHeight: 20,
    },
    value: {
        marginLeft: SPACING.xs,
        color: COLORS.text.secondary,
        fontWeight: '500',
    },
});

export default RatingStars;