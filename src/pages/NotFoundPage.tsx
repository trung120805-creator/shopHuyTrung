import { Link } from "react-router";

export default function NotFoundPage() {
  return (
    <div className="container status not-found">
      <div className="not-found-code">404</div>
      <h2>Không tìm thấy trang</h2>
      <p>Đường dẫn bạn truy cập không tồn tại hoặc đã được di chuyển.</p>
      <Link to="/" className="btn">
        ← Về trang chủ
      </Link>
    </div>
  );
}
