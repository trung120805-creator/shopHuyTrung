import type { SortOrder } from "../utils/product";

type Props = {
  keyword: string;
  category: string;
  sort: SortOrder | "";
  inStockOnly: boolean;
  categories: string[];
  onKeywordChange: (value: string) => void;
  onCategoryChange: (value: string) => void;
  onSortChange: (value: SortOrder | "") => void;
  onInStockOnlyChange: (checked: boolean) => void;
};

export default function SearchBar(props: Props) {
  return (
    <div className="container search-bar-wrap">
      <div className="search-bar">
        <label className="search-field">
          <span className="search-field-icon" aria-hidden="true">
            ⌕
          </span>
          <input
            type="text"
            placeholder="Tìm sản phẩm..."
            value={props.keyword}
            onChange={(e) => props.onKeywordChange(e.target.value)}
            aria-label="Tìm sản phẩm"
          />
        </label>

        <select
          value={props.category}
          onChange={(e) => props.onCategoryChange(e.target.value)}
          aria-label="Lọc theo danh mục"
        >
          <option value="">Tất cả danh mục</option>
          {props.categories.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>

        <select
          value={props.sort}
          onChange={(e) => props.onSortChange(e.target.value as SortOrder | "")}
          aria-label="Sắp xếp theo giá"
        >
          <option value="">Sắp xếp mặc định</option>
          <option value="asc">Giá tăng dần</option>
          <option value="desc">Giá giảm dần</option>
        </select>

        <label className="stock-filter">
          <input
            type="checkbox"
            checked={props.inStockOnly}
            onChange={(e) => props.onInStockOnlyChange(e.target.checked)}
          />
          <span>Chỉ hiện sản phẩm còn hàng</span>
        </label>
      </div>
    </div>
  );
}
