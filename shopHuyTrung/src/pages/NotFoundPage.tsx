import OceanStatusCard from "../components/OceanStatusCard";

export default function NotFoundPage() {
  return (
    <OceanStatusCard
      pill="Lỗi điều hướng · 404"
      icon="🧭"
      code="404"
      title="Không tìm thấy trang"
      description="Đường dẫn bạn truy cập không tồn tại, đã bị thay đổi hoặc vừa trôi dạt khỏi hải trình của ShopHuyTrung."
    />
  );
}
