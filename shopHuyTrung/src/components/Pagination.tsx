import { useEffect, useState } from "react";
import type { FormEvent } from "react";

type Props = {
  page: number;
  totalPages: number;
  onChange: (page: number) => void;
};

export default function Pagination({ page, totalPages, onChange }: Props) {
  const [inputPage, setInputPage] = useState(String(page));

  useEffect(() => {
    setInputPage(String(page));
  }, [page]);

  if (totalPages <= 1) return null;

  const handleJump = (e: FormEvent) => {
    e.preventDefault();
    const target = Number(inputPage);
    if (Number.isNaN(target)) return;
    const clamped = Math.max(1, Math.min(totalPages, Math.floor(target)));
    setInputPage(String(clamped));
    if (clamped !== page) {
      onChange(clamped);
    }
  };

  return (
    <div className="container pagination">
      <button
        type="button"
        className="btn btn-ghost"
        disabled={page <= 1}
        onClick={() => onChange(page - 1)}
      >
        ← Trước
      </button>

      <form className="page-jump-form" onSubmit={handleJump}>
        <span>Trang</span>
        <input
          type="number"
          min={1}
          max={totalPages}
          value={inputPage}
          onChange={(e) => setInputPage(e.target.value)}
          aria-label="Nhập số trang"
          className="page-jump-input"
        />
        <span>/ {totalPages}</span>
        <button type="submit" className="btn-page-go">
          Đi
        </button>
      </form>

      <button
        type="button"
        className="btn btn-ghost"
        disabled={page >= totalPages}
        onClick={() => onChange(page + 1)}
      >
        Sau →
      </button>
    </div>
  );
}
