import React from 'react';
import { View, StyleSheet } from 'react-native';
import COLORS from '../../constants/colors';
import { SPACING, FONT_SIZE, FONT_WEIGHT } from '../../constants/spacing';
import { formatPrice, calculateDiscountedPrice } from '../../utils/helpers';
import AppText from './AppText';

interface PriceTagProps {
    price: number;
    discountPercentage: number;
    size?: 'sm' | 'md' | 'lg';
}

const PriceTag: React.FC<PriceTagProps> = ({ price, discountPercentage, size = 'md' }) => {
    const discounted = calculateDiscountedPrice(price, discountPercentage);

    const mainSize = size === 'sm' ? FONT_SIZE.md : size === 'lg' ? FONT_SIZE.xxl : FONT_SIZE.lg;
    const origSize = size === 'sm' ? FONT_SIZE.xs : FONT_SIZE.sm;

    return (
        <View style={styles.container}>
            <AppText style={[styles.discounted, { fontSize: mainSize }]}>
                {formatPrice(parseFloat(discounted))}
            </AppText>
            {discountPercentage > 0 && (
                <View style={styles.row}>
                    <AppText style={[styles.original, { fontSize: origSize }]}>{formatPrice(price)}</AppText>
                    <AppText style={[styles.badge, { fontSize: origSize }]}>
                        {Math.round(discountPercentage)}% OFF
                    </AppText>
                </View>
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        gap: SPACING.xs / 2,
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: SPACING.sm,
    },
    discounted: {
        fontWeight: FONT_WEIGHT.bold,
        color: COLORS.text.primary,
    },
    original: {
        color: COLORS.text.tertiary,
        textDecorationLine: 'line-through',
    },
    badge: {
        color: COLORS.success,
        fontWeight: FONT_WEIGHT.semiBold,
    },
});

export default PriceTag;