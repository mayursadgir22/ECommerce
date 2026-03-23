
import { CartState } from '../../types';
import { CartAction, CART_ACTION_TYPES } from './actions';

const initialState: CartState = { items: [] };

const cartReducer = (state: CartState = initialState, action: CartAction): CartState => {
    switch (action.type) {
        case CART_ACTION_TYPES.ADD_TO_CART: {
            const { product, quantity } = action.payload;
            const existing = state.items.find((i) => i.product.id === product.id);
            if (existing) {
                return state;
            }
            return { ...state, items: [...state.items, { product, quantity }] };
        }
        case CART_ACTION_TYPES.REMOVE_FROM_CART:
            return { ...state, items: state.items.filter((i) => i.product.id !== action.payload.productId) };

        case CART_ACTION_TYPES.INCREMENT_QUANTITY:
            return {
                ...state,
                items: state.items.map((i) =>
                    i.product.id === action.payload.productId ? { ...i, quantity: i.quantity + 1 } : i,
                ),
            };
        case CART_ACTION_TYPES.DECREMENT_QUANTITY:
            return {
                ...state,
                items: state.items
                    .map((i) =>
                        i.product.id === action.payload.productId ? { ...i, quantity: i.quantity - 1 } : i,
                    )
                    .filter((i) => i.quantity > 0),
            };
        case CART_ACTION_TYPES.MOVE_TO_FAVOURITES:
            return { ...state, items: state.items.filter((i) => i.product.id !== action.payload.productId) };

        case CART_ACTION_TYPES.CLEAR_CART:
            return initialState;

        default:
            return state;
    }
};

export default cartReducer;