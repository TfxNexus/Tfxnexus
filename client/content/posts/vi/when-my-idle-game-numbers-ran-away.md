---
title: Khi những con số trong game idle của mình vượt tầm kiểm soát
description: Hai vấn đề cân bằng trong Deepforge: hệ số nhân bị áp dụng hai lần, và người bấm bỏ xa người chơi nhàn rỗi.
---

Deepforge là game đào mỏ idle mình viết bằng HTML, CSS và JavaScript thuần. Game idle chủ yếu là các hệ số nhân, nên một lỗi nhỏ trong công thức sẽ phình ra rất nhanh.

## Hệ số nhân bị áp dụng hai lần

Mỗi lần bấm nhận một phần từ tay cộng với một phần sản lượng của đội thợ. Phần của đội thợ đã bao gồm các thưởng từ Starlight, Core, di vật, giải thưởng và khu vực, rồi công thức bấm lại nhân thêm lần nữa. Thưởng bị bình phương và nền kinh tế tràn số. Cách sửa là chỉ áp dụng chúng cho phần từ tay.

## Chủ động và nhàn rỗi

Sau đó trình mô phỏng cho thấy người chơi chủ động vượt 1e47 quặng tích lũy trong 10 giờ, còn người chơi nhàn rỗi chỉ khoảng 1e8. Mình làm chậm nhịp độ để việc chờ và tính toán quan trọng hơn việc bấm.

## Điều giúp mọi thứ dễ quản lý

Các công thức giờ nằm trong `rules.js`, tách khỏi mã giao diện. Game, bộ test và trình mô phỏng cùng dùng tệp đó, nên mình kiểm tra thay đổi mà không cần chơi hàng giờ.

## Thời gian vắng mặt cần được tính, nhưng có giới hạn

Deepforge trả quặng khi ngoại tuyến theo sản lượng mỗi giây của đội thợ, ở tốc độ giảm và chỉ đến một mức thời gian tối đa. Mức này bắt đầu từ tám giờ, và nâng cấp làm tăng cả thời gian lẫn tỉ lệ. Không có giới hạn thì đóng game một tháng có thể lợi hơn là chơi.

## Điều mình sẽ để ý tiếp

Mỗi thưởng mới đều đặt ra cùng một câu hỏi: nó áp dụng ở đâu, và đã được tính chưa? Ghi điều đó cạnh từng công thức rẻ hơn nhiều so với việc phát hiện qua tổng số. Chạy mô phỏng sau khi đổi cân bằng cho biết hai kiểu người chơi đã cách nhau bao xa.
