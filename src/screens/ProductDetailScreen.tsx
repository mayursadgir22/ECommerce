import { RouteProp, useRoute } from '@react-navigation/native';
import React, { useCallback, useEffect } from 'react';
import { Alert, StyleSheet, View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import AppText from '../components/atoms/AppText';
import Loader from '../components/atoms/Loader';
import ProductDetailInfo from '../components/oragnisms/ProductDetails';
import COLORS from '../constants/colors';
import STRINGS from '../constants/strings';
import { RootStackParamList } from '../navigation/routes';
import { AppDispatch } from '../store';
import { addToCart } from '../store/cart/actions';
import { selectIsInCart } from '../store/cart/selectors';
import { addFavourite, removeFavourite } from '../store/favourites/actions';
import { selectIsFavourite } from '../store/favourites/selectors';
import { fetchProductDetailRequest } from '../store/products/actions';
import { selectDetailError, selectDetailLoading, selectProductDetail } from '../store/products/selectors';
import { RootState } from '../types';

type RouteType = RouteProp<RootStackParamList, 'ProductDetail'>;

const ProductDetailScreen: React.FC = () => {
    const dispatch = useDispatch<AppDispatch>();
    const route = useRoute<RouteType>();
    const { productId } = route.params;

    const product = useSelector(selectProductDetail);
    const loading = useSelector(selectDetailLoading);
    const error = useSelector(selectDetailError);

    const isInCart = useSelector((state: RootState) =>
        product ? selectIsInCart(product.id)(state) : false,
    );
    const isFavourite = useSelector((state: RootState) =>
        product ? selectIsFavourite(product.id)(state) : false,
    );

    useEffect(() => {
        dispatch(fetchProductDetailRequest(productId));
    }, [dispatch, productId]);

    const handleAddToCart = useCallback(() => {
        if (!product) return;

        if (isInCart) {
            Alert.alert('Already in Cart', 'This item is already in your cart.');
            return;
        }

        if (product.stock === 0) {
            Alert.alert('Out of Stock', STRINGS.labels.outOfStock);
            return;
        }

        const minQty = product.minimumOrderQuantity;
        if (minQty > product.stock) {
            Alert.alert('Insufficient Stock', `Only ${product.stock} units available.`);
            return;
        }

        dispatch(addToCart(product, minQty));
        Alert.alert('Success', 'Added to Cart');
    }, [dispatch, isInCart, product]);

    const handleToggleFavourite = useCallback(() => {
        if (!product) return;
        if (isFavourite) {
            dispatch(removeFavourite(product.id));
        } else {
            dispatch(addFavourite(product));
        }
    }, [dispatch, product, isFavourite]);

    if (loading) return <Loader fullScreen />;

    if (error || !product) {
        return (
            <View style={styles.errorContainer}>
                <AppText style={styles.errorText}>{error ?? STRINGS.errors.generic}</AppText>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <ProductDetailInfo
                product={product}
                isInCart={isInCart}
                isFavourite={isFavourite}
                onAddToCart={handleAddToCart}
                onToggleFavourite={handleToggleFavourite}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    errorContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 24,
    },
    errorText: {
        color: COLORS.error,
        textAlign: 'center',
    },
});

export default ProductDetailScreen;