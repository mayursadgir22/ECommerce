import { all, fork } from 'redux-saga/effects';
import { productsSaga } from './products/sagas';
import { favouritesSaga } from './favourites/sagas';

export function* rootSaga(): Generator {
    yield all([fork(productsSaga), fork(favouritesSaga)]);
}