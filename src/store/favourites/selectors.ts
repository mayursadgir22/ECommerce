import { createSelector } from '@reduxjs/toolkit';
import { RootState, Product, SortOption } from '../../types';
import { sortProducts, filterBySearch } from '../../utils/helpers';

const selectFavouritesState = (state: RootState) => state.favourites;

export const selectFavouriteItems = createSelector(selectFavouritesState, (s) => s.items);
export const selectFavouritesSearchQuery = createSelector(selectFavouritesState, (s) => s.searchQuery);
export const selectFavouritesSortOption = createSelector(selectFavouritesState, (s) => s.sortOption);
export const selectFavouritesCount = createSelector(selectFavouriteItems, (items) => items.length);

export const selectIsFavourite = (productId: number) =>
    createSelector(selectFavouriteItems, (items) => items.some((p) => p.id === productId));

export const selectFilteredSortedFavourites = createSelector(
    selectFavouriteItems,
    selectFavouritesSearchQuery,
    selectFavouritesSortOption,
    (items: Product[], query: string, sortOption: SortOption) =>
        sortProducts(filterBySearch(items, query), sortOption),
);