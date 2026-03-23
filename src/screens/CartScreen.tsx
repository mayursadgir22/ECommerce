import React, { useCallback } from 'react';
import { Alert, StyleSheet, View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';

import CartList from '../components/oragnisms/CartList';
import COLORS from '../constants/colors';
import STRINGS from '../constants/strings';
import { AppDispatch } from '../store';
import { decrementQuantity, incrementQuantity, moveToFavourites, removeFromCart } from '../store/cart/actions';
import { selectCartItems, selectCartPriceSplit, selectCartTotals } from '../store/cart/selectors';
import { addFavourite } from '../store/favourites/actions';

const CartScreen: React.FC = () => {
    const dispatch = useDispatch<AppDispatch>();
    const items = useSelector(selectCartItems);
    const totals = useSelector(selectCartTotals);
    const priceSplit = useSelector(selectCartPriceSplit);

    const handleIncrement = useCallback(
        (productId: number) => {
            const item = items.find((i) => i.product.id === productId);
            if (!item) return;

            if (item.quantity >= item.product.stock) {
                Alert.alert('Stock Limit', STRINGS.errors.cartMaxStock);
                return;
            }
            dispatch(incrementQuantity(productId));
        },
        [dispatch, items],
    );

    const handleDecrement = useCallback(
        (productId: number) => {
            const item = items.find((i) => i.product.id === productId);
            if (!item) return;

            const minQty = item.product.minimumOrderQuantity;
            if (item.quantity <= minQty) {
                Alert.alert(
                    'Minimum Order',
                    STRINGS.errors.cartMinOrder(minQty),
                    [
                        { text: 'Cancel', style: 'cancel' },
                        { text: 'Remove', style: 'destructive', onPress: () => dispatch(removeFromCart(productId)) },
                    ],
                );
                return;
            }
            dispatch(decrementQuantity(productId));
        },
        [dispatch, items],
    );

    const handleRemove = useCallback(
        (productId: number) => {
            Alert.alert('Remove Item', 'Remove this item from cart?', [
                { text: 'Cancel', style: 'cancel' },
                { text: 'Remove', style: 'destructive', onPress: () => dispatch(removeFromCart(productId)) },
            ]);
        },
        [dispatch],
    );

    const handleMoveToFavourites = useCallback(
        (productId: number) => {
            const item = items.find((i) => i.product.id === productId);
            if (!item) return;
            dispatch(addFavourite(item.product));
            dispatch(moveToFavourites(productId));
            Alert.alert('Moved', 'Moved to Favourites');
        },
        [dispatch, items],
    );

    return (
        <View style={styles.container}>
            <CartList
                items={items}
                totals={totals}
                priceSplit={priceSplit}
                onIncrement={handleIncrement}
                onDecrement={handleDecrement}
                onRemove={handleRemove}
                onMoveToFavourites={handleMoveToFavourites}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
});

export default CartScreen;