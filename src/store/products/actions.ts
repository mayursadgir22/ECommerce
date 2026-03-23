import { Product, SortOption } from '../../types';

export const PRODUCTS_ACTION_TYPES = {
    FETCH_PRODUCTS_REQUEST: 'products/FETCH_PRODUCTS_REQUEST',
    FETCH_PRODUCTS_SUCCESS: 'products/FETCH_PRODUCTS_SUCCESS',
    FETCH_PRODUCTS_FAILURE: 'products/FETCH_PRODUCTS_FAILURE',
    FETCH_MORE_PRODUCTS_REQUEST: 'products/FETCH_MORE_PRODUCTS_REQUEST',
    FETCH_MORE_PRODUCTS_SUCCESS: 'products/FETCH_MORE_PRODUCTS_SUCCESS',
    FETCH_CATEGORIES_REQUEST: 'products/FETCH_CATEGORIES_REQUEST',
    FETCH_CATEGORIES_SUCCESS: 'products/FETCH_CATEGORIES_SUCCESS',
    SET_SELECTED_CATEGORY: 'products/SET_SELECTED_CATEGORY',
    SET_SEARCH_QUERY: 'products/SET_SEARCH_QUERY',
    SET_SORT_OPTION: 'products/SET_SORT_OPTION',
    FETCH_PRODUCT_DETAIL_REQUEST: 'products/FETCH_PRODUCT_DETAIL_REQUEST',
    FETCH_PRODUCT_DETAIL_SUCCESS: 'products/FETCH_PRODUCT_DETAIL_SUCCESS',
    FETCH_PRODUCT_DETAIL_FAILURE: 'products/FETCH_PRODUCT_DETAIL_FAILURE',
} as const;

type ActionTypes = typeof PRODUCTS_ACTION_TYPES;

export interface FetchProductsRequestAction {
    type: ActionTypes['FETCH_PRODUCTS_REQUEST'];
    payload: { category: string | null };
}
export interface FetchProductsSuccessAction {
    type: ActionTypes['FETCH_PRODUCTS_SUCCESS'];
    payload: { products: Product[]; total: number };
}
export interface FetchProductsFailureAction {
    type: ActionTypes['FETCH_PRODUCTS_FAILURE'];
    payload: { error: string };
}
export interface FetchMoreProductsRequestAction {
    type: ActionTypes['FETCH_MORE_PRODUCTS_REQUEST'];
    payload: { category: string | null; skip: number };
}
export interface FetchMoreProductsSuccessAction {
    type: ActionTypes['FETCH_MORE_PRODUCTS_SUCCESS'];
    payload: { products: Product[] };
}
export interface FetchCategoriesRequestAction {
    type: ActionTypes['FETCH_CATEGORIES_REQUEST'];
}
export interface FetchCategoriesSuccessAction {
    type: ActionTypes['FETCH_CATEGORIES_SUCCESS'];
    payload: { categories: string[] };
}
export interface SetSelectedCategoryAction {
    type: ActionTypes['SET_SELECTED_CATEGORY'];
    payload: { category: string | null };
}
export interface SetSearchQueryAction {
    type: ActionTypes['SET_SEARCH_QUERY'];
    payload: { query: string };
}
export interface SetSortOptionAction {
    type: ActionTypes['SET_SORT_OPTION'];
    payload: { sortOption: SortOption };
}
export interface FetchProductDetailRequestAction {
    type: ActionTypes['FETCH_PRODUCT_DETAIL_REQUEST'];
    payload: { id: number };
}
export interface FetchProductDetailSuccessAction {
    type: ActionTypes['FETCH_PRODUCT_DETAIL_SUCCESS'];
    payload: { product: Product };
}
export interface FetchProductDetailFailureAction {
    type: ActionTypes['FETCH_PRODUCT_DETAIL_FAILURE'];
    payload: { error: string };
}

export type ProductsAction =
    | FetchProductsRequestAction
    | FetchProductsSuccessAction
    | FetchProductsFailureAction
    | FetchMoreProductsRequestAction
    | FetchMoreProductsSuccessAction
    | FetchCategoriesRequestAction
    | FetchCategoriesSuccessAction
    | SetSelectedCategoryAction
    | SetSearchQueryAction
    | SetSortOptionAction
    | FetchProductDetailRequestAction
    | FetchProductDetailSuccessAction
    | FetchProductDetailFailureAction;

export const fetchProductsRequest = (category: string | null = null): FetchProductsRequestAction => ({
    type: PRODUCTS_ACTION_TYPES.FETCH_PRODUCTS_REQUEST,
    payload: { category },
});
export const fetchProductsSuccess = (products: Product[], total: number): FetchProductsSuccessAction => ({
    type: PRODUCTS_ACTION_TYPES.FETCH_PRODUCTS_SUCCESS,
    payload: { products, total },
});
export const fetchProductsFailure = (error: string): FetchProductsFailureAction => ({
    type: PRODUCTS_ACTION_TYPES.FETCH_PRODUCTS_FAILURE,
    payload: { error },
});
export const fetchMoreProductsRequest = (category: string | null, skip: number): FetchMoreProductsRequestAction => ({
    type: PRODUCTS_ACTION_TYPES.FETCH_MORE_PRODUCTS_REQUEST,
    payload: { category, skip },
});
export const fetchMoreProductsSuccess = (products: Product[]): FetchMoreProductsSuccessAction => ({
    type: PRODUCTS_ACTION_TYPES.FETCH_MORE_PRODUCTS_SUCCESS,
    payload: { products },
});
export const fetchCategoriesRequest = (): FetchCategoriesRequestAction => ({
    type: PRODUCTS_ACTION_TYPES.FETCH_CATEGORIES_REQUEST,
});
export const fetchCategoriesSuccess = (categories: string[]): FetchCategoriesSuccessAction => ({
    type: PRODUCTS_ACTION_TYPES.FETCH_CATEGORIES_SUCCESS,
    payload: { categories },
});
export const setSelectedCategory = (category: string | null): SetSelectedCategoryAction => ({
    type: PRODUCTS_ACTION_TYPES.SET_SELECTED_CATEGORY,
    payload: { category },
});
export const setSearchQuery = (query: string): SetSearchQueryAction => ({
    type: PRODUCTS_ACTION_TYPES.SET_SEARCH_QUERY,
    payload: { query },
});
export const setSortOption = (sortOption: SortOption): SetSortOptionAction => ({
    type: PRODUCTS_ACTION_TYPES.SET_SORT_OPTION,
    payload: { sortOption },
});
export const fetchProductDetailRequest = (id: number): FetchProductDetailRequestAction => ({
    type: PRODUCTS_ACTION_TYPES.FETCH_PRODUCT_DETAIL_REQUEST,
    payload: { id },
});
export const fetchProductDetailSuccess = (product: Product): FetchProductDetailSuccessAction => ({
    type: PRODUCTS_ACTION_TYPES.FETCH_PRODUCT_DETAIL_SUCCESS,
    payload: { product },
});
export const fetchProductDetailFailure = (error: string): FetchProductDetailFailureAction => ({
    type: PRODUCTS_ACTION_TYPES.FETCH_PRODUCT_DETAIL_FAILURE,
    payload: { error },
});