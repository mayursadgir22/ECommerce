import React, { useCallback, useRef } from 'react';
import { Alert, StyleSheet, View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';

import FavouriteList from '../components/oragnisms/FavouriteList';
import COLORS from '../constants/colors';
import STRINGS from '../constants/strings';
import { AppDispatch } from '../store';
import { addToCart } from '../store/cart/actions';
import { removeFavourite, setFavouritesSearchQuery, setFavouritesSortOption } from '../store/favourites/actions';
import { selectFavouriteItems, selectFavouritesSearchQuery, selectFavouritesSortOption, selectFilteredSortedFavourites } from '../store/favourites/selectors';
import { Product, SortOption } from '../types';

const PAGE_SIZE = 10;

const FavouritesScreen: React.FC = () => {
    const dispatch = useDispatch<AppDispatch>();
    const allItems = useSelector(selectFavouriteItems);
    const filteredItems = useSelector(selectFilteredSortedFavourites);
    const searchQuery = useSelector(selectFavouritesSearchQuery);
    const sortOption = useSelector(selectFavouritesSortOption);

    const displayCountRef = useRef(PAGE_SIZE);
    const [displayCount, setDisplayCount] = React.useState(PAGE_SIZE);

    const displayedItems = filteredItems.slice(0, displayCount);

    const handleRemove = useCallback(
        (productId: number) => {
            Alert.alert('Remove', 'Remove from favourites?', [
                { text: 'Cancel', style: 'cancel' },
                {
                    text: 'Remove',
                    style: 'destructive',
                    onPress: () => dispatch(removeFavourite(productId)),
                },
            ]);
        },
        [dispatch],
    );

    const handleAddToCart = useCallback(
        (product: Product) => {
            if (product.stock === 0) {
                Alert.alert('Out of Stock', STRINGS.labels.outOfStock);
                return;
            }
            dispatch(addToCart(product, product.minimumOrderQuantity));
            Alert.alert('Success', 'Added to cart');
        },
        [dispatch],
    );

    const handleSearchChange = useCallback(
        (query: string) => {
            dispatch(setFavouritesSearchQuery(query));
            setDisplayCount(PAGE_SIZE);
        },
        [dispatch],
    );

    const handleSortChange = useCallback(
        (sort: SortOption) => {
            dispatch(setFavouritesSortOption(sort));
            setDisplayCount(PAGE_SIZE);
        },
        [dispatch],
    );

    const handleEndReached = useCallback(() => {
        if (displayCount < filteredItems.length) {
            setDisplayCount((prev) => prev + PAGE_SIZE);
        }
    }, [displayCount, filteredItems.length]);

    return (
        <View style={styles.container}>
            <FavouriteList
                items={displayedItems}
                searchQuery={searchQuery}
                sortOption={sortOption}
                onRemove={handleRemove}
                onAddToCart={handleAddToCart}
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
});

export default FavouritesScreen;