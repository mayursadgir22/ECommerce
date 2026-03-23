import { FavouritesState } from '../../types';
import { FavouritesAction, FAVOURITES_ACTION_TYPES } from './actions';

const initialState: FavouritesState = {
    items: [],
    searchQuery: '',
    sortOption: 'default',
};

const favouritesReducer = (state: FavouritesState = initialState, action: FavouritesAction): FavouritesState => {
    switch (action.type) {
        case FAVOURITES_ACTION_TYPES.LOAD_FAVOURITES_SUCCESS:
            return { ...state, items: action.payload.favourites };

        case FAVOURITES_ACTION_TYPES.ADD_FAVOURITE: {
            const exists = state.items.find((p) => p.id === action.payload.product.id);
            if (exists) return state;
            return { ...state, items: [...state.items, action.payload.product] };
        }
        case FAVOURITES_ACTION_TYPES.REMOVE_FAVOURITE:
            return { ...state, items: state.items.filter((p) => p.id !== action.payload.productId) };

        case FAVOURITES_ACTION_TYPES.SET_SEARCH_QUERY:
            return { ...state, searchQuery: action.payload.query };

        case FAVOURITES_ACTION_TYPES.SET_SORT_OPTION:
            return { ...state, sortOption: action.payload.sortOption };

        default:
            return state;
    }
};

export default favouritesReducer;