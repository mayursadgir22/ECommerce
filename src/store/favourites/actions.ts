// import { Product, SortOption } from '../../types';

import { Product, SortOption } from "../../types";

// import { Product, SortOption } from "../../types";

export const FAVOURITES_ACTION_TYPES = {
    ADD_FAVOURITE: 'favourites/ADD_FAVOURITE',
    REMOVE_FAVOURITE: 'favourites/REMOVE_FAVOURITE',
    LOAD_FAVOURITES: 'favourites/LOAD_FAVOURITES',
    LOAD_FAVOURITES_SUCCESS: 'favourites/LOAD_FAVOURITES_SUCCESS',
    SET_SEARCH_QUERY: 'favourites/SET_SEARCH_QUERY',
    SET_SORT_OPTION: 'favourites/SET_SORT_OPTION',
} as const;

type ActionTypes = typeof FAVOURITES_ACTION_TYPES;

export interface AddFavouriteAction { type: ActionTypes['ADD_FAVOURITE']; payload: { product: Product } }
export interface RemoveFavouriteAction { type: ActionTypes['REMOVE_FAVOURITE']; payload: { productId: number } }
export interface LoadFavouritesAction { type: ActionTypes['LOAD_FAVOURITES'] }
export interface LoadFavouritesSuccessAction { type: ActionTypes['LOAD_FAVOURITES_SUCCESS']; payload: { favourites: Product[] } }
export interface SetFavSearchQueryAction { type: ActionTypes['SET_SEARCH_QUERY']; payload: { query: string } }
export interface SetFavSortOptionAction { type: ActionTypes['SET_SORT_OPTION']; payload: { sortOption: SortOption } }

export type FavouritesAction =
    | AddFavouriteAction | RemoveFavouriteAction | LoadFavouritesAction
    | LoadFavouritesSuccessAction | SetFavSearchQueryAction | SetFavSortOptionAction;

export const addFavourite = (product: Product): AddFavouriteAction => ({
    type: FAVOURITES_ACTION_TYPES.ADD_FAVOURITE, payload: { product },
});
export const removeFavourite = (productId: number): RemoveFavouriteAction => ({
    type: FAVOURITES_ACTION_TYPES.REMOVE_FAVOURITE, payload: { productId },
});
export const loadFavourites = (): LoadFavouritesAction => ({
    type: FAVOURITES_ACTION_TYPES.LOAD_FAVOURITES,
});
export const loadFavouritesSuccess = (favourites: Product[]): LoadFavouritesSuccessAction => ({
    type: FAVOURITES_ACTION_TYPES.LOAD_FAVOURITES_SUCCESS, payload: { favourites },
});
export const setFavouritesSearchQuery = (query: string): SetFavSearchQueryAction => ({
    type: FAVOURITES_ACTION_TYPES.SET_SEARCH_QUERY, payload: { query },
});
export const setFavouritesSortOption = (sortOption: SortOption): SetFavSortOptionAction => ({
    type: FAVOURITES_ACTION_TYPES.SET_SORT_OPTION, payload: { sortOption },
});