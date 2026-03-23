import React from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import COLORS from '../../constants/colors';
import { SPACING, BORDER_RADIUS, SHADOW, FONT_SIZE, FONT_WEIGHT } from '../../constants/spacing';

import { CartItem as CartItemType } from '../../types';
import { formatPrice, calculateDiscountedPrice } from '../../utils/helpers';
import STRINGS from '../../constants/strings';
import AppText from '../atoms/AppText';
import AppImage from '../atoms/AppImage';

interface CartItemProps {
    item: CartItemType;
    onIncrement: (id: number) => void;
    onDecrement: (id: number) => void;
    onRemove: (id: number) => void;
    onMoveToFavourites: (id: number) => void;
}

const CartItem: React.FC<CartItemProps> = ({
    item,
    onIncrement,
    onDecrement,
    onRemove,
    onMoveToFavourites,
}) => {
    const { product, quantity } = item;
    const discountedPrice = calculateDiscountedPrice(product.price, product.discountPercentage);
    const isMaxStock = quantity >= product.stock;
    const isMinQty = quantity <= product.minimumOrderQuantity;

    return (
        <View style={styles.container}>
            <AppImage uri={product.thumbnail} containerStyle={styles.image} resizeMode="contain" />
            <View style={styles.details}>
                <AppText variant="body" style={styles.title} numberOfLines={2}>{product.title}</AppText>
                <View style={styles.priceRow}>
                    <AppText style={styles.discountedPrice}>{formatPrice(parseFloat(discountedPrice))}</AppText>
                    {product.discountPercentage > 0 && (
                        <AppText style={styles.originalPrice}>{formatPrice(product.price)}</AppText>
                    )}
                </View>
                <View style={styles.actionsRow}>
                    <View style={styles.qtyContainer}>
                        <TouchableOpacity
                            style={[styles.qtyBtn, isMinQty && styles.qtyBtnDisabled]}
                            onPress={() => onDecrement(product.id)}
                            disabled={isMinQty}
                        >
                            <AppText style={styles.qtyBtnText}>−</AppText>
                        </TouchableOpacity>
                        <AppText style={styles.qty}>{quantity}</AppText>
                        <TouchableOpacity
                            style={[styles.qtyBtn, isMaxStock && styles.qtyBtnDisabled]}
                            onPress={() => onIncrement(product.id)}
                            disabled={isMaxStock}
                        >
                            <AppText style={styles.qtyBtnText}>+</AppText>
                        </TouchableOpacity>
                    </View>
                    <TouchableOpacity onPress={() => onMoveToFavourites(product.id)} style={styles.actionBtn}>
                        <AppText style={styles.actionBtnText}>♡</AppText>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => onRemove(product.id)} style={styles.actionBtn}>
                        <AppText style={styles.removeBtnText}>🗑</AppText>
                    </TouchableOpacity>
                </View>
                {isMaxStock && (
                    <AppText style={styles.stockWarning}>{STRINGS.errors.cartMaxStock}</AppText>
                )}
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
        width: 90,
        height: 90,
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
    priceRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: SPACING.sm,
    },
    discountedPrice: {
        fontSize: FONT_SIZE.md,
        fontWeight: FONT_WEIGHT.bold,
        color: COLORS.text.primary,
    },
    originalPrice: {
        fontSize: FONT_SIZE.xs,
        color: COLORS.text.tertiary,
        textDecorationLine: 'line-through',
    },
    actionsRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: SPACING.sm,
        marginTop: SPACING.xs,
    },
    qtyContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: COLORS.border,
        borderRadius: BORDER_RADIUS.sm,
        overflow: 'hidden',
    },
    qtyBtn: {
        paddingHorizontal: SPACING.md,
        paddingVertical: SPACING.xs,
        backgroundColor: COLORS.grey[100],
    },
    qtyBtnDisabled: {
        opacity: 0.4,
    },
    qtyBtnText: {
        fontSize: FONT_SIZE.lg,
        color: COLORS.text.primary,
        fontWeight: FONT_WEIGHT.bold,
    },
    qty: {
        paddingHorizontal: SPACING.md,
        fontSize: FONT_SIZE.md,
        fontWeight: FONT_WEIGHT.semiBold,
        minWidth: 32,
        textAlign: 'center',
    },
    actionBtn: {
        padding: SPACING.xs,
    },
    actionBtnText: {
        fontSize: FONT_SIZE.lg,
        color: COLORS.primary,
    },
    removeBtnText: {
        fontSize: FONT_SIZE.md,
    },
    stockWarning: {
        fontSize: FONT_SIZE.xs,
        color: COLORS.error,
    },
});

export default CartItem;