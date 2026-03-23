import { combineReducers } from 'redux';
import cartReducer from './cart/reducer';
import productsReducer from './products/reducer';

import favouritesReducer from './favourites/reducers';


const rootReducer = combineReducers({
    products: productsReducer,
    cart: cartReducer,
    favourites: favouritesReducer,
});

export default rootReducer;