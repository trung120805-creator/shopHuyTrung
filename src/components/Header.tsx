type Props = {
  cartCount: number;
  onCartClick: () => void;
};

export default function Header({ cartCount, onCartClick }: Props) {
  return (
    <header className="header">
      <div className="container header-inner">
        <a href="#top" className="logo">
          <span className="logo-mark" aria-hidden="true">🌊</span>
          Shop<span>HuyTrung</span>
        </a>

        <nav className="nav" aria-label="Điều hướng chính">
          <a href="#top">Trang chủ</a>
          <a href="#categories">Danh mục</a>
          <a href="#products">Sản phẩm</a>
          <a href="#footer">Liên hệ</a>
        </nav>

        <button type="button" className="cart-link" onClick={onCartClick}>
          <span aria-hidden="true">🛒</span>
          <span>Giỏ hàng ({cartCount})</span>
        </button>
      </div>
    </header>
  );
}
