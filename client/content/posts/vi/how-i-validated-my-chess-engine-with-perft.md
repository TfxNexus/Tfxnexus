---
title: Mình kiểm chứng engine cờ vua bằng perft như thế nào
description: Perft đếm mọi chuỗi nước đi hợp lệ đến một độ sâu cố định, và đây là cách nó kiểm tra bộ luật cờ của Knightfall.
---

Một engine cờ vua có thể trông có vẻ đúng trong khi vẫn giấu lỗi luật. Nhập thành đi qua ô bị chiếu, bắt tốt qua đường làm lộ vua mình, hay phong cấp kèm ăn quân đều hiếm gặp khi chơi bình thường, nên kiểm thử thông thường dễ bỏ sót. Perft thì không.

## Perft là gì

Perft, viết tắt của performance test, duyệt cây các nước đi hợp lệ từ một thế cờ đến một độ sâu cố định rồi đếm số nút lá. Độ sâu 1 là số nước đi hợp lệ, độ sâu 2 là mọi nước đáp lại, và cứ thế tiếp tục.

Điểm hữu ích là số liệu đúng của các thế cờ quen thuộc đã được công bố. Từ thế khai cuộc, kết quả là 20, 400, 8.902 và 197.281 cho độ sâu 1 đến 4. Nếu bộ sinh nước đi của mình cho ra số khác, nghĩa là có lỗi, và độ chênh lệch gợi ý luật nào đang sai.

## Bộ kiểm thử trong Knightfall

Bộ luật của Knightfall được kiểm tra trên sáu thế cờ, mỗi thế ở nhiều độ sâu:

- Thế khai cuộc, độ sâu 1 đến 4.
- Kiwipete, một thế trung cuộc phức tạp với nhiều khả năng nhập thành và ghim quân, độ sâu 1 đến 3.
- Bốn thế cờ khác từ bộ perft đã công bố, nhắm vào phong cấp, bắt tốt qua đường, quyền nhập thành và chiếu, ở độ sâu 3 hoặc 4.

Toàn bộ chạy trong Vitest, nên mọi thay đổi của engine đều được kiểm tra, và CI lặp lại trên GitHub Actions.

## Vì sao đếm số lại bắt được nhiều lỗi

Sai ở độ sâu 1 là lỗi sinh nước đi của chính thế cờ đó. Đúng ở độ sâu 1 nhưng sai ở độ sâu 3 thường là do trạng thái chỉ ảnh hưởng về sau bị xử lý sai, như quyền nhập thành hay ô bắt tốt qua đường sau khi đi rồi hoàn tác. Vì mỗi nút chỉ được tạo từ nước đi hợp lệ, một nước để vua bị chiếu sẽ lộ ra thành một nút thừa.

## Hai kiểm tra ngoài việc đếm nút

Perft đi và hoàn tác nước hàng nghìn lần, nên rất hợp để kiểm tra thêm. Bộ test xác nhận mã băm Zobrist cập nhật dần luôn khớp với mã tính lại từ đầu trong cây Kiwipete, và chuỗi FEN chuyển đi rồi chuyển lại vẫn như cũ.

## Điều perft không chứng minh

Perft chỉ chứng minh các nước đi là hợp lệ, không nói gì về việc máy chọn nước hay hoặc đánh giá thế cờ hợp lý. Phần đó có các bài test riêng. Bạn có thể tự chạy perft trên [trang dự án](/projects/knightfall-chess).

## Nơi việc tìm kiếm bắt đầu

Knightfall dùng negamax với cắt tỉa alpha-beta, bỏ qua những nước đáp không thể làm thay đổi quyết định. Tìm kiếm sâu dần giúp luôn có sẵn một đáp án khi hết giờ. Bảng chuyển vị ghi nhớ các thế cờ đạt được qua thứ tự nước khác nhau, nên mã băm phải đúng. Tìm kiếm tĩnh tiếp tục xét các nước ăn quân sau độ sâu thường, để máy không dừng giữa một đợt đổi quân và tưởng mình được lợi.
