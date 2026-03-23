import React, { useCallback } from 'react';
import { FlatList, View, StyleSheet, ListRenderItem } from 'react-native';
import { SPACING } from '../../constants/spacing';
import COLORS from '../../constants/colors';
import { FONT_SIZE } from '../../constants/spacing';

import { Product, SortOption } from '../../types';
import STRINGS from '../../constants/strings';
import FavouriteItem from '../molecules/FavouriteItem';
import AppText from '../atoms/AppText';
import SearchBar from '../molecules/SearchBar';
import SortPicker from '../molecules/SortPicker';

interface FavouriteListProps {
    items: Product[];
    searchQuery: string;
    sortOption: SortOption;
    onRemove: (id: number) => void;
    onAddToCart: (product: Product) => void;
    onSearchChange: (query: string) => void;
    onSortChange: (sort: SortOption) => void;
    onEndReached: () => void;
}

const FavouriteList: React.FC<FavouriteListProps> = ({
    items,
    searchQuery,
    sortOption,
    onRemove,
    onAddToCart,
    onSearchChange,
    onSortChange,
    onEndReached,
}) => {
    const renderItem: ListRenderItem<Product> = useCallback(
        ({ item }) => (
            <FavouriteItem product={item} onRemove={onRemove} onAddToCart={onAddToCart} />
        ),
        [onRemove, onAddToCart],
    );

    const renderEmpty = () => (
        <View style={styles.emptyContainer}>
            <AppText style={styles.emptyIcon}>♡</AppText>
            <AppText variant="subheading">{STRINGS.labels.noFavourites}</AppText>
        </View>
    );

    const ListHeader = (
        <View style={styles.header}>
            <SearchBar
                value={searchQuery}
                onChangeText={onSearchChange}
                placeholder={STRINGS.labels.searchFavourites}
            />
            <View style={styles.sortRow}>
                <AppText style={styles.countText}>{items.length} items</AppText>
                <SortPicker selected={sortOption} onSelect={onSortChange} />
            </View>
        </View>
    );

    return (
        <FlatList
            data={items}
            renderItem={renderItem}
            keyExtractor={(item) => String(item.id)}
            contentContainerStyle={styles.list}
            ListHeaderComponent={ListHeader}
            ListEmptyComponent={renderEmpty}
            onEndReached={onEndReached}
            onEndReachedThreshold={0.5}
            showsVerticalScrollIndicator={false}
        />
    );
};

const styles = StyleSheet.create({
    list: {
        paddingBottom: SPACING.huge,
    },
    header: {
        paddingTop: SPACING.sm,
    },
    sortRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingLeft: SPACING.lg,
        marginBottom: SPACING.md,
    },
    countText: {
        fontSize: FONT_SIZE.sm,
        color: COLORS.text.secondary,
    },
    emptyContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        paddingTop: 120,
        gap: SPACING.md,
    },
    emptyIcon: {
        fontSize: 64,
        color: COLORS.grey[300],
    },
});

export default FavouriteList;