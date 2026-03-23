import React from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import COLORS from '../../constants/colors';
import { SPACING, BORDER_RADIUS, SHADOW, FONT_SIZE, FONT_WEIGHT } from '../../constants/spacing';

import { Product } from '../../types';
import STRINGS from '../../constants/strings';
import AppImage from '../atoms/AppImage';
import AppText from '../atoms/AppText';
import PriceTag from '../atoms/PriceTag';
import RatingStars from '../atoms/RatingStars';

interface FavouriteItemProps {
    product: Product;
    onRemove: (id: number) => void;
    onAddToCart: (product: Product) => void;
}

const FavouriteItem: React.FC<FavouriteItemProps> = ({ product, onRemove, onAddToCart }) => {
    return (
        <View style={styles.container}>
            <AppImage uri={product.thumbnail} containerStyle={styles.image} resizeMode="contain" />
            <View style={styles.details}>
                <AppText variant="body" style={styles.title} numberOfLines={2}>{product.title}</AppText>
                <RatingStars rating={product.rating} size="sm" showValue />
                <PriceTag price={product.price} discountPercentage={product.discountPercentage} size="sm" />
                <View style={styles.buttonsRow}>
                    <TouchableOpacity style={styles.cartBtn} onPress={() => onAddToCart(product)}>
                        <AppText style={styles.cartBtnText}>{STRINGS.buttons.addToCart}</AppText>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.removeBtn} onPress={() => onRemove(product.id)}>
                        <AppText style={styles.removeBtnText}>{STRINGS.buttons.removeFromFavourites}</AppText>
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        backgroundColor: COLORS.white,
        borderRadius: BORDER_RADIUS.lg,
        padding: SPACING.md,
        marginHorizontal: SPACING.lg,
        marginBottom: SPACING.md,
        gap: SPACING.md,
        ...SHADOW.sm,
    },
    image: {
        width: 100,
        height: 100,
        borderRadius: BORDER_RADIUS.md,
    },
    details: {
        flex: 1,
        gap: SPACING.xs,
    },
    title: {
        fontWeight: FONT_WEIGHT.semiBold,
        fontSize: FONT_SIZE.sm,
    },
    buttonsRow: {
        flexDirection: 'row',
        gap: SPACING.sm,
        marginTop: SPACING.xs,
        flexWrap: 'wrap',
    },
    cartBtn: {
        backgroundColor: COLORS.primary,
        paddingHorizontal: SPACING.md,
        paddingVertical: SPACING.xs,
        borderRadius: BORDER_RADIUS.sm,
    },
    cartBtnText: {
        color: COLORS.white,
        fontSize: FONT_SIZE.xs,
        fontWeight: FONT_WEIGHT.semiBold,
    },
    removeBtn: {
        borderWidth: 1,
        borderColor: COLORS.error,
        paddingHorizontal: SPACING.md,
        paddingVertical: SPACING.xs,
        borderRadius: BORDER_RADIUS.sm,
    },
    removeBtnText: {
        color: COLORS.error,
        fontSize: FONT_SIZE.xs,
        fontWeight: FONT_WEIGHT.semiBold,
    },
});

export default FavouriteItem;