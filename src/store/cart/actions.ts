import { Product } from '../../types';

export const CART_ACTION_TYPES = {
    ADD_TO_CART: 'cart/ADD_TO_CART',
    REMOVE_FROM_CART: 'cart/REMOVE_FROM_CART',
    INCREMENT_QUANTITY: 'cart/INCREMENT_QUANTITY',
    DECREMENT_QUANTITY: 'cart/DECREMENT_QUANTITY',
    MOVE_TO_FAVOURITES: 'cart/MOVE_TO_FAVOURITES',
    CLEAR_CART: 'cart/CLEAR_CART',
} as const;

type ActionTypes = typeof CART_ACTION_TYPES;

export interface AddToCartAction { type: ActionTypes['ADD_TO_CART']; payload: { product: Product; quantity: number } }
export interface RemoveFromCartAction { type: ActionTypes['REMOVE_FROM_CART']; payload: { productId: number } }
export interface IncrementQuantityAction { type: ActionTypes['INCREMENT_QUANTITY']; payload: { productId: number } }
export interface DecrementQuantityAction { type: ActionTypes['DECREMENT_QUANTITY']; payload: { productId: number } }
export interface MoveToFavouritesAction { type: ActionTypes['MOVE_TO_FAVOURITES']; payload: { productId: number } }
export interface ClearCartAction { type: ActionTypes['CLEAR_CART'] }

export type CartAction =
    | AddToCartAction | RemoveFromCartAction | IncrementQuantityAction
    | DecrementQuantityAction | MoveToFavouritesAction | ClearCartAction;

export const addToCart = (product: Product, quantity = 1): AddToCartAction => ({
    type: CART_ACTION_TYPES.ADD_TO_CART,
    payload: { product, quantity },
});
export const removeFromCart = (productId: number): RemoveFromCartAction => ({
    type: CART_ACTION_TYPES.REMOVE_FROM_CART,
    payload: { productId },
});
export const incrementQuantity = (productId: number): IncrementQuantityAction => ({
    type: CART_ACTION_TYPES.INCREMENT_QUANTITY,
    payload: { productId },
});
export const decrementQuantity = (productId: number): DecrementQuantityAction => ({
    type: CART_ACTION_TYPES.DECREMENT_QUANTITY,
    payload: { productId },
});
export const moveToFavourites = (productId: number): MoveToFavouritesAction => ({
    type: CART_ACTION_TYPES.MOVE_TO_FAVOURITES,
    payload: { productId },
});
export const clearCart = (): ClearCartAction => ({
    type: CART_ACTION_TYPES.CLEAR_CART,
});