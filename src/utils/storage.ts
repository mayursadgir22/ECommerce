import AsyncStorage from '@react-native-async-storage/async-storage';
import { Product } from '../types';

const KEYS = {
    FAVOURITES: '@favourites',
} as const;

export const storage = {
    saveFavourites: async (favourites: Product[]): Promise<void> => {
        await AsyncStorage.setItem(KEYS.FAVOURITES, JSON.stringify(favourites));
    },
    loadFavourites: async (): Promise<Product[]> => {
        const data = await AsyncStorage.getItem(KEYS.FAVOURITES);
        return data ? (JSON.parse(data) as Product[]) : [];
    },
    clearFavourites: async (): Promise<void> => {
        await AsyncStorage.removeItem(KEYS.FAVOURITES);
    },
};