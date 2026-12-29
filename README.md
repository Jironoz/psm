# PSM - Quản lý lịch trình cá nhân

Ứng dụng Windows làm bằng Electron, HTML, CSS và JavaScript. Đồ án của Nhóm 4.

**Yêu cầu:** Windows 10 trở lên.

## Cách 1: Chạy bản đóng gói (không cần cài gì)

1. Vào mục **Releases** của kho này và tải file `PSM-Windows.zip`.
2. Giải nén toàn bộ.
3. Mở `PSM.exe` trong thư mục `PSM-win32-x64`.

Nếu Windows cảnh báo, bấm **More info** rồi chọn **Run anyway**.

## Cách 2: Chạy từ mã nguồn
**Yêu cầu:** Cài VS Code và Node.js.

1. Cài [Node.js](https://nodejs.org) bản LTS hoặc bản installer.
2. Bấm **Code**, chọn **Download ZIP**, rồi giải nén.
3. Mở Command Prompt tại thư mục có file `main.js`.
4. Chạy lệnh sau (lần đầu cần mạng):

```
npx --yes electron@33.4.11 .
```

## Đóng gói thành file exe

```
npx --yes @electron/packager . PSM --platform=win32 --arch=x64 --electron-version=33.4.11 --out=dist --overwrite --no-asar
```

Kết quả nằm trong `dist\PSM-win32-x64`.

## Cách kiểm thử nhanh

1. Chọn **Đăng ký**, tạo tài khoản với số điện thoại 10 chữ số và mật khẩu từ 6 ký tự.
2. Đăng nhập bằng email, số điện thoại và mật khẩu vừa tạo.
3. Tạo một lịch trình bắt đầu sau 2 phút, chọn nhắc **Đúng giờ**.
4. Giữ ứng dụng mở và chờ hộp nhắc nhở.
5. Thử sửa, xóa, tìm kiếm, lọc và đánh dấu hoàn thành.
6. Vào **Cài đặt** để đổi nhạc chuông, ngôn ngữ và thư mục đồng bộ.

## Hạn chế

- Nhắc nhở chỉ hoạt động khi ứng dụng đang mở.
- Dữ liệu lưu trên máy đang dùng.
- Đồng bộ giữa các máy cần người dùng tự chọn thư mục chung.
