import type { Category, ProductSort } from "../types/api";

type Props = {
  keyword: string;
  categoryId: string;
  sort: ProductSort;
  categories: Category[];
  onKeywordChange: (value: string) => void;
  onCategoryChange: (value: string) => void;
  onSortChange: (value: ProductSort) => void;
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
          value={props.categoryId}
          onChange={(e) => props.onCategoryChange(e.target.value)}
          aria-label="Lọc theo danh mục"
        >
          <option value="">Tất cả danh mục</option>
          {props.categories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>

        <select
          value={props.sort}
          onChange={(e) => props.onSortChange(e.target.value as ProductSort)}
          aria-label="Sắp xếp"
        >
          <option value="newest">Mới nhất</option>
          <option value="price_asc">Giá tăng dần</option>
          <option value="price_desc">Giá giảm dần</option>
        </select>
      </div>
    </div>
  );
}
