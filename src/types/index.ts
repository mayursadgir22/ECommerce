export interface ProductReview {
    rating: number;
    comment: string;
    date: string;
    reviewerName: string;
    reviewerEmail: string;
}

export interface ProductDimensions {
    width: number;
    height: number;
    depth: number;
}

export interface ProductMeta {
    createdAt: string;
    updatedAt: string;
    barcode: string;
    qrCode: string;
}

export interface Product {
    id: number;
    title: string;
    description: string;
    category: string;
    price: number;
    discountPercentage: number;
    rating: number;
    stock: number;
    tags: string[];
    brand: string;
    sku: string;
    weight: number;
    dimensions: ProductDimensions;
    warrantyInformation: string;
    shippingInformation: string;
    availabilityStatus: string;
    reviews: ProductReview[];
    returnPolicy: string;
    minimumOrderQuantity: number;
    meta: ProductMeta;
    images: string[];
    thumbnail: string;
}

export interface CartItem {
    product: Product;
    quantity: number;
}

export interface CartPriceSplitItem {
    id: number;
    title: string;
    quantity: number;
    unitPrice: number;
    discountedUnit: number;
    totalOriginal: number;
    totalDiscounted: number;
}

export interface CartTotals {
    totalOriginal: string;
    totalDiscounted: string;
    totalSavings: string;
}

export type SortOption =
    | 'default'
    | 'price_asc'
    | 'price_desc'
    | 'rating_desc'
    | 'name_asc'
    | 'name_desc';

export interface ProductsState {
    items: Product[];
    total: number;
    categories: string[];
    selectedCategory: string | null;
    searchQuery: string;
    sortOption: SortOption;
    loading: boolean;
    loadingMore: boolean;
    error: string | null;
    productDetail: Product | null;
    detailLoading: boolean;
    detailError: string | null;
}

export interface CartState {
    items: CartItem[];
}

export interface FavouritesState {
    items: Product[];
    searchQuery: string;
    sortOption: SortOption;
}

export interface RootState {
    products: ProductsState;
    cart: CartState;
    favourites: FavouritesState;
}