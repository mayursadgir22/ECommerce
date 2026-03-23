import { combineReducers } from 'redux';
import cartReducer from './cart/reducer';
import productsReducer from './products/reducer';

import { RootState } from '../types';
import favouritesReducer from './favourites/reducers';


const rootReducer = combineReducers<RootState>({
    products: productsReducer,
    cart: cartReducer,
    favourites: favouritesReducer,
});

export default rootReducer;