var e={"drawing-my-own-graphs-in-svg":`<p>The Games page shows how my ratings change over time. It needs no database and no chart library.</p>
<h2>Saving the history</h2>
<p>Most stat APIs only report today&#39;s number, so a scheduled GitHub Action saves a snapshot every day into a JSON file in the repository. Chess is the exception: Chess.com keeps past games, so the same job can rebuild monthly ratings.</p>
<p>A source that fails is left out of that day. Writing zero instead would draw a crash that never happened. Because the page reads a saved file, the graphs still work while my API server is asleep.</p>
<h2>Turning numbers into points</h2>
<p>An SVG line chart is mostly two small functions. One spreads the dates across the width. The other maps a value between the smallest and largest to a height, remembering that SVG counts downwards from the top. A <code>polyline</code> joins the points and a <code>circle</code> marks each one.</p>
<h2>When lower is better</h2>
<p>A global rank of 100 beats 1,000, so the rank graph flips the vertical axis. That is one condition in the height function.</p>
<h2>The parts around the line</h2>
<p>Each graph has a time range, line, area and table views, and buttons to hide a series. The table matters: it gives the exact numbers to anyone who cannot read the chart.</p>
`,"drawing-my-own-graphs-in-svg.vi":`<p>Trang Trò chơi cho thấy điểm số của mình thay đổi theo thời gian, mà không cần cơ sở dữ liệu hay thư viện biểu đồ.</p>
<h2>Lưu lịch sử</h2>
<p>Phần lớn API chỉ trả về con số của hôm nay, nên một GitHub Action chạy theo lịch sẽ lưu số liệu mỗi ngày vào một tệp JSON trong kho mã. Cờ vua là ngoại lệ: Chess.com giữ lại các ván cũ, nên có thể dựng lại điểm theo tháng.</p>
<p>Nguồn nào lỗi thì bị bỏ qua trong ngày đó. Ghi số 0 sẽ vẽ ra một cú rơi chưa từng xảy ra. Vì trang đọc tệp đã lưu, biểu đồ vẫn chạy khi máy chủ API đang ngủ.</p>
<h2>Biến số thành điểm</h2>
<p>Biểu đồ đường bằng SVG chủ yếu là hai hàm nhỏ. Một hàm trải các ngày theo chiều ngang. Hàm kia đổi giá trị thành độ cao, lưu ý rằng SVG đếm từ trên xuống. <code>polyline</code> nối các điểm và <code>circle</code> đánh dấu từng điểm.</p>
<h2>Khi càng thấp càng tốt</h2>
<p>Hạng 100 tốt hơn hạng 1.000, nên biểu đồ thứ hạng lật trục dọc. Chỉ cần một điều kiện trong hàm tính độ cao.</p>
<h2>Phần xung quanh đường vẽ</h2>
<p>Mỗi biểu đồ có khoảng thời gian, chế độ đường, vùng và bảng, cùng nút ẩn từng chuỗi. Bảng rất quan trọng vì cho người không đọc được biểu đồ biết con số chính xác.</p>
`,"how-i-validated-my-chess-engine-with-perft":`<p>A chess engine can look right while hiding rules bugs. Castling through check, en passant that exposes your own king and promotions that capture are all rare in normal play, so ordinary testing misses them. Perft is the test that does not.</p>
<h2>What perft is</h2>
<p>Perft, short for performance test, walks the tree of legal moves from a position to a fixed depth and counts the leaf nodes. Depth 1 is the number of legal moves, depth 2 is every legal reply to each of those, and so on.</p>
<p>The useful part is that the correct totals for well known positions are published. From the starting position the counts are 20, 400, 8,902 and 197,281 for depths 1 to 4. If my move generator returns a different number for any of them, it has a bug, and the size of the gap tells me something about which rule is wrong.</p>
<h2>The suite in Knightfall</h2>
<p>The Knightfall rules engine is tested against six positions, each with several depths:</p>
<ul>
<li>The starting position, depths 1 to 4.</li>
<li>Kiwipete, a busy middlegame full of castling and pins, depths 1 to 3.</li>
<li>Four more positions from the published perft collection that target promotions, en passant, castling rights and checks, at depths 3 or 4.</li>
</ul>
<p>The whole suite runs inside the normal Vitest run, so every change to the engine is checked against it, and CI repeats the check on GitHub Actions.</p>
<h2>Why counts catch so much</h2>
<p>A wrong count at depth 1 points at move generation for that position. A correct depth 1 with a wrong depth 3 usually means the engine mishandles state that only matters later, such as castling rights or the en passant square after a move is made and undone. Because each node must be reached by legal moves only, a move that wrongly leaves the king in check shows up as an extra node.</p>
<h2>Two checks beyond node counts</h2>
<p>Perft also exercises make and undo move thousands of times, which makes it a good place to test other invariants. The suite checks that the incremental Zobrist hash matches a full recompute after every move in a Kiwipete tree, and that a FEN string round trips back to itself. Both are things the search relies on, so it is cheaper to know now that they hold.</p>
<h2>What it does not prove</h2>
<p>Perft only proves that the legal moves are right. It says nothing about whether the search picks good ones or whether the evaluation is sensible. For that, Knightfall has its own tests on the search and the interface. You can run perft yourself on the <a href="/projects/knightfall-chess">project page</a>.</p>
<h2>Where the search begins</h2>
<p>Once the move counts are right, the search can rely on them. Knightfall uses negamax with alpha-beta pruning, which skips replies that cannot change the decision.</p>
<p>Iterative deepening searches one move deep, then two, and so on, so there is always a finished answer when time runs out. A transposition table remembers positions reached by different move orders, which is why the hash check above matters: a wrong hash would hand back the result for another position.</p>
<p>Quiescence search keeps looking at captures after the normal depth ends. Without it, the engine could stop in the middle of an exchange and think it had won a piece.</p>
`,"how-i-validated-my-chess-engine-with-perft.vi":`<p>Một engine cờ vua có thể trông có vẻ đúng trong khi vẫn giấu lỗi luật. Nhập thành đi qua ô bị chiếu, bắt tốt qua đường làm lộ vua mình, hay phong cấp kèm ăn quân đều hiếm gặp khi chơi bình thường, nên kiểm thử thông thường dễ bỏ sót. Perft thì không.</p>
<h2>Perft là gì</h2>
<p>Perft, viết tắt của performance test, duyệt cây các nước đi hợp lệ từ một thế cờ đến một độ sâu cố định rồi đếm số nút lá. Độ sâu 1 là số nước đi hợp lệ, độ sâu 2 là mọi nước đáp lại, và cứ thế tiếp tục.</p>
<p>Điểm hữu ích là số liệu đúng của các thế cờ quen thuộc đã được công bố. Từ thế khai cuộc, kết quả là 20, 400, 8.902 và 197.281 cho độ sâu 1 đến 4. Nếu bộ sinh nước đi của mình cho ra số khác, nghĩa là có lỗi, và độ chênh lệch gợi ý luật nào đang sai.</p>
<h2>Bộ kiểm thử trong Knightfall</h2>
<p>Bộ luật của Knightfall được kiểm tra trên sáu thế cờ, mỗi thế ở nhiều độ sâu:</p>
<ul>
<li>Thế khai cuộc, độ sâu 1 đến 4.</li>
<li>Kiwipete, một thế trung cuộc phức tạp với nhiều khả năng nhập thành và ghim quân, độ sâu 1 đến 3.</li>
<li>Bốn thế cờ khác từ bộ perft đã công bố, nhắm vào phong cấp, bắt tốt qua đường, quyền nhập thành và chiếu, ở độ sâu 3 hoặc 4.</li>
</ul>
<p>Toàn bộ chạy trong Vitest, nên mọi thay đổi của engine đều được kiểm tra, và CI lặp lại trên GitHub Actions.</p>
<h2>Vì sao đếm số lại bắt được nhiều lỗi</h2>
<p>Sai ở độ sâu 1 là lỗi sinh nước đi của chính thế cờ đó. Đúng ở độ sâu 1 nhưng sai ở độ sâu 3 thường là do trạng thái chỉ ảnh hưởng về sau bị xử lý sai, như quyền nhập thành hay ô bắt tốt qua đường sau khi đi rồi hoàn tác. Vì mỗi nút chỉ được tạo từ nước đi hợp lệ, một nước để vua bị chiếu sẽ lộ ra thành một nút thừa.</p>
<h2>Hai kiểm tra ngoài việc đếm nút</h2>
<p>Perft đi và hoàn tác nước hàng nghìn lần, nên rất hợp để kiểm tra thêm. Bộ test xác nhận mã băm Zobrist cập nhật dần luôn khớp với mã tính lại từ đầu trong cây Kiwipete, và chuỗi FEN chuyển đi rồi chuyển lại vẫn như cũ.</p>
<h2>Điều perft không chứng minh</h2>
<p>Perft chỉ chứng minh các nước đi là hợp lệ, không nói gì về việc máy chọn nước hay hoặc đánh giá thế cờ hợp lý. Phần đó có các bài test riêng. Bạn có thể tự chạy perft trên <a href="/projects/knightfall-chess">trang dự án</a>.</p>
<h2>Nơi việc tìm kiếm bắt đầu</h2>
<p>Knightfall dùng negamax với cắt tỉa alpha-beta, bỏ qua những nước đáp không thể làm thay đổi quyết định. Tìm kiếm sâu dần giúp luôn có sẵn một đáp án khi hết giờ. Bảng chuyển vị ghi nhớ các thế cờ đạt được qua thứ tự nước khác nhau, nên mã băm phải đúng. Tìm kiếm tĩnh tiếp tục xét các nước ăn quân sau độ sâu thường, để máy không dừng giữa một đợt đổi quân và tưởng mình được lợi.</p>
`,"one-seed-one-island-in-wildlands":`<p>Wildlands is my pixel-art survival game, built with Godot 4. Each island comes from a single number, the seed.</p>
<h2>Shaping an island</h2>
<p><code>FastNoiseLite</code> provides simplex noise for the height of each cell. I then subtract more the further a cell is from the centre, which pushes the edges under water. A second noise layer bends the borders between the warm and cold regions.</p>
<h2>Saving very little</h2>
<p>Because the same seed gives the same world, a save does not need the whole map. It keeps the seed and the changes made to it.</p>
<h2>The catch</h2>
<p>Changing the generator changes what an old seed produces. When I added smoother coastlines and more space between objects, I versioned the generator so that older saves keep their old map.</p>
<h2>What sits on top of the map</h2>
<p>The island is only the stage. You gather materials, craft better tools, watch your hunger, fight and fish through a day and night cycle, and finally build a raft to leave.</p>
<p>Items and recipes are defined in JSON files, so adding a tool or changing a cost is a data edit and not a code change.</p>
<h2>Why determinism is worth protecting</h2>
<p>A seeded world is easy to reproduce. If something looks wrong on one island, the seed brings the same island back. That only holds while the generator stays the same, which is the reason for versioning it. It is a small piece of bookkeeping that keeps someone&#39;s saved game from changing under their feet.</p>
`,"one-seed-one-island-in-wildlands.vi":`<p>Wildlands là game sinh tồn pixel art của mình, làm bằng Godot 4. Mỗi hòn đảo sinh ra từ một con số duy nhất, gọi là hạt giống.</p>
<h2>Tạo hình hòn đảo</h2>
<p><code>FastNoiseLite</code> cung cấp nhiễu simplex cho độ cao của từng ô. Sau đó mình trừ đi nhiều hơn khi ô càng xa tâm, đẩy các rìa xuống dưới mặt nước. Một lớp nhiễu thứ hai uốn ranh giới giữa vùng ấm và vùng lạnh.</p>
<h2>Lưu rất ít dữ liệu</h2>
<p>Vì cùng một hạt giống cho cùng một thế giới, file lưu không cần chứa cả bản đồ. Nó chỉ giữ hạt giống và những thay đổi trên đó.</p>
<h2>Điểm phải cẩn thận</h2>
<p>Đổi bộ sinh thế giới là đổi luôn kết quả của hạt giống cũ. Khi thêm đường bờ mượt hơn và giãn khoảng cách giữa các vật thể, mình đánh số phiên bản cho bộ sinh để file lưu cũ giữ nguyên bản đồ.</p>
<h2>Những gì nằm trên bản đồ</h2>
<p>Hòn đảo chỉ là sân khấu. Bạn thu thập nguyên liệu, chế công cụ tốt hơn, để ý cơn đói, chiến đấu và câu cá qua chu kỳ ngày đêm, rồi đóng bè để rời đảo. Vật phẩm và công thức nằm trong các tệp JSON, nên thêm công cụ hay đổi giá chỉ là sửa dữ liệu.</p>
<h2>Vì sao tính tất định đáng được bảo vệ</h2>
<p>Thế giới có hạt giống rất dễ tái hiện. Nếu một hòn đảo trông sai, hạt giống sẽ đưa đúng nó trở lại. Điều đó chỉ đúng khi bộ sinh không đổi, nên mới cần đánh phiên bản.</p>
`,"when-my-idle-game-numbers-ran-away":`<p>Deepforge is my idle mining game, written in plain HTML, CSS and JavaScript. Idle games are mostly multipliers, so a small mistake in a formula grows very fast.</p>
<h2>Multipliers that applied twice</h2>
<p>A tap pays a hand part plus a share of what the crew produces. The crew share already included the Starlight, Core, relic, award and zone bonuses, and the tap formula multiplied by them again. The bonuses were squared and the economy overflowed. The fix was to apply them to the hand part only.</p>
<h2>Active against idle</h2>
<p>A simulator later showed an active player passing 1e47 lifetime ore in 10 hours, while an idle one had about 1e8. I slowed the pacing so that idling and planning matter more than clicking.</p>
<h2>What made it manageable</h2>
<p>The formulas now live in <code>rules.js</code>, apart from the screen code. The game, the tests and the simulator all use that file, so I can check a change without playing for hours.</p>
<h2>Time away has to count, within limits</h2>
<p>An idle game should reward coming back. Deepforge pays offline ore from the crew&#39;s rate per second, at a reduced share of normal speed, and only up to a time cap. It starts at eight hours, and upgrades raise both the cap and the share.</p>
<p>The cap matters for balance. Without it, leaving the game closed for a month could beat playing it.</p>
<h2>What I would watch for next</h2>
<p>Every new bonus raises the same question: where does it apply, and has it already been counted? Writing that down next to each formula is cheaper than finding out from the totals. A simulator run after a balance change shows how far apart the active and idle players have drifted.</p>
`,"when-my-idle-game-numbers-ran-away.vi":`<p>Deepforge là game đào mỏ idle mình viết bằng HTML, CSS và JavaScript thuần. Game idle chủ yếu là các hệ số nhân, nên một lỗi nhỏ trong công thức sẽ phình ra rất nhanh.</p>
<h2>Hệ số nhân bị áp dụng hai lần</h2>
<p>Mỗi lần bấm nhận một phần từ tay cộng với một phần sản lượng của đội thợ. Phần của đội thợ đã bao gồm các thưởng từ Starlight, Core, di vật, giải thưởng và khu vực, rồi công thức bấm lại nhân thêm lần nữa. Thưởng bị bình phương và nền kinh tế tràn số. Cách sửa là chỉ áp dụng chúng cho phần từ tay.</p>
<h2>Chủ động và nhàn rỗi</h2>
<p>Sau đó trình mô phỏng cho thấy người chơi chủ động vượt 1e47 quặng tích lũy trong 10 giờ, còn người chơi nhàn rỗi chỉ khoảng 1e8. Mình làm chậm nhịp độ để việc chờ và tính toán quan trọng hơn việc bấm.</p>
<h2>Điều giúp mọi thứ dễ quản lý</h2>
<p>Các công thức giờ nằm trong <code>rules.js</code>, tách khỏi mã giao diện. Game, bộ test và trình mô phỏng cùng dùng tệp đó, nên mình kiểm tra thay đổi mà không cần chơi hàng giờ.</p>
<h2>Thời gian vắng mặt cần được tính, nhưng có giới hạn</h2>
<p>Deepforge trả quặng khi ngoại tuyến theo sản lượng mỗi giây của đội thợ, ở tốc độ giảm và chỉ đến một mức thời gian tối đa. Mức này bắt đầu từ tám giờ, và nâng cấp làm tăng cả thời gian lẫn tỉ lệ. Không có giới hạn thì đóng game một tháng có thể lợi hơn là chơi.</p>
<h2>Điều mình sẽ để ý tiếp</h2>
<p>Mỗi thưởng mới đều đặt ra cùng một câu hỏi: nó áp dụng ở đâu, và đã được tính chưa? Ghi điều đó cạnh từng công thức rẻ hơn nhiều so với việc phát hiện qua tổng số. Chạy mô phỏng sau khi đổi cân bằng cho biết hai kiểu người chơi đã cách nhau bao xa.</p>
`};export{e as default};