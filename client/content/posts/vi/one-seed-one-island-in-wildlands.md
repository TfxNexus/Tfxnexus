---
title: Một hạt giống, một hòn đảo: tạo thế giới trong Wildlands
description: Wildlands tạo đảo từ một hạt giống bằng bộ sinh nhiễu của Godot, và vẫn giữ nguyên bản đồ cho các file lưu cũ.
---

> **Cập nhật ngày 1 tháng 1 năm 2027:** bài này mô tả một phiên bản cũ của bản đồ. Wildlands giờ là một thế giới vô tận, không có điểm cuối và không còn đoạn kết đóng bè rời đảo. Hạt giống, file lưu nhỏ gọn và số phiên bản của bộ sinh vẫn hoạt động như mô tả ở đây. [Xem game hiện tại](/projects/wildlands).

Wildlands là game sinh tồn pixel art của mình, làm bằng Godot 4. Mỗi hòn đảo sinh ra từ một con số duy nhất, gọi là hạt giống.

## Tạo hình hòn đảo

`FastNoiseLite` cung cấp nhiễu simplex cho độ cao của từng ô. Sau đó mình trừ đi nhiều hơn khi ô càng xa tâm, đẩy các rìa xuống dưới mặt nước. Một lớp nhiễu thứ hai uốn ranh giới giữa vùng ấm và vùng lạnh.

## Lưu rất ít dữ liệu

Vì cùng một hạt giống cho cùng một thế giới, file lưu không cần chứa cả bản đồ. Nó chỉ giữ hạt giống và những thay đổi trên đó.

## Điểm phải cẩn thận

Đổi bộ sinh thế giới là đổi luôn kết quả của hạt giống cũ. Khi thêm đường bờ mượt hơn và giãn khoảng cách giữa các vật thể, mình đánh số phiên bản cho bộ sinh để file lưu cũ giữ nguyên bản đồ.

## Những gì nằm trên bản đồ

Hòn đảo chỉ là sân khấu. Bạn thu thập nguyên liệu, chế công cụ tốt hơn, để ý cơn đói, chiến đấu và câu cá qua chu kỳ ngày đêm, rồi đóng bè để rời đảo. Vật phẩm và công thức nằm trong các tệp JSON, nên thêm công cụ hay đổi giá chỉ là sửa dữ liệu.

## Vì sao tính tất định đáng được bảo vệ

Thế giới có hạt giống rất dễ tái hiện. Nếu một hòn đảo trông sai, hạt giống sẽ đưa đúng nó trở lại. Điều đó chỉ đúng khi bộ sinh không đổi, nên mới cần đánh phiên bản.
