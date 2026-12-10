export type Product = {
  id: number;
  name: string;
  price: number;
  image: string;
  category: string;
  stock: number;
  description?: string;
};

// Lab 4: dữ liệu chính lấy từ /data/products.json qua productService.
export const products: Product[] = [];
