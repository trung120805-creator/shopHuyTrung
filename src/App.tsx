import { useState } from "react";
import OceanBackground from "./components/OceanBackground";
import Header from "./components/Header";
import Banner from "./components/Banner";
import CategoryList from "./components/CategoryList";
import SearchBar from "./components/SearchBar";
import ProductList from "./components/ProductList";
import CartPanel from "./components/CartPanel";
import Footer from "./components/Footer";
import { products } from "./data/products";
import type { Product } from "./data/products";
import { filterProducts, getCategories } from "./utils/product";
import type { SortOrder } from "./utils/product";
import {
  addToCart,
  countItems,
  removeFromCart,
  updateQuantity,
} from "./utils/cart";
import type { CartItem } from "./utils/cart";
import "./App.css";

function App() {
  // State: dữ liệu thay đổi theo thao tác của người dùng
  const [cart, setCart] = useState<CartItem[]>([]);
  const [keyword, setKeyword] = useState("");
  const [category, setCategory] = useState("");
  const [sort, setSort] = useState<SortOrder | "">("");
  const [showCart, setShowCart] = useState(false);
  const [inStockOnly, setInStockOnly] = useState(false);

  // Giá trị suy ra từ state: tính lại mỗi lần render, không cần state riêng
  const filteredProducts = filterProducts(products, {
    keyword,
    category: category || undefined,
    sort: sort || undefined,
  });
  const visibleProducts = inStockOnly
    ? filteredProducts.filter((p) => p.stock > 0)
    : filteredProducts;

  // Hàm xử lý sự kiện: luôn tạo mảng mới, không sửa trực tiếp state cũ
  const handleAdd = (product: Product) => {
    setCart((prev) => addToCart(prev, product));
    setShowCart(true);
  };

  const handleChangeQuantity = (productId: number, quantity: number) => {
    setCart((prev) => updateQuantity(prev, productId, quantity));
  };

  const handleRemove = (productId: number) => {
    setCart((prev) => removeFromCart(prev, productId));
  };

  const handleClear = () => {
    setCart([]);
  };

  return (
    <>
      <OceanBackground />
      <Header
        cartCount={countItems(cart)}
        onCartClick={() => setShowCart(!showCart)}
      />
      <main>
        <Banner />
        <CategoryList
          selectedCategory={category || null}
          onSelectCategory={(selected) => setCategory(selected)}
        />
        <div id="products" className="products-stage">
          <SearchBar
            keyword={keyword}
            category={category}
            sort={sort}
            inStockOnly={inStockOnly}
            categories={getCategories(products)}
            onKeywordChange={setKeyword}
            onCategoryChange={setCategory}
            onSortChange={setSort}
            onInStockOnlyChange={setInStockOnly}
          />
          <ProductList
            key={`${keyword}-${category}-${sort}-${inStockOnly}`}
            title={category ? `Sản phẩm · ${category}` : "Sản phẩm"}
            items={visibleProducts}
            onAdd={handleAdd}
          />
        </div>
      </main>
      {showCart && (
        <CartPanel
          items={cart}
          onChangeQuantity={handleChangeQuantity}
          onRemove={handleRemove}
          onClear={handleClear}
          onClose={() => setShowCart(false)}
        />
      )}
      <Footer />
    </>
  );
}

export default App;
