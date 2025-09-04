# English Vocabulary Widget

Một tiện ích mở rộng trình duyệt giúp học từ vựng tiếng Anh một cách tự động và thú vị.

## 🎯 Tính năng chính

- **Hiển thị từ vựng tự động**: Widget hiển thị từ vựng tiếng Anh ngẫu nhiên theo khoảng thời gian đã cài đặt
- **Nghĩa tiếng Việt**: Mỗi từ vựng đều có nghĩa tiếng Việt rõ ràng
- **Câu ví dụ**: Kèm theo câu ví dụ thực tế để dễ hiểu ngữ cảnh
- **Tùy chỉnh tần suất**: Có thể điều chỉnh tần suất hiển thị từ 5 phút đến 1 giờ
- **Giao diện đẹp**: Thiết kế hiện đại với hiệu ứng gradient và animation mượt mà

## 📦 Cách cài đặt

### Cài đặt từ mã nguồn:

1. **Tải mã nguồn**: Clone hoặc tải về thư mục này
2. **Mở Chrome**: Mở trình duyệt Chrome hoặc Edge
3. **Truy cập Extensions**: Gõ `chrome://extensions/` vào thanh địa chỉ
4. **Bật Developer mode**: Bật công tắc "Developer mode" ở góc trên bên phải
5. **Load extension**: 
   - Click nút "Load unpacked"
   - Chọn thư mục chứa mã nguồn extension (thư mục có file `manifest.json`)
6. **Hoàn thành**: Extension sẽ được cài đặt và sẵn sàng sử dụng

## 🚀 Cách sử dụng

### Lần đầu sử dụng:
1. Sau khi cài đặt, extension sẽ tự động bắt đầu hoạt động
2. Widget đầu tiên sẽ xuất hiện sau 30 giây
3. Từ vựng sẽ hiển thị định kỳ theo cài đặt (mặc định là 10 phút)

### Điều khiển Widget:
- **Đóng**: Click nút "×" để đóng widget
- **Từ tiếp theo**: Click "Next Word" để xem từ mới
- **Cài đặt**: Click "Settings" để thay đổi tần suất hiển thị

### Sử dụng Popup:
1. Click icon extension trên thanh công cụ
2. **"Show Vocabulary Now"**: Hiển thị từ vựng ngay lập tức
3. **"Display Frequency"**: Thay đổi tần suất hiển thị
4. **"Enable/Disable Widget"**: Bật/tắt chức năng tự động hiển thị

## 🎨 Tính năng nổi bật

- **Responsive**: Tự động điều chỉnh kích thước trên mobile
- **Không gây cản trở**: Widget xuất hiện ở góc và tự động biến mất sau 10 giây
- **Lưu trữ cài đặt**: Các thiết lập được lưu và đồng bộ trên tất cả thiết bị
- **10 từ vựng chất lượng**: Bao gồm các từ thông dụng và hữu ích

## 📚 Từ vựng có sẵn

Extension hiện tại bao gồm 10 từ vựng quan trọng:
- **Ambitious** - tham vọng
- **Resilient** - kiên cường 
- **Innovate** - đổi mới
- **Collaborate** - hợp tác
- **Perspective** - quan điểm
- **Efficient** - hiệu quả
- **Profound** - sâu sắc
- **Versatile** - đa năng
- **Authentic** - chính thống
- **Meticulous** - tỉ mỉ

## 🔧 Tùy chỉnh

### Thêm từ vựng mới:
1. Mở file `content.js`
2. Thêm từ mới vào mảng `vocabulary` theo format:
```javascript
{
  word: "New Word",
  meaning: "nghĩa tiếng Việt",
  examples: [
    "Example sentence 1.",
    "Example sentence 2."
  ]
}
```

### Thay đổi giao diện:
- Chỉnh sửa file `styles.css` để tùy chỉnh màu sắc và kiểu dáng
- Thay đổi vị trí widget bằng cách sửa thuộc tính CSS `position`

## 🐛 Khắc phục sự cố

**Widget không hiển thị:**
- Kiểm tra xem extension có được bật không
- Reload trang web
- Kiểm tra cài đặt trong popup

**Cài đặt không được lưu:**
- Đảm bảo extension có quyền "storage"
- Kiểm tra xem Chrome Sync có được bật không

## 📝 Phát triển tiếp

Các tính năng có thể bổ sung:
- [ ] Thêm nhiều từ vựng hơn
- [ ] Phân loại từ vựng theo chủ đề
- [ ] Âm thanh phát âm
- [ ] Theo dõi tiến độ học tập
- [ ] Xuất/nhập danh sách từ vựng
- [ ] Dark/Light mode

## 📄 License

Dự án này được phát hành dưới MIT License.

---

**Chúc bạn học tiếng Anh vui vẻ! 🎉**
