import React, { useCallback } from 'react';
import {
    FlatList,
    View,
    TouchableOpacity,
    ScrollView,
    StyleSheet,
    ListRenderItem,
} from 'react-native';
import COLORS from '../../constants/colors';
import { SPACING, BORDER_RADIUS, FONT_SIZE, FONT_WEIGHT } from '../../constants/spacing';

import { Product, SortOption } from '../../types';
import STRINGS from '../../constants/strings';
import ProductCard from '../molecules/ProductCard';
import Loader from '../atoms/Loader';
import AppText from '../atoms/AppText';
import SearchBar from '../molecules/SearchBar';
import SortPicker from '../molecules/SortPicker';

interface ProductListProps {
    products: Product[];
    categories: string[];
    selectedCategory: string | null;
    searchQuery: string;
    sortOption: SortOption;
    loading: boolean;
    loadingMore: boolean;
    onProductPress: (product: Product) => void;
    onCategorySelect: (category: string | null) => void;
    onSearchChange: (query: string) => void;
    onSortChange: (sort: SortOption) => void;
    onEndReached: () => void;
}

const ProductList: React.FC<ProductListProps> = ({
    products,
    categories,
    selectedCategory,
    searchQuery,
    sortOption,
    loading,
    loadingMore,
    onProductPress,
    onCategorySelect,
    onSearchChange,
    onSortChange,
    onEndReached,
}) => {
    const renderItem: ListRenderItem<Product> = useCallback(
        ({ item }) => <ProductCard product={item} onPress={onProductPress} />,
        [onProductPress],
    );

    const keyExtractor = useCallback((item: Product) => String(item.id), []);

    const renderFooter = () => {
        if (!loadingMore) return null;
        return <Loader size="small" />;
    };

    const renderEmpty = () => {
        if (loading) return null;
        return (
            <View style={styles.emptyContainer}>
                <AppText style={styles.emptyText}>{STRINGS.labels.noProducts}</AppText>
            </View>
        );
    };

    const ListHeader = (
        <>
            <SearchBar
                value={searchQuery}
                onChangeText={onSearchChange}
                placeholder={STRINGS.labels.search}
            />
            <View style={styles.filterRow}>
                <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={styles.categoriesContainer}
                >
                    <TouchableOpacity
                        style={[styles.chip, selectedCategory === null && styles.chipActive]}
                        onPress={() => onCategorySelect(null)}
                    >
                        <AppText style={[styles.chipText, selectedCategory === null && styles.chipTextActive]}>
                            {STRINGS.labels.allCategories}
                        </AppText>
                    </TouchableOpacity>
                    {categories.map((cat) => (
                        <TouchableOpacity
                            key={cat}
                            style={[styles.chip, selectedCategory === cat && styles.chipActive]}
                            onPress={() => onCategorySelect(cat)}
                        >
                            <AppText
                                style={[styles.chipText, selectedCategory === cat && styles.chipTextActive]}
                            >
                                {cat}
                            </AppText>
                        </TouchableOpacity>
                    ))}
                </ScrollView>
                <SortPicker selected={sortOption} onSelect={onSortChange} />
            </View>
        </>
    );

    if (loading) return <Loader fullScreen />;

    return (
        <FlatList
            data={products}
            renderItem={renderItem}
            keyExtractor={keyExtractor}
            numColumns={2}
            columnWrapperStyle={styles.row}
            contentContainerStyle={styles.list}
            ListHeaderComponent={ListHeader}
            ListFooterComponent={renderFooter}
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
    row: {
        justifyContent: 'space-between',
        paddingHorizontal: SPACING.lg,
    },
    filterRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: SPACING.md,
    },
    categoriesContainer: {
        paddingLeft: SPACING.lg,
        paddingRight: SPACING.sm,
        gap: SPACING.sm,
        flexDirection: 'row',
    },
    chip: {
        paddingHorizontal: SPACING.md,
        paddingVertical: SPACING.xs,
        borderRadius: BORDER_RADIUS.circle,
        borderWidth: 1,
        borderColor: COLORS.border,
        backgroundColor: COLORS.white,
    },
    chipActive: {
        backgroundColor: COLORS.primary,
        borderColor: COLORS.primary,
    },
    chipText: {
        fontSize: FONT_SIZE.xs,
        color: COLORS.text.secondary,
        textTransform: 'capitalize',
        fontWeight: FONT_WEIGHT.medium,
    },
    chipTextActive: {
        color: COLORS.white,
        fontWeight: FONT_WEIGHT.semiBold,
    },
    emptyContainer: {
        alignItems: 'center',
        paddingTop: SPACING.huge,
    },
    emptyText: {
        color: COLORS.text.tertiary,
        fontSize: FONT_SIZE.md,
    },
});

export default ProductList;