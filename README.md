# Bình Minh – Dị Giới | Website chính thức

Website tĩnh của Khabanana. Chỉ chứa HTML/CSS/JS và tư liệu minh họa trích từ game 0.15.2. Không chứa dự án Godot, save, âm nhạc cá nhân hoặc file cài đặt game.

## GitHub Pages
Tạo repository `binh-minh-di-gioi`, upload toàn bộ thư mục này vào root của nhánh main. Vào Settings → Pages → Build and deployment → Deploy from a branch → main / (root) → Save. Dùng URL GitHub cung cấp.

## Cập nhật game
1. Cập nhật dự án Godot, xuất EXE/PCK mới, test trên Windows; giữ tên ứng dụng và định danh save.
2. Sửa version trong ISS, luôn giữ AppId. Compile Setup mới, kiểm thử cài đè cùng thư mục.
3. Upload Setup lên thư mục Drive phát hành, chia sẻ quyền xem/tải đúng đối tượng.
4. Chỉnh release.js: version, label, size, file, download, folder, notes.
5. Commit release.js lên GitHub. Website cập nhật sau khi Pages triển khai. Người chơi tải bộ cài mới và cài đè; không phải dùng bản vá dành cho developer.
6. Nếu cơ chế hoặc chỉ số game đổi, cập nhật game-data.js và hình ảnh tương ứng. Các giá trị hiện tại là dữ liệu gốc 0.15.2, không phải chỉ số được tăng theo trận.

### Danh bạ NPC
- `npc-data.js`: hồ sơ theo dữ liệu game 0.15.2 (tên, khu vực, vai trò, ảnh, gợi ý).
- `npc.js`: danh sách, lọc, tìm không dấu và xem chi tiết.
- `assets/npcs/`: sprite từ game; các ảnh giống nhau dùng chung tệp.
- `assets/fonts/bm-display-vn.ttf`: phiên bản Bebas Neue mở rộng tiếng Việt dành cho hero; kèm giấy phép OFL.
