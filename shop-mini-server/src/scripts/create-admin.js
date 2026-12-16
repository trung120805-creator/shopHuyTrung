import bcrypt from "bcryptjs";
import * as User from "../models/user.model.js";

const [email, password, fullName = "Quản trị viên"] = process.argv.slice(2);
if (!email || !password) {
  console.log('Cách dùng: npm run create-admin -- admin@shopmini.vn MatKhau123 "Quản trị viên"');
  process.exit(1);
}

const passwordHash = await bcrypt.hash(password, 10);
await User.upsertAdmin({
  fullName,
  email: email.toLowerCase(),
  passwordHash,
});
console.log(`Đã tạo/cập nhật admin: ${email}`);
