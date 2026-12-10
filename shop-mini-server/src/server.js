import app from "./app.js";
import { supabase } from "./lib/supabase.js";

const PORT = process.env.PORT || 4000;

// Thử kết nối Supabase trước khi mở cổng
const { error } = await supabase.from("categories").select("id").limit(1);
if (error) {
  console.error("Không kết nối được Supabase:", error.message);
  process.exit(1);
}
console.log("Đã kết nối Supabase: shopmini");

app.listen(PORT, () => {
  console.log(`ShopMini API đang chạy tại http://localhost:${PORT}`);
});
