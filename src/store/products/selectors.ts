import { createSelector } from '@reduxjs/toolkit';
import { RootState, Product, SortOption } from '../../types';
import { sortProducts, filterBySearch } from '../../utils/helpers';

const selectProductsState = (state: RootState) => state.products;

export const selectAllProducts = createSelector(selectProductsState, (s) => s.items);
export const selectProductsLoading = createSelector(selectProductsState, (s) => s.loading);
export const selectProductsLoadingMore = createSelector(selectProductsState, (s) => s.loadingMore);
export const selectProductsError = createSelector(selectProductsState, (s) => s.error);
export const selectProductsTotal = createSelector(selectProductsState, (s) => s.total);
export const selectCategories = createSelector(selectProductsState, (s) => s.categories);
export const selectSelectedCategory = createSelector(selectProductsState, (s) => s.selectedCategory);
export const selectSearchQuery = createSelector(selectProductsState, (s) => s.searchQuery);
export const selectSortOption = createSelector(selectProductsState, (s) => s.sortOption);
export const selectProductDetail = createSelector(selectProductsState, (s) => s.productDetail);
export const selectDetailLoading = createSelector(selectProductsState, (s) => s.detailLoading);
export const selectDetailError = createSelector(selectProductsState, (s) => s.detailError);

export const selectFilteredSortedProducts = createSelector(
    selectAllProducts,
    selectSearchQuery,
    selectSortOption,
    (products: Product[], query: string, sortOption: SortOption) =>
        sortProducts(filterBySearch(products, query), sortOption),
);