# 5 Dữ Kiện • 1 Đáp Án

## Đưa bản V9 lên GitHub

1. Giải nén ZIP. Mở thư mục có tệp `package.json`.
2. Tạo kho GitHub mới ở chế độ **Private** để giữ kín đáp án. Để trống phần tạo README vì gói đã có sẵn.
3. Chọn **Upload files**, kéo toàn bộ nội dung vừa giải nén vào trang rồi chọn **Commit changes**.
4. Kiểm tra `package.json`, `server.mjs`, `render.yaml` và các tệp `index.js`, `test.mjs`, `rooms.sql` nằm ngay ở cấp ngoài cùng của kho.

## Mở game online

Game chạy trên máy chủ Node.js. GitHub Pages chỉ phục vụ trang tĩnh. Tệp `render.yaml` dành cho Render Blueprint, hoặc bạn có thể tạo Web Service thủ công theo hướng dẫn bên dưới. Khi triển khai từ kho mới, dùng đường dẫn của dịch vụ mới để mời người chơi. Các phòng ở bản cũ được lưu riêng.

Chơi cùng nhau trong phòng 2–15 người hoặc tập một mình. Chọn tên và hình đại diện, tạo phòng rồi gửi link cho bạn bè. Người chơi có thể nhập mã 6 số thay cho link. Chủ phòng bắt đầu khi đủ người. Nếu chủ phòng bấm Rời phòng, người tiếp theo sẽ nhận quyền chủ phòng.

## Chơi

Mỗi ván 30 câu. Cứ 10 giây một thẻ lật ra để hiện gợi ý. Điểm giảm từ 1.000 xuống 0, mỗi 0,05 giây giảm 1 điểm. Máy chủ chốt điểm khi nhận đáp án đúng. Gõ không dấu và nhấn Enter. Sai được nhập lại. Sau 50 giây, đáp án hiện trong 5 giây. Mọi người có thể cùng ghi điểm. Hãy chơi tiếp ngay trong phòng cũ để không lặp trước khi hết 600 câu. Khi đang chơi, tải lại đúng tab nếu bị ngắt kết nối.

## Chạy riêng

Cài Node.js 24, mở terminal trong thư mục đã giải nén và chạy `npm start`. Không cần cài thư viện ngoài. Truy cập http://localhost:3000 trên máy chủ. Nếu cùng mạng nội bộ, dùng địa chỉ IP của máy chủ thay localhost khi mở game và gửi link mời.

## Triển khai trên Render

Đưa nội dung trong thư mục này lên kho Git riêng để giữ kín đáp án. Chọn New Web Service, kết nối kho, chọn Node, đặt biến NODE_VERSION là 24. Dùng lệnh dựng `npm run build` và lệnh khởi chạy `npm start`. Chạy một instance. Khi trang hoạt động, mở URL HTTPS của dịch vụ và tạo phòng.

Bản Node mặc định giữ phòng trong bộ nhớ, khởi động lại sẽ xóa phòng. Để giữ dữ liệu, đặt DB_FILE trỏ đến tệp SQLite trên ổ đĩa lưu bền. Bản triển khai Sites sử dụng D1 riêng. Khi có phòng mới, hệ thống dọn các phòng không thay đổi trong 24 giờ. Dùng biệt danh, không đưa thông tin riêng tư vào tên.

## Kiểm tra

Chạy `node test.mjs` để mô phỏng 15 người, 21 ván. Dữ liệu nằm ở đầu index.js. Mỗi dòng gồm chủ đề, các đáp án cách nhau bằng dấu phẩy và 5 gợi ý, ngăn bởi dấu |. Giữ nguyên thứ tự ngân hàng trong lúc có phòng đang chơi.
