# MOD PROXY VIP — GitHub Pages

## Deploy
1. Upload toàn bộ nội dung thư mục này vào thư mục gốc repository, giữ nguyên `.github/workflows/pages.yml`.
2. Commit lên nhánh `main`.
3. Mở **Settings → Pages** và chọn **Source: GitHub Actions**.
4. Mở tab **Actions**, đợi workflow `Deploy MOD PROXY VIP to GitHub Pages` chạy xanh.
5. Lấy URL tại **Settings → Pages** hoặc phần deployment của workflow.

## Chỉnh danh sách proxy
Sửa `data/proxies.json`, giữ cấu trúc `{"updated":"...","proxies":[...]}` rồi commit lên `main`.

## Giới hạn
GitHub Pages chỉ host nội dung tĩnh HTML/CSS/JavaScript/JSON. Bản này có giao diện và danh sách dữ liệu công khai. Nó không chạy PHP, SQLite, đăng nhập bảo mật, lưu dữ liệu Admin, thanh toán, kiểm tra VIP phía máy chủ, tải tệp riêng tư hoặc proxy relay. Không đưa mật khẩu, API secret hay dữ liệu riêng tư vào repository công khai.
