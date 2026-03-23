import { call, put, takeEvery, takeLatest, select } from 'redux-saga/effects';
import { storage } from '../../utils/storage';
import {
    FAVOURITES_ACTION_TYPES,
    loadFavouritesSuccess,
} from './actions';
import { selectFavouriteItems } from './selectors';
import { Product } from '../../types';

function* loadFavouritesSaga(): Generator {
    try {
        const favourites: Product[] = (yield call(storage.loadFavourites)) as Product[];
        yield put(loadFavouritesSuccess(favourites));
    } catch {
        yield put(loadFavouritesSuccess([]));
    }
}

function* persistFavouritesSaga(): Generator {
    try {
        const items = (yield select(selectFavouriteItems)) as Product[];
        yield call(storage.saveFavourites, items);
    } catch {
        // silently fail
    }
}

export function* favouritesSaga(): Generator {
    yield takeLatest(FAVOURITES_ACTION_TYPES.LOAD_FAVOURITES, loadFavouritesSaga);
    yield takeEvery(FAVOURITES_ACTION_TYPES.ADD_FAVOURITE, persistFavouritesSaga);
    yield takeEvery(FAVOURITES_ACTION_TYPES.REMOVE_FAVOURITE, persistFavouritesSaga);
}