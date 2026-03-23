import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import React, { useCallback, useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import ProductList from '../components/oragnisms/ProductList';
import COLORS from '../constants/colors';
import { RootStackParamList } from '../navigation/routes';
import { AppDispatch } from '../store';
import { selectCartTotalCount } from '../store/cart/selectors';
import { selectFavouritesCount } from '../store/favourites/selectors';
import { fetchCategoriesRequest, fetchMoreProductsRequest, fetchProductsRequest, setSearchQuery, setSelectedCategory, setSortOption } from '../store/products/actions';
import { selectAllProducts, selectCategories, selectFilteredSortedProducts, selectProductsLoading, selectProductsLoadingMore, selectProductsTotal, selectSearchQuery, selectSelectedCategory, selectSortOption } from '../store/products/selectors';
import { Product, SortOption } from '../types';


type NavigationProp = NativeStackNavigationProp<RootStackParamList, `'ProductList'`>;

const ProductListScreen: React.FC = () => {
    const dispatch = useDispatch<AppDispatch>();
    const navigation = useNavigation<NavigationProp>();

    const products = useSelector(selectFilteredSortedProducts);
    const allProducts = useSelector(selectAllProducts);
    const loading = useSelector(selectProductsLoading);
    const loadingMore = useSelector(selectProductsLoadingMore);
    const categories = useSelector(selectCategories);
    const selectedCategory = useSelector(selectSelectedCategory);
    const searchQuery = useSelector(selectSearchQuery);
    const sortOption = useSelector(selectSortOption);
    const total = useSelector(selectProductsTotal);
    const cartCount = useSelector(selectCartTotalCount);
    const favCount = useSelector(selectFavouritesCount);

    useEffect(() => {
        dispatch(fetchCategoriesRequest());
        dispatch(fetchProductsRequest(null));
    }, [dispatch]);

    useEffect(() => {
        navigation.setOptions({
            headerRight: () => (
                <View style={styles.headerBadges}>
                    <View style={styles.badge}><View style={styles.badgeText} /></View>
                </View>
            ),
        });
    }, [navigation, cartCount, favCount]);

    const handleCategorySelect = useCallback(
        (category: string | null) => {
            dispatch(setSelectedCategory(category));
            dispatch(fetchProductsRequest(category));
        },
        [dispatch],
    );

    const handleSearchChange = useCallback(
        (query: string) => {
            dispatch(setSearchQuery(query));
        },
        [dispatch],
    );

    const handleSortChange = useCallback(
        (sort: SortOption) => {
            dispatch(setSortOption(sort));
        },
        [dispatch],
    );

    const handleEndReached = useCallback(() => {
        if (!loadingMore && allProducts.length < total) {
            dispatch(fetchMoreProductsRequest(selectedCategory, allProducts.length));
        }
    }, [dispatch, loadingMore, allProducts.length, total, selectedCategory]);

    const handleProductPress = useCallback(
        (product: Product) => {
            navigation.navigate('ProductDetail', { productId: product.id });
        },
        [navigation],
    );

    return (
        <View style={styles.container}>
            <ProductList
                products={products}
                categories={categories}
                selectedCategory={selectedCategory}
                searchQuery={searchQuery}
                sortOption={sortOption}
                loading={loading}
                loadingMore={loadingMore}
                onProductPress={handleProductPress}
                onCategorySelect={handleCategorySelect}
                onSearchChange={handleSearchChange}
                onSortChange={handleSortChange}
                onEndReached={handleEndReached}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    headerBadges: {
        flexDirection: 'row',
        gap: 8,
        marginRight: 8,
    },
    badge: {
        padding: 4,
    },
    badgeText: {
        width: 8,
        height: 8,
    },
});

export default ProductListScreen;