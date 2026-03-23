import { ProductsState } from '../../types';
import { ProductsAction, PRODUCTS_ACTION_TYPES } from './actions';

const initialState: ProductsState = {
    items: [],
    total: 0,
    categories: [],
    selectedCategory: null,
    searchQuery: '',
    sortOption: 'default',
    loading: false,
    loadingMore: false,
    error: null,
    productDetail: null,
    detailLoading: false,
    detailError: null,
};

const productsReducer = (state: ProductsState = initialState, action: ProductsAction): ProductsState => {
    switch (action.type) {
        case PRODUCTS_ACTION_TYPES.FETCH_PRODUCTS_REQUEST:
            return { ...state, loading: true, error: null, items: [] };

        case PRODUCTS_ACTION_TYPES.FETCH_PRODUCTS_SUCCESS:
            return { ...state, loading: false, items: action.payload.products, total: action.payload.total };

        case PRODUCTS_ACTION_TYPES.FETCH_PRODUCTS_FAILURE:
            return { ...state, loading: false, error: action.payload.error };

        case PRODUCTS_ACTION_TYPES.FETCH_MORE_PRODUCTS_REQUEST:
            return { ...state, loadingMore: true };

        case PRODUCTS_ACTION_TYPES.FETCH_MORE_PRODUCTS_SUCCESS:
            return { ...state, loadingMore: false, items: [...state.items, ...action.payload.products] };

        case PRODUCTS_ACTION_TYPES.FETCH_CATEGORIES_SUCCESS:
            return { ...state, categories: action.payload.categories };

        case PRODUCTS_ACTION_TYPES.SET_SELECTED_CATEGORY:
            return { ...state, selectedCategory: action.payload.category };

        case PRODUCTS_ACTION_TYPES.SET_SEARCH_QUERY:
            return { ...state, searchQuery: action.payload.query };

        case PRODUCTS_ACTION_TYPES.SET_SORT_OPTION:
            return { ...state, sortOption: action.payload.sortOption };

        case PRODUCTS_ACTION_TYPES.FETCH_PRODUCT_DETAIL_REQUEST:
            return { ...state, detailLoading: true, detailError: null, productDetail: null };

        case PRODUCTS_ACTION_TYPES.FETCH_PRODUCT_DETAIL_SUCCESS:
            return { ...state, detailLoading: false, productDetail: action.payload.product };

        case PRODUCTS_ACTION_TYPES.FETCH_PRODUCT_DETAIL_FAILURE:
            return { ...state, detailLoading: false, detailError: action.payload.error };

        default:
            return state;
    }
};

export default productsReducer;