import { Product } from '../types';

const BASE_URL = 'https://dummyjson.com';

interface ProductsResponse {
    products: Product[];
    total: number;
    skip: number;
    limit: number;
}

const buildUrl = (path: string): string => `${BASE_URL}${path}`;

const handleResponse = async <T>(response: Response): Promise<T> => {
    if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
    }
    return response.json() as Promise<T>;
};

const api = {
    getProducts: (skip = 0, limit = 10): Promise<ProductsResponse> =>
        fetch(buildUrl(`/products?limit=${limit}&skip=${skip}`)).then(
            handleResponse<ProductsResponse>,
        ),

    getProductsByCategory: (category: string, skip = 0, limit = 10): Promise<ProductsResponse> =>
        fetch(buildUrl(`/products/category/${category}?limit=${limit}&skip=${skip}`)).then(
            handleResponse<ProductsResponse>,
        ),

    searchProducts: (query: string): Promise<ProductsResponse> =>
        fetch(buildUrl(`/products/search?q=${encodeURIComponent(query)}`)).then(
            handleResponse<ProductsResponse>,
        ),

    getProductById: (id: number): Promise<Product> =>
        fetch(buildUrl(`/products/${id}`)).then(handleResponse<Product>),

    getCategories: (): Promise<string[]> =>
        fetch(buildUrl('/products/category-list')).then(handleResponse<string[]>),
};

export default api;