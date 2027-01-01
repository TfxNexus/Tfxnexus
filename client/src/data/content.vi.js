// Vietnamese text for projects.json, caseStudies.js (both by id) and resume.json. Only text that changes is here.
// Names of games and tools stay as they are. Read it through lib/localize.js.

export const projectsVi = {
  osu: { description: 'Game chính của mình. Mình chơi thi đấu từ năm 2018.' },
  valorant: { description: 'Mình chơi với tên TfxNexus#6969.' },
  fortnite: { description: 'Mình đã đạt Unreal, hạng cao nhất trong chế độ xếp hạng.' },
  draftout: { description: 'Mình chơi Minecraft lockout xếp hạng 1v1 ở đây với tên TfxNexus.' },
  minecraft: { description: 'Mình chơi speedrun trong MCSR Ranked với tên TfxNexus.' },
  genshin: { description: 'Mình ở AR 60, và Columbina là nhân vật mình thích nhất.' },
  hsr: { description: 'Mình ở Equilibrium Level 70, và Firefly là nhân vật mình thích nhất.' },
  zzz: { description: 'Mình ở Inter-Knot Level 60, và nhân vật chính của mình là Miyabi.' },
  arknights: { description: 'Mình ở Level 60, và Perlica là operator mình thích nhất.' },
  'clash-royale': { description: 'Tài khoản Clash Royale của mình, tag #8GC8LR2C.' },
  'clash-of-clans': { description: 'Ngôi làng của mình, tag #89LC00PL8.' },
  chess: { title: 'Cờ vua', description: 'Điểm Chess.com của mình ở các thể loại rapid, blitz và bullet.' },
  youtube: { title: 'Kênh YouTube', description: 'Kênh của mình: chủ yếu là video chơi osu! và những pha chơi game nổi bật, với hơn 1.4K người đăng ký.' },
  knightfall: { description: 'Ứng dụng cờ vua với bộ luật và AI viết từ đầu. Đấu với máy, giải thế cờ, xem lại ván đấu hoặc chơi trận xếp hạng trực tuyến.' },
  deepforge: { description: 'Game đào mỏ nhàn rỗi chơi tốt trên điện thoại: thuê chín thợ mỏ, rèn nâng cấp và đào sâu hơn. Cài đặt được, chơi được khi không có mạng, có thể lưu trên đám mây.' },
  wildlands: { description: 'Game sinh tồn pixel trong một thế giới vô tận được tạo tự động. Khám phá, chế tạo, xây nhà và sống sót qua đêm.' },
  'pet-clinic': { title: 'Kiểm thử bản phát hành Pet Clinic', description: 'Nhóm 5 người đóng vai đơn vị tư vấn kiểm thử độc lập: kiểm thử tự động, kiểm thử tải và khuyến nghị về việc phát hành.' },
  'rmit-store-pipeline': { title: 'Pipeline CI/CD cho RMIT Store', description: 'Hackathon nhóm kéo dài 4 tuần: pipeline tự động build, kiểm thử và triển khai một cửa hàng dùng Django và Vue.' },
  'portfolio-v2': { title: 'Portfolio v2 (trang này)', description: 'Portfolio full-stack với giao diện React, API Express cho số liệu game trực tiếp và phần mở đầu dựng bằng Three.js.' },
  rentxe: { description: 'Dự án kỹ thuật phần mềm theo nhóm, bàn giao theo từng cột mốc, tài liệu được lưu ngay trong repository.' },
  'sql-database': { title: 'Dự án backend SQL', description: 'Cơ sở dữ liệu backend làm cùng một người bạn: các bảng, view và kết nối với frontend.' },
  'personal-discord-bot': { title: 'Bot Discord cá nhân', description: 'Bot Discord viết bằng Node.js và Discord.js để quản lý các công việc trong server.' },
  'static-portfolio': { title: 'Trang portfolio tĩnh', description: 'Trang portfolio đầu tiên của mình, viết bằng HTML và CSS thuần.' },
}

// `screenshots` holds [alt, caption] pairs in the same order as the English list.
export const studiesVi = {
  'knightfall-chess': {
    title: 'Knightfall: ứng dụng cờ vua viết từ đầu',
    context: 'Dự án cá nhân, chơi ngay trên trình duyệt',
    summary: 'Ứng dụng web kiểu chess.com với bộ luật, đối thủ máy và hình quân cờ tự làm. Khi chạy chỉ phụ thuộc vào React và React DOM.',
    problem: 'Một ứng dụng cờ vua trên web mà bộ luật, đối thủ máy và hình quân cờ đều được làm từ đầu, khi chạy chỉ phụ thuộc vào React và React DOM. Cờ vua có nhiều trường hợp đặc biệt, nên phải chứng minh được bộ sinh nước đi là đúng trước khi tin vào bất cứ thứ gì xây trên nó.',
    solution: 'Các nước đi hợp lệ được đối chiếu với số nút perft đã công bố của sáu thế cờ. Đối thủ máy dùng tìm kiếm alpha-beta với bảng chuyển vị, tìm kiếm tĩnh và cắt tỉa null-move, chạy trong Web Worker. Xung quanh đó là năm cấp độ khó, đồng hồ, nhập PGN và FEN, bàn cờ phân tích và thanh đánh giá, cùng bộ test Vitest và CI trên GitHub Actions.',
    learned: 'Kiểm tra bộ sinh nước đi với các con số đã biết trước tiên giúp mình dễ tin tưởng hơn vào mọi thứ xây trên nó.',
    change: 'Mình sẽ đo sức cờ sớm hơn, để có thể so sánh từng thay đổi của engine.',
    highlights: [
      'Sinh nước đi hợp lệ, đối chiếu với số nút perft đã công bố của sáu thế cờ',
      'Tìm kiếm alpha-beta với bảng chuyển vị, tìm kiếm tĩnh và cắt tỉa null-move, chạy trong Web Worker',
      'Năm cấp độ khó, đồng hồ, nhập PGN và FEN, bàn cờ phân tích và thanh đánh giá',
      'Bộ test Vitest cho luật, tìm kiếm và giao diện, kèm lint và CI trên GitHub Actions',
    ],
    flow: ['Bộ luật', 'Tìm kiếm và AI', 'Giao diện React', 'Test và CI', 'Vercel'],
    screenshots: [
      ['Màn hình bắt đầu của Knightfall với bàn cờ, các cấp độ khó và lựa chọn thời gian', 'Thiết lập ván đấu với máy'],
      ['Bàn cờ Knightfall sau ba nước của mỗi bên, kèm danh sách nước đi và tên khai cuộc', 'Ván đấu đang diễn ra với cấp độ Club'],
    ],
  },
  'pet-clinic': {
    title: 'Kiểm thử bản phát hành Pet Clinic',
    context: 'Nhóm 5 người, môn kiểm thử phần mềm',
    summary: 'Đóng vai đơn vị tư vấn kiểm thử độc lập cho bản ứng viên Pet Clinic Release 2.0: lập kế hoạch, tự động hóa, kiểm thử tải và viết khuyến nghị phát hành.',
    problem: 'Bản ứng viên Pet Clinic Release 2.0 cần một đánh giá độc lập xem đã sẵn sàng phát hành hay chưa.',
    solution: 'Nhóm 5 người của mình lập kế hoạch kiểm thử, tự động hóa các kịch bản chính bằng Selenium WebDriver với Java và Maven cùng các file feature BDD của Katalon, kiểm thử tải bằng JMeter với 1, 10, 25 và 50 người dùng, theo dõi test và lỗi trong Jira với QAlity, rồi trình bày khuyến nghị phát hành với khách hàng.',
    highlights: [
      'Kiểm thử tự động bằng Selenium WebDriver với Java và Maven cho hơn 5 nhóm kịch bản',
      'File feature BDD của Katalon cho các hành trình người dùng chính',
      'Kiểm thử tải bằng JMeter với 1, 10, 25 và 50 người dùng',
      'Theo dõi test và lỗi trong Jira với QAlity',
      'Trình bày với khách hàng kèm khuyến nghị phát hành',
    ],
    flow: ['Kế hoạch kiểm thử', 'Selenium', 'Katalon BDD', 'JMeter', 'Khuyến nghị phát hành'],
  },
  'rmit-store-pipeline': {
    title: 'Pipeline CI/CD cho RMIT Store',
    context: 'Dự án nhóm, hackathon DevOps 4 tuần',
    summary: 'Xây dựng pipeline tự động build, kiểm thử và triển khai cho một ứng dụng thương mại điện tử dùng Django và Vue.',
    problem: 'Một ứng dụng thương mại điện tử dùng Django và Vue cần cách tự động để build, kiểm thử và triển khai, thực hiện trong hackathon DevOps theo nhóm kéo dài 4 tuần.',
    solution: 'Pipeline Jenkins build và phát hành ứng dụng, container Docker đóng gói các dịch vụ Django và Vue, Ansible cấu hình máy chủ, CloudFormation giúp dựng lại hạ tầng một cách nhất quán, và các container được điều phối bằng Swarm hoặc Kubernetes.',
    highlights: [
      'Pipeline Jenkins build và phát hành ứng dụng',
      'Container Docker cho các dịch vụ Django và Vue',
      'Ansible để cấu hình máy chủ',
      'CloudFormation để dựng lại hạ tầng một cách nhất quán',
      'Điều phối container bằng Swarm hoặc Kubernetes',
    ],
    flow: ['Jenkins', 'Docker', 'Ansible', 'CloudFormation', 'Swarm hoặc Kubernetes'],
  },
  rentxe: {
    title: 'RentXe',
    context: 'Nhóm 5 người, môn kỹ thuật phần mềm',
    summary: 'Dự án kỹ thuật phần mềm theo nhóm, bàn giao theo từng cột mốc, với tài liệu và bản khai báo sử dụng AI được lưu trong repository.',
    problem: 'Một dự án kỹ thuật phần mềm theo nhóm phải được bàn giao theo từng cột mốc, với tài liệu và bản khai báo sử dụng AI được lưu trong repository.',
    solution: 'Ở mỗi cột mốc, tài liệu được commit cùng với mã nguồn. Nhóm duy trì một bản khai báo sử dụng AI chung và nhật ký riêng của từng thành viên, còn các quyết định dựa trên GitHub issue và biên bản họp.',
    highlights: [
      'Bàn giao theo cột mốc, tài liệu được commit cùng với mã nguồn',
      'Bản khai báo sử dụng AI của nhóm và nhật ký của từng thành viên',
      'Quyết định dựa trên issue và biên bản họp trên GitHub',
    ],
  },
  'sql-backend': {
    title: 'Dự án backend SQL',
    context: 'Làm cùng một người bạn, 2024',
    summary: 'Thiết kế cơ sở dữ liệu SQL cho một hệ thống backend và tham gia kết nối nó với ứng dụng frontend.',
    problem: 'Một hệ thống backend cần được thiết kế cơ sở dữ liệu, và cơ sở dữ liệu đó phải kết nối được với ứng dụng frontend.',
    solution: 'Mình thiết kế các bảng và view của cơ sở dữ liệu, đồng thời tham gia kết nối nó với ứng dụng frontend. Làm cùng một người bạn vào năm 2024.',
    highlights: ['Các bảng và view của cơ sở dữ liệu', 'Kết nối cơ sở dữ liệu với ứng dụng frontend'],
    flow: ['Bảng', 'View', 'Kết nối frontend'],
  },
  deepforge: {
    title: 'Deepforge: game đào mỏ nhàn rỗi',
    context: 'Dự án cá nhân, chơi trên trình duyệt',
    summary: 'Game đào mỏ nhàn rỗi viết bằng HTML, CSS và JavaScript thuần, không cần bước build.',
    problem: 'Một game nhàn rỗi phải thưởng cho cả việc chạm lẫn việc chờ, mà không để các con số tăng vượt tầm kiểm soát.',
    solution: 'Các công thức nằm trong một file riêng, dùng chung cho game, test tự động và trình mô phỏng nhịp độ, nên có thể kiểm tra thay đổi cân bằng mà không phải chơi hàng giờ.',
    learned: 'Việc cân bằng game dễ suy luận hơn khi công thức tách khỏi phần giao diện và có trình mô phỏng chơi thay mình.',
    change: 'Mình sẽ làm trình mô phỏng trước khi thêm các phần thưởng cộng thêm, để vấn đề về nhịp độ lộ ra sớm hơn.',
    highlights: [
      'Chín anh hùng với các chương truyện mở khóa dần, sự gắn kết trong đội và phần thưởng của đội trưởng',
      'Sáu khu vực làm thủ công, sau đó là các khu vực mới được tạo ra mãi mãi',
      'Hai tầng chơi lại từ đầu: Ascension và Transcend',
      'Thám hiểm, nhiệm vụ hằng ngày, cổ vật và mỗi cuối tuần một sự kiện khác',
      'Vẫn kiếm được tài nguyên khi thoát game, cài đặt được dưới dạng PWA',
      'Tùy chọn tài khoản Firebase, lưu trên đám mây và bảng xếp hạng',
    ],
    flow: ['Dữ liệu game', 'Luật chơi', 'Trình mô phỏng và test', 'GitHub Pages'],
    screenshots: [
      ['Hầm mỏ Deepforge với ba anh hùng đã thuê, những người còn lại vẫn là bóng mờ, và cửa hàng anh hùng', 'Đầu game, với ba anh hùng đầu tiên'],
      ['Cả chín anh hùng Deepforge làm việc trong Crystal Vault màu xanh, kèm sản lượng của từng người', 'Cả đội trong Crystal Vault'],
      ['Thẻ Quests của Deepforge với sự kiện cuối tuần, chuyến thám hiểm và nhiệm vụ hằng ngày', 'Sự kiện cuối tuần, thám hiểm và nhiệm vụ hằng ngày'],
      ['Thẻ Relics của Deepforge với 8 trên 12 cổ vật đã tìm thấy, ở Sunken Garden', 'Cổ vật, ở khu vực vô tận đầu tiên'],
    ],
  },
  wildlands: {
    title: 'Wildlands: game sinh tồn pixel',
    context: 'Dự án cá nhân, tải về cho Windows',
    summary: 'Game sinh tồn làm bằng Godot 4 trong một thế giới vô tận được tạo tự động. Thu thập, chế tạo, xây nhà và trụ lại càng lâu càng tốt.',
    problem: 'Thế giới không có điểm cuối, nhưng cùng một hạt giống phải luôn cho ra cùng một thế giới, và ván đã lưu phải tải lại y nguyên.',
    solution: 'Mỗi ô đất được tính chỉ từ hạt giống và vị trí của nó, với nhiều lớp nhiễu simplex cho độ cao, nhiệt độ và độ ẩm. Nhờ vậy các phần của thế giới có thể được tạo theo bất kỳ thứ tự nào, và file lưu chỉ cần hạt giống cùng những gì đã thay đổi. Số phiên bản của bộ tạo thế giới giúp các file lưu cũ giữ nguyên bản đồ cũ.',
    learned: 'Làm điều mình thấy vui là động lực tốt hơn bất cứ thứ gì khác. Mình rất thích Wildlands, và làm ra nó rất vui.',
    change: 'Mình sẽ mời nhiều người chơi thử từ sớm và để góp ý của họ quyết định nên cải thiện gì tiếp theo.',
    highlights: [
      'Thế giới vô tận từ một hạt giống, với bảy vùng khí hậu, hang động và hai con trùm',
      'Cơn đói, cơn khát và thân nhiệt, cùng với chế tạo, xây dựng, câu cá và những đêm phải sống sót',
      'Chế độ sáng tạo với cọ vẽ, sao chép và dán, hoàn tác và bản thiết kế',
      'Vật phẩm, công thức và sinh vật được khai báo bằng JSON',
      'Trong bản mới nhất (3.1, chưa phát hành): làng mạc, trồng trọt, thị trấn của riêng bạn với cư dân, cướp phá và buôn bán, cùng vùng biển để lặn',
    ],
    flow: ['Hạt giống', 'Bộ tạo thế giới', 'Thu thập và chế tạo', 'Xây nhà'],
    screenshots: [
      ['Nhân vật Wildlands bên giếng nước của một ngôi làng, với nhà cửa, các thanh trạng thái, đồng hồ và bản đồ nhỏ', 'Một ngôi làng để ghé thăm và buôn bán'],
      ['Hang động Wildlands với tinh thể tím phát sáng, sông ngầm và những kệ sách cũ', 'Cánh đồng tinh thể sâu dưới lòng đất'],
      ['Nhân vật Wildlands trên bè phía trên rạn san hô, với một con tàu đắm dưới làn nước trong', 'Rạn san hô và con tàu đắm nhìn từ trên bè'],
      ['Nhân vật Wildlands bơi giữa san hô dưới đáy biển, với thanh dưỡng khí', 'Lặn xuống đáy biển trước khi hết dưỡng khí'],
      ['Trang thị trấn của Wildlands với mười cư dân, nhu cầu của họ và các công việc để chọn', 'Thị trấn của riêng bạn, nơi cư dân có nhu cầu và công việc'],
      ['Bảng chế tạo của Wildlands với công thức được xếp theo công cụ, xây dựng, vũ khí, giáp và thức ăn', 'Bảng chế tạo'],
    ],
  },
}

// Same order as `education` in resume.json.
export const educationVi = [
  { degree: 'Cử nhân Công nghệ Thông tin', institution: 'Đại học RMIT', period: 'Tháng 10/2024 đến nay', note: 'Học bổng thành tích 50%' },
]

export const linksVi = { 'Source on GitHub': 'Mã nguồn trên GitHub', Download: 'Tải về' }
