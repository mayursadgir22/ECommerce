import { Product, SortOption } from '../types';

export const formatPrice = (price: number): string => `$${price.toFixed(2)}`;

export const calculateDiscountedPrice = (
    price: number,
    discountPercentage: number,
): string => {
    const discounted = price - (price * discountPercentage) / 100;
    return discounted.toFixed(2);
};

export const sortProducts = (products: Product[], sortOption: SortOption): Product[] => {
    const arr = [...products];
    switch (sortOption) {
        case 'price_asc':
            return arr.sort((a, b) => a.price - b.price);
        case 'price_desc':
            return arr.sort((a, b) => b.price - a.price);
        case 'rating_desc':
            return arr.sort((a, b) => b.rating - a.rating);
        case 'name_asc':
            return arr.sort((a, b) => a.title.localeCompare(b.title));
        case 'name_desc':
            return arr.sort((a, b) => b.title.localeCompare(a.title));
        default:
            return arr;
    }
};

export const filterBySearch = (products: Product[], query: string): Product[] => {
    if (!query || query.trim() === '') return products;
    const lower = query.toLowerCase();
    return products.filter(
        (p) =>
            p.title.toLowerCase().includes(lower) ||
            p.brand?.toLowerCase().includes(lower) ||
            p.category?.toLowerCase().includes(lower),
    );
};