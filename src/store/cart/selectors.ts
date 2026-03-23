import { createSelector } from '@reduxjs/toolkit';
import { RootState, CartTotals, CartPriceSplitItem } from '../../types';
import { calculateDiscountedPrice } from '../../utils/helpers';

const selectCartState = (state: RootState) => state.cart;

export const selectCartItems = createSelector(selectCartState, (s) => s.items);

export const selectCartTotalCount = createSelector(selectCartItems, (items) =>
    items.reduce((acc, i) => acc + i.quantity, 0),
);

export const selectCartPriceSplit = createSelector(
    selectCartItems,
    (items): CartPriceSplitItem[] =>
        items.map((i) => {
            const discountedUnit = parseFloat(
                calculateDiscountedPrice(i.product.price, i.product.discountPercentage),
            );
            return {
                id: i.product.id,
                title: i.product.title,
                quantity: i.quantity,
                unitPrice: i.product.price,
                discountedUnit,
                totalOriginal: i.product.price * i.quantity,
                totalDiscounted: discountedUnit * i.quantity,
            };
        }),
);

export const selectCartTotals = createSelector(
    selectCartPriceSplit,
    (split): CartTotals => {
        const totalOriginal = split.reduce((acc, i) => acc + i.totalOriginal, 0);
        const totalDiscounted = split.reduce((acc, i) => acc + i.totalDiscounted, 0);
        return {
            totalOriginal: totalOriginal.toFixed(2),
            totalDiscounted: totalDiscounted.toFixed(2),
            totalSavings: (totalOriginal - totalDiscounted).toFixed(2),
        };
    },
);

export const selectIsInCart = (productId: number) =>
    createSelector(selectCartItems, (items) => items.some((i) => i.product.id === productId));

export const selectCartItemQuantity = (productId: number) =>
    createSelector(
        selectCartItems,
        (items) => items.find((i) => i.product.id === productId)?.quantity ?? 0,
    );