import { call, put, takeLatest, takeEvery } from 'redux-saga/effects';
import api from '../../services/api';
import {
    PRODUCTS_ACTION_TYPES,
    FetchProductsRequestAction,
    FetchMoreProductsRequestAction,
    FetchProductDetailRequestAction,
    fetchProductsSuccess,
    fetchProductsFailure,
    fetchMoreProductsSuccess,
    fetchCategoriesSuccess,
    fetchProductDetailSuccess,
    fetchProductDetailFailure,
} from './actions';

function* fetchProductsSaga(action: FetchProductsRequestAction): Generator {
    try {
        const { category } = action.payload;
        const data: any = category
            ? yield call(api.getProductsByCategory, category, 0, 10)
            : yield call(api.getProducts, 0, 10);
        yield put(fetchProductsSuccess(data.products, data.total));
    } catch (error: any) {
        yield put(fetchProductsFailure(error.message));
    }
}

function* fetchMoreProductsSaga(action: FetchMoreProductsRequestAction): Generator {
    try {
        const { category, skip } = action.payload;
        const data: any = category
            ? yield call(api.getProductsByCategory, category, skip, 10)
            : yield call(api.getProducts, skip, 10);
        yield put(fetchMoreProductsSuccess(data.products));
    } catch {
        // silently fail for pagination
    }
}

function* fetchCategoriesSaga(): Generator {
    try {
        const categories: any = yield call(api.getCategories);
        yield put(fetchCategoriesSuccess(categories));
    } catch {
        // silently fail
    }
}

function* fetchProductDetailSaga(action: FetchProductDetailRequestAction): Generator {
    try {
        const product: any = yield call(api.getProductById, action.payload.id);
        yield put(fetchProductDetailSuccess(product));
    } catch (error: any) {
        yield put(fetchProductDetailFailure(error.message));
    }
}

export function* productsSaga(): Generator {
    yield takeLatest(PRODUCTS_ACTION_TYPES.FETCH_PRODUCTS_REQUEST, fetchProductsSaga);
    yield takeEvery(PRODUCTS_ACTION_TYPES.FETCH_MORE_PRODUCTS_REQUEST, fetchMoreProductsSaga);
    yield takeLatest(PRODUCTS_ACTION_TYPES.FETCH_CATEGORIES_REQUEST, fetchCategoriesSaga);
    yield takeLatest(PRODUCTS_ACTION_TYPES.FETCH_PRODUCT_DETAIL_REQUEST, fetchProductDetailSaga);
}