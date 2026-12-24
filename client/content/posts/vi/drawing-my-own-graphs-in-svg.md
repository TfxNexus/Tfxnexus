---
title: Tự vẽ biểu đồ bằng SVG thuần
description: Trang này vẽ số liệu game bằng GitHub Action chạy hằng ngày, một tệp JSON và SVG tự viết, không cần cơ sở dữ liệu hay thư viện.
---

Trang Trò chơi cho thấy điểm số của mình thay đổi theo thời gian, mà không cần cơ sở dữ liệu hay thư viện biểu đồ.

## Lưu lịch sử

Phần lớn API chỉ trả về con số của hôm nay, nên một GitHub Action chạy theo lịch sẽ lưu số liệu mỗi ngày vào một tệp JSON trong kho mã. Cờ vua là ngoại lệ: Chess.com giữ lại các ván cũ, nên có thể dựng lại điểm theo tháng.

Nguồn nào lỗi thì bị bỏ qua trong ngày đó. Ghi số 0 sẽ vẽ ra một cú rơi chưa từng xảy ra. Vì trang đọc tệp đã lưu, biểu đồ vẫn chạy khi máy chủ API đang ngủ.

## Biến số thành điểm

Biểu đồ đường bằng SVG chủ yếu là hai hàm nhỏ. Một hàm trải các ngày theo chiều ngang. Hàm kia đổi giá trị thành độ cao, lưu ý rằng SVG đếm từ trên xuống. `polyline` nối các điểm và `circle` đánh dấu từng điểm.

## Khi càng thấp càng tốt

Hạng 100 tốt hơn hạng 1.000, nên biểu đồ thứ hạng lật trục dọc. Chỉ cần một điều kiện trong hàm tính độ cao.

## Phần xung quanh đường vẽ

Mỗi biểu đồ có khoảng thời gian, chế độ đường, vùng và bảng, cùng nút ẩn từng chuỗi. Bảng rất quan trọng vì cho người không đọc được biểu đồ biết con số chính xác.
