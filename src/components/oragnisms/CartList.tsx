import React from 'react';
import { FlatList, View, StyleSheet, ListRenderItem } from 'react-native';
import COLORS from '../../constants/colors';
import { SPACING, BORDER_RADIUS, FONT_SIZE, FONT_WEIGHT } from '../../constants/spacing';
import { CartItem as CartItemType, CartTotals, CartPriceSplitItem } from '../../types';
import STRINGS from '../../constants/strings';
import { formatPrice } from '../../utils/helpers';
import AppText from '../atoms/AppText';
import CartItem from '../molecules/CartItem';

interface CartListProps {
    items: CartItemType[];
    totals: CartTotals;
    priceSplit: CartPriceSplitItem[];
    onIncrement: (id: number) => void;
    onDecrement: (id: number) => void;
    onRemove: (id: number) => void;
    onMoveToFavourites: (id: number) => void;
}

const CartList: React.FC<CartListProps> = ({
    items,
    totals,
    priceSplit,
    onIncrement,
    onDecrement,
    onRemove,
    onMoveToFavourites,
}) => {
    const renderItem: ListRenderItem<CartItemType> = ({ item }) => (
        <CartItem
            item={item}
            onIncrement={onIncrement}
            onDecrement={onDecrement}
            onRemove={onRemove}
            onMoveToFavourites={onMoveToFavourites}
        />
    );

    const renderFooter = () => (
        <View style={styles.summary}>
            <AppText variant="subheading" style={styles.summaryTitle}>Price Details</AppText>
            {priceSplit.map((item) => (
                <View key={item.id} style={styles.splitRow}>
                    <AppText style={styles.splitLabel} numberOfLines={1}>
                        {item.title} × {item.quantity}
                    </AppText>
                    <AppText style={styles.splitValue}>
                        {formatPrice(item.totalDiscounted)}
                    </AppText>
                </View>
            ))}
            <View style={styles.divider} />
            <SummaryRow label={STRINGS.labels.totalPrice} value={`$${totals.totalOriginal}`} />
            <SummaryRow
                label={STRINGS.labels.discountTotal}
                value={`-$${totals.totalSavings}`}
                valueStyle={styles.savingsText}
            />
            <View style={styles.divider} />
            <SummaryRow
                label={STRINGS.labels.finalPrice}
                value={`$${totals.totalDiscounted}`}
                bold
            />
        </View>
    );

    const renderEmpty = () => (
        <View style={styles.emptyContainer}>
            <AppText style={styles.emptyIcon}>🛒</AppText>
            <AppText variant="subheading">{STRINGS.labels.emptyCart}</AppText>
        </View>
    );

    return (
        <FlatList
            data={items}
            renderItem={renderItem}
            keyExtractor={(item) => String(item.product.id)}
            contentContainerStyle={styles.list}
            ListFooterComponent={items.length > 0 ? renderFooter : null}
            ListEmptyComponent={renderEmpty}
            showsVerticalScrollIndicator={false}
        />
    );
};

const SummaryRow: React.FC<{
    label: string;
    value: string;
    bold?: boolean;
    valueStyle?: object;
}> = ({ label, value, bold, valueStyle }) => (
    <View style={summaryStyles.row}>
        <AppText style={[summaryStyles.label, bold && summaryStyles.bold]}>{label}</AppText>
        <AppText style={[summaryStyles.value, bold && summaryStyles.bold, valueStyle]}>{value}</AppText>
    </View>
);

const summaryStyles = StyleSheet.create({
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingVertical: SPACING.xs,
    },
    label: {
        fontSize: FONT_SIZE.sm,
        color: COLORS.text.secondary,
    },
    value: {
        fontSize: FONT_SIZE.sm,
        color: COLORS.text.primary,
    },
    bold: {
        fontWeight: FONT_WEIGHT.bold,
        fontSize: FONT_SIZE.md,
        color: COLORS.text.primary,
    },
});

const styles = StyleSheet.create({
    list: {
        paddingTop: SPACING.md,
        paddingBottom: SPACING.huge,
    },
    summary: {
        backgroundColor: COLORS.white,
        marginHorizontal: SPACING.lg,
        marginTop: SPACING.md,
        borderRadius: BORDER_RADIUS.lg,
        padding: SPACING.lg,
        gap: SPACING.xs,
    },
    summaryTitle: {
        marginBottom: SPACING.sm,
    },
    splitRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingVertical: SPACING.xs / 2,
    },
    splitLabel: {
        flex: 1,
        fontSize: FONT_SIZE.xs,
        color: COLORS.text.secondary,
    },
    splitValue: {
        fontSize: FONT_SIZE.xs,
        color: COLORS.text.primary,
        fontWeight: FONT_WEIGHT.medium,
    },
    divider: {
        height: 1,
        backgroundColor: COLORS.border,
        marginVertical: SPACING.sm,
    },
    savingsText: {
        color: COLORS.success,
        fontWeight: FONT_WEIGHT.semiBold,
    },
    emptyContainer: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        paddingTop: 120,
        gap: SPACING.md,
    },
    emptyIcon: {
        fontSize: 64,
    },
});

export default CartList;