/* CLB AI Trường T · v13 – Ngôi nhà Mầm: 4 khu Hiểu · Luyện · Tra cứu · Kiểm tra; Bộ quy tắc, 4 bước ươm mầm & nhật ký, Mầm Anh ngữ, đếm ngược kì thi, NotebookLM, móc khóa & bài hát, khoe mô hình, giấy chứng nhận mới */
(function () {
  'use strict';
  var A = 'assets/';
  var L = {
    notebook: 'https://notebooklm.google.com/notebook/7ba133e5-d267-4a5a-973c-35db703d72dc',
    tiktok: 'https://www.tiktok.com/@tuhocthongminhcungai',
    sheetCopy: 'https://docs.google.com/spreadsheets/d/1jImmbbyA6UcgeP2zS-NQ6_fYCKlr9NyPX4yfOm2oZy0/copy',
    sheetView: 'https://docs.google.com/spreadsheets/d/1jImmbbyA6UcgeP2zS-NQ6_fYCKlr9NyPX4yfOm2oZy0/edit?usp=sharing',
    camnang: A + 'cam-nang-tu-hoc-cung-ai.pdf',
    quytac: A + 'bo-quy-tac-su-dung-AI.pdf',
    sotay: A + 'so-tay-NotebookLM.pdf',
    word: A + '20-cau-lenh-mau.docx',
    song: A + 'nam-dieu-nho-nha.m4a'
  };
  var EXAMS = [
    { id: 'gk', icon: '📝', name: 'Thi giữa học kì I', sub: 'Tuần 16 · bắt đầu thứ Hai 21/12/2026', at: '2026-12-21T07:00:00+07:00', end: '2026-12-27T00:00:00+07:00', tips: ['Mỗi tối ôn 2 môn, mỗi môn 45 phút: 15 phút tự nhớ lại, 20 phút làm bài, 10 phút nhờ AI ra câu hỏi tự kiểm tra.', 'Gấp sách, tự giảng lại bài cho bạn hoặc cho chính mình.', 'Ghi vào nhật ký ươm mầm: hôm nay ôn gì, còn hổng chỗ nào.', 'Ngủ đủ giấc trước ngày thi – não cần nghỉ để nhớ lâu.'] },
    { id: 'tn', icon: '🎓', name: 'Thi tốt nghiệp THPT 2027', sub: 'Dự kiến 11 – 12/6/2027 (theo Bộ GD&ĐT)', at: '2027-06-11T07:30:00+07:00', end: '2027-06-13T00:00:00+07:00', tips: ['Chia ôn tập theo tuần: mỗi tuần một chuyên đề, cuối tuần làm một đề tự luyện.', 'Dùng NotebookLM tạo câu hỏi từ chính đề cương của thầy cô.', 'Sai câu nào, ghi lại vào sổ lỗi sai và ôn lại sau 3 ngày.', 'Tự nghĩ trước – hỏi AI sau: AI chỉ gợi ý cách làm, không làm đề thay bạn.'] }
  ];
  var WORDS = [
    ['learn', '/lɜːn/', 'v', 'học', 'I learn a new word every day.', 'Mình học một từ mới mỗi ngày.'],
    ['study', '/ˈstʌdi/', 'v', 'học, nghiên cứu', 'I study history after dinner.', 'Mình học Lịch sử sau bữa tối.'],
    ['homework', '/ˈhəʊmwɜːk/', 'n', 'bài tập về nhà', 'I do my homework before I ask AI.', 'Mình làm bài tập trước khi hỏi AI.'],
    ['goal', '/ɡəʊl/', 'n', 'mục tiêu', 'My goal is to read ten pages today.', 'Mục tiêu của mình là đọc mười trang hôm nay.'],
    ['plan', '/plæn/', 'n, v', 'kế hoạch; lên kế hoạch', 'Let’s plan our week together.', 'Cùng lên kế hoạch cho tuần này nhé.'],
    ['practice', '/ˈpræktɪs/', 'n, v', 'luyện tập', 'Practice makes perfect.', 'Luyện tập nhiều sẽ thành thạo.'],
    ['review', '/rɪˈvjuː/', 'v', 'ôn lại', 'I review my notes before the test.', 'Mình ôn lại vở ghi trước bài kiểm tra.'],
    ['explain', '/ɪkˈspleɪn/', 'v', 'giải thích', 'Can you explain it again?', 'Bạn giải thích lại được không?'],
    ['hint', '/hɪnt/', 'n', 'gợi ý', 'Give me a hint, not the answer.', 'Cho mình gợi ý, đừng cho đáp án.'],
    ['answer', '/ˈɑːnsə/', 'n, v', 'câu trả lời; trả lời', 'I found the answer by myself.', 'Mình tự tìm ra câu trả lời.'],
    ['question', '/ˈkwestʃən/', 'n', 'câu hỏi', 'Ask one question at a time.', 'Hỏi từng câu một thôi.'],
    ['mistake', '/mɪˈsteɪk/', 'n', 'lỗi sai', 'Mistakes help us learn.', 'Lỗi sai giúp chúng ta học.'],
    ['check', '/tʃek/', 'v', 'kiểm tra', 'Check the answer in your textbook.', 'Kiểm tra đáp án trong sách giáo khoa.'],
    ['source', '/sɔːs/', 'n', 'nguồn', 'Always check the source.', 'Luôn kiểm tra nguồn tin.'],
    ['fact', '/fækt/', 'n', 'sự thật, dữ kiện', 'Is this a fact or an opinion?', 'Đây là sự thật hay ý kiến?'],
    ['opinion', '/əˈpɪnjən/', 'n', 'ý kiến', 'In my opinion, this book is great.', 'Theo ý mình, cuốn sách này rất hay.'],
    ['true', '/truː/', 'adj', 'đúng, thật', 'Not everything online is true.', 'Không phải mọi thứ trên mạng đều đúng.'],
    ['false', '/fɔːls/', 'adj', 'sai', 'This sentence is false.', 'Câu này sai.'],
    ['honest', '/ˈɒnɪst/', 'adj', 'trung thực', 'Be honest about using AI.', 'Hãy trung thực khi dùng AI.'],
    ['careful', '/ˈkeəfl/', 'adj', 'cẩn thận', 'Be careful with your password.', 'Cẩn thận với mật khẩu của bạn.'],
    ['safe', '/seɪf/', 'adj', 'an toàn', 'Keep your information safe.', 'Giữ thông tin của bạn an toàn.'],
    ['password', '/ˈpɑːswɜːd/', 'n', 'mật khẩu', 'Never share your password.', 'Đừng bao giờ chia sẻ mật khẩu.'],
    ['privacy', '/ˈprɪvəsi/', 'n', 'quyền riêng tư', 'Protect your privacy online.', 'Bảo vệ quyền riêng tư khi lên mạng.'],
    ['scam', '/skæm/', 'n', 'trò lừa đảo', 'This message looks like a scam.', 'Tin nhắn này trông như lừa đảo.'],
    ['tool', '/tuːl/', 'n', 'công cụ', 'AI is a tool, not a teacher.', 'AI là công cụ, không phải thầy cô.'],
    ['smart', '/smɑːt/', 'adj', 'thông minh', 'Use AI in a smart way.', 'Dùng AI một cách thông minh.'],
    ['think', '/θɪŋk/', 'v', 'suy nghĩ', 'Think first, ask AI later.', 'Tự nghĩ trước, hỏi AI sau.'],
    ['idea', '/aɪˈdɪə/', 'n', 'ý tưởng', 'That is a great idea!', 'Ý tưởng hay quá!'],
    ['create', '/kriˈeɪt/', 'v', 'tạo ra, sáng tạo', 'We create a poster about AI.', 'Chúng mình làm một áp phích về AI.'],
    ['solve', '/sɒlv/', 'v', 'giải quyết, giải', 'I can solve this problem.', 'Mình giải được bài này.'],
    ['problem', '/ˈprɒbləm/', 'n', 'vấn đề, bài toán', 'Let’s solve the problem step by step.', 'Cùng giải bài toán từng bước.'],
    ['step', '/step/', 'n', 'bước', 'Follow these four steps.', 'Làm theo bốn bước này.'],
    ['skill', '/skɪl/', 'n', 'kĩ năng', 'Self-study is an important skill.', 'Tự học là một kĩ năng quan trọng.'],
    ['improve', '/ɪmˈpruːv/', 'v', 'cải thiện, tiến bộ', 'My English is improving.', 'Tiếng Anh của mình đang tiến bộ.'],
    ['progress', '/ˈprəʊɡres/', 'n', 'sự tiến bộ', 'Look at your progress this week!', 'Nhìn tiến bộ tuần này của bạn kìa!'],
    ['effort', '/ˈefət/', 'n', 'sự cố gắng', 'Your effort is important.', 'Sự cố gắng của bạn rất quan trọng.'],
    ['habit', '/ˈhæbɪt/', 'n', 'thói quen', 'Reading every day is a good habit.', 'Đọc mỗi ngày là thói quen tốt.'],
    ['focus', '/ˈfəʊkəs/', 'v, n', 'tập trung', 'Turn off your phone and focus.', 'Tắt điện thoại và tập trung nào.'],
    ['remember', '/rɪˈmembə/', 'v', 'nhớ', 'I remember five rules.', 'Mình nhớ năm điều.'],
    ['forget', '/fəˈɡet/', 'v', 'quên', 'Don’t forget to review.', 'Đừng quên ôn bài.'],
    ['understand', '/ˌʌndəˈstænd/', 'v', 'hiểu', 'Now I understand the lesson.', 'Giờ mình hiểu bài rồi.'],
    ['summary', '/ˈsʌməri/', 'n', 'bản tóm tắt', 'Write a short summary.', 'Viết một đoạn tóm tắt ngắn.'],
    ['note', '/nəʊt/', 'n', 'ghi chú', 'I take notes in class.', 'Mình ghi chép trong giờ học.'],
    ['textbook', '/ˈtekstbʊk/', 'n', 'sách giáo khoa', 'Compare it with your textbook.', 'Đối chiếu với sách giáo khoa nhé.'],
    ['exam', '/ɪɡˈzæm/', 'n', 'kì thi', 'The exam is coming soon.', 'Kì thi sắp đến rồi.'],
    ['test', '/test/', 'n', 'bài kiểm tra', 'I got a good mark on the test.', 'Mình được điểm tốt bài kiểm tra.'],
    ['score', '/skɔː/', 'n', 'điểm số', 'My score went up this month.', 'Điểm của mình tăng tháng này.'],
    ['subject', '/ˈsʌbdʒɪkt/', 'n', 'môn học', 'History is my favourite subject.', 'Lịch sử là môn mình thích nhất.'],
    ['history', '/ˈhɪstri/', 'n', 'lịch sử', 'We learn history from many sources.', 'Chúng ta học lịch sử từ nhiều nguồn.'],
    ['geography', '/dʒiˈɒɡrəfi/', 'n', 'địa lí', 'Geography helps us read maps.', 'Địa lí giúp ta đọc bản đồ.'],
    ['literature', '/ˈlɪtrətʃə/', 'n', 'văn học', 'I love Vietnamese literature.', 'Mình yêu văn học Việt Nam.'],
    ['science', '/ˈsaɪəns/', 'n', 'khoa học', 'Science explains the world.', 'Khoa học giải thích thế giới.'],
    ['research', '/rɪˈsɜːtʃ/', 'n', 'nghiên cứu', 'Our group did a small research project.', 'Nhóm mình làm một đề tài nghiên cứu nhỏ.'],
    ['survey', '/ˈsɜːveɪ/', 'n', 'khảo sát', 'We did a survey in our school.', 'Chúng mình làm khảo sát ở trường.'],
    ['result', '/rɪˈzʌlt/', 'n', 'kết quả', 'The result is better than before.', 'Kết quả tốt hơn trước.'],
    ['data', '/ˈdeɪtə/', 'n', 'dữ liệu', 'AI learns from data.', 'AI học từ dữ liệu.'],
    ['chart', '/tʃɑːt/', 'n', 'biểu đồ', 'Look at the chart carefully.', 'Nhìn kĩ biểu đồ nhé.'],
    ['compare', '/kəmˈpeə/', 'v', 'so sánh', 'Compare the two answers.', 'So sánh hai câu trả lời.'],
    ['choose', '/tʃuːz/', 'v', 'chọn', 'Choose the best answer.', 'Chọn đáp án đúng nhất.'],
    ['correct', '/kəˈrekt/', 'adj, v', 'đúng; sửa lỗi', 'Please correct my sentence.', 'Hãy sửa câu của mình.'],
    ['example', '/ɪɡˈzɑːmpl/', 'n', 'ví dụ', 'Can you give me an example?', 'Bạn cho mình một ví dụ được không?'],
    ['meaning', '/ˈmiːnɪŋ/', 'n', 'nghĩa', 'What is the meaning of this word?', 'Từ này nghĩa là gì?'],
    ['sentence', '/ˈsentəns/', 'n', 'câu', 'Make a sentence with this word.', 'Đặt một câu với từ này.'],
    ['paragraph', '/ˈpærəɡrɑːf/', 'n', 'đoạn văn', 'I wrote a short paragraph.', 'Mình viết một đoạn văn ngắn.'],
    ['speak', '/spiːk/', 'v', 'nói', 'Speak slowly and clearly.', 'Nói chậm và rõ ràng.'],
    ['listen', '/ˈlɪsn/', 'v', 'nghe', 'Listen and repeat.', 'Nghe và nhắc lại.'],
    ['repeat', '/rɪˈpiːt/', 'v', 'nhắc lại', 'Repeat the word three times.', 'Nhắc lại từ ba lần.'],
    ['read', '/riːd/', 'v', 'đọc', 'I read a story every night.', 'Mỗi tối mình đọc một câu chuyện.'],
    ['write', '/raɪt/', 'v', 'viết', 'Write the answer by yourself.', 'Tự viết câu trả lời nhé.'],
    ['translate', '/trænsˈleɪt/', 'v', 'dịch', 'Try to translate it first.', 'Thử tự dịch trước đã.'],
    ['pronounce', '/prəˈnaʊns/', 'v', 'phát âm', 'How do you pronounce this word?', 'Từ này phát âm thế nào?'],
    ['vocabulary', '/vəˈkæbjələri/', 'n', 'từ vựng', 'Learn vocabulary a little every day.', 'Học từ vựng mỗi ngày một chút.'],
    ['grammar', '/ˈɡræmə/', 'n', 'ngữ pháp', 'Grammar is easier with examples.', 'Ngữ pháp dễ hơn khi có ví dụ.'],
    ['confident', '/ˈkɒnfɪdənt/', 'adj', 'tự tin', 'I feel confident now.', 'Giờ mình thấy tự tin rồi.'],
    ['brave', '/breɪv/', 'adj', 'dũng cảm', 'Be brave and ask your teacher.', 'Mạnh dạn hỏi thầy cô nhé.'],
    ['curious', '/ˈkjʊəriəs/', 'adj', 'tò mò, ham hiểu biết', 'Stay curious about the world.', 'Luôn tò mò về thế giới.'],
    ['patient', '/ˈpeɪʃnt/', 'adj', 'kiên nhẫn', 'Be patient with yourself.', 'Hãy kiên nhẫn với chính mình.'],
    ['kind', '/kaɪnd/', 'adj', 'tốt bụng', 'Be kind to your classmates.', 'Hãy tử tế với bạn cùng lớp.'],
    ['teamwork', '/ˈtiːmwɜːk/', 'n', 'làm việc nhóm', 'Teamwork makes our club strong.', 'Làm việc nhóm giúp CLB mạnh hơn.'],
    ['club', '/klʌb/', 'n', 'câu lạc bộ', 'Welcome to our AI club!', 'Chào mừng đến với CLB AI!'],
    ['member', '/ˈmembə/', 'n', 'thành viên', 'Our club has many new members.', 'CLB có nhiều thành viên mới.'],
    ['friend', '/frend/', 'n', 'bạn', 'Study with a friend.', 'Học cùng một người bạn.'],
    ['teacher', '/ˈtiːtʃə/', 'n', 'giáo viên', 'Ask your teacher when you are not sure.', 'Hỏi thầy cô khi chưa chắc chắn.'],
    ['library', '/ˈlaɪbrəri/', 'n', 'thư viện', 'Let’s meet at the library.', 'Hẹn nhau ở thư viện nhé.'],
    ['schedule', '/ˈʃedjuːl/', 'n', 'lịch, thời gian biểu', 'Make a study schedule.', 'Lập thời gian biểu học tập.'],
    ['deadline', '/ˈdedlaɪn/', 'n', 'hạn chót', 'The deadline is on Friday.', 'Hạn chót là thứ Sáu.'],
    ['finish', '/ˈfɪnɪʃ/', 'v', 'hoàn thành', 'I finished my plan today.', 'Hôm nay mình hoàn thành kế hoạch.'],
    ['start', '/stɑːt/', 'v', 'bắt đầu', 'Start with the easy questions.', 'Bắt đầu với câu dễ.'],
    ['try', '/traɪ/', 'v', 'thử, cố gắng', 'Try again. You can do it!', 'Thử lại nhé. Bạn làm được mà!'],
    ['succeed', '/səkˈsiːd/', 'v', 'thành công', 'Work hard and you will succeed.', 'Chăm chỉ rồi bạn sẽ thành công.'],
    ['challenge', '/ˈtʃælɪndʒ/', 'n', 'thử thách', 'Join the 15-day challenge.', 'Tham gia thử thách 15 ngày.'],
    ['reward', '/rɪˈwɔːd/', 'n', 'phần thưởng', 'You get a reward after 15 days.', 'Bạn nhận phần thưởng sau 15 ngày.'],
    ['seed', '/siːd/', 'n', 'hạt giống', 'Every big tree starts from a seed.', 'Cây lớn nào cũng bắt đầu từ một hạt giống.'],
    ['grow', '/ɡrəʊ/', 'v', 'lớn lên, phát triển', 'We grow a little every day.', 'Mỗi ngày ta lớn lên một chút.'],
    ['future', '/ˈfjuːtʃə/', 'n', 'tương lai', 'AI will be part of our future.', 'AI sẽ là một phần tương lai của chúng ta.'],
    ['online', '/ˌɒnˈlaɪn/', 'adj, adv', 'trực tuyến', 'Be polite online.', 'Lịch sự khi lên mạng nhé.'],
    ['website', '/ˈwebsaɪt/', 'n', 'trang web', 'Scan the QR code to open our website.', 'Quét mã QR để mở trang web của CLB.'],
    ['chatbot', '/ˈtʃætbɒt/', 'n', 'trợ lý trò chuyện', 'Mầm is a friendly chatbot.', 'Mầm là trợ lý trò chuyện thân thiện.'],
    ['prompt', '/prɒmpt/', 'n', 'câu lệnh (cho AI)', 'A good prompt gets a good hint.', 'Câu lệnh tốt sẽ nhận gợi ý tốt.']
  ];
  var ZONES = [
    { id: 'hieu', n: 1, name: 'Cẩm nang', verb: 'Hiểu', icon: '🧭', c1: '#8b6cf0', c2: '#f39ac0', tint: '#efe8ff', photo: 'phong-1-cam-nang.jpg',
      desc: 'Hiểu đúng trước khi dùng AI: đọc cẩm nang, nhớ 5 điều, biết cách đặt câu lệnh.',
      items: [['cam-nang', '🧭', 'Cẩm nang 5 chặng', 'Tự học thông minh từng bước', 'p-lav'], ['quy-tac', '📜', 'Bộ quy tắc AI', '5 điều nhớ & ký cam kết', 'p-pink'], ['cau-lenh', '💬', 'Câu lệnh mẫu', '20 câu lệnh theo từng môn', 'p-peach'], ['tuyen-truyen', '🖼️', 'Infographic', '3 ảnh tuyên truyền', 'p-sky']] },
    { id: 'luyen', n: 2, name: 'Sân chơi', verb: 'Luyện', icon: '🎮', c1: '#22b38a', c2: '#7cd4ff', tint: '#e2f8ef', photo: 'phong-2-san-choi.jpg',
      desc: 'Luyện mỗi ngày một chút: chơi game kiến thức, học một từ tiếng Anh, giữ thử thách 15 ngày.',
      items: [['tro-choi', '🎮', 'Sân chơi', '4 trò chơi kiến thức', 'p-mint'], ['anh-ngu', '🔤', 'Mầm Anh ngữ', 'Mỗi ngày một từ tiếng Anh', 'p-sky'], ['thu-thach', '🌱', 'Thử thách 15 ngày', 'Tưới cây Mầm, nhận quà', 'p-pink']] },
    { id: 'tra-cuu', n: 3, name: 'Thư viện', verb: 'Tra cứu', icon: '🔎', c1: '#3f8ef0', c2: '#8fd0ff', tint: '#e4f1ff', photo: 'phong-3-thu-vien.jpg',
      desc: 'Tra cứu có nguồn: trợ lý NotebookLM trả lời theo tài liệu của bạn, kho tài liệu tải về, bài viết của CLB.',
      items: [['thu-vien', '📚', 'Trợ lý NotebookLM', 'Trợ lý, sổ tay, tài liệu tải về', 'p-blue'], ['bai-viet', '📰', 'Bài viết', 'Tin giáo dục, mẹo học, an toàn mạng', 'p-sand'], ['tai-lieu', '🗂️', 'Kho tài liệu', 'Phiếu học tập, đề ôn', 'p-mint']] },
    { id: 'kiem-tra', n: 4, name: 'Theo dõi', verb: 'Kiểm tra', icon: '✅', c1: '#f07c3e', c2: '#ffc23d', tint: '#fff0e2', photo: 'phong-4-theo-doi.jpg',
      desc: 'Tự kiểm tra hành trình: 4 bước ươm mầm, nhật ký tự học, chuỗi ngày học và đếm ngược kì thi.',
      items: [['uom-mam', '🌿', 'Ươm mầm & nhật ký', '4 bước dùng AI, sổ tự học', 'p-mint'], ['dem-nguoc', '⏳', 'Đếm ngược kì thi', 'Giữa kì I · Tốt nghiệp THPT', 'p-peach'], ['chuoi-lua', '🔥', 'Chuỗi lửa & tiến độ', 'Chuỗi ngày học, thú cưng', 'p-pink']] }
  ];

  /* ---------- tiện ích ---------- */
  var $ = function (id) { return document.getElementById(id); };
  function h(tag, attrs, kids) {
    var e = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) {
      var v = attrs[k]; if (v == null || v === false) return;
      if (k === 'class') e.className = v; else if (k === 'text') e.textContent = v; else if (k === 'html') e.innerHTML = v;
      else if (k.slice(0, 2) === 'on') e.addEventListener(k.slice(2), v); else if (k === 'style') e.style.cssText = v; else e.setAttribute(k, v === true ? '' : v);
    });
    (kids || []).forEach(function (c) { if (c == null) return; e.appendChild(typeof c === 'string' ? document.createTextNode(c) : c); });
    return e;
  }
  var get = function (k, d) { try { var v = localStorage.getItem('clbmam_x13_' + k); return v == null ? d : JSON.parse(v); } catch (_) { return d; } };
  var put = function (k, v) { try { localStorage.setItem('clbmam_x13_' + k, JSON.stringify(v)); } catch (_) {} };
  var vnNow = function () { return new Date(Date.now() + 7 * 3600e3); };
  var todayKey = function () { return vnNow().toISOString().slice(0, 10); };
  var dmy = function (k) { return k.split('-').reverse().join('/'); };
  function toast(msg) {
    var t = h('div', { class: 'x13-toast', text: msg }); document.body.appendChild(t);
    setTimeout(function () { t.classList.add('on'); }, 20); setTimeout(function () { t.classList.remove('on'); setTimeout(function () { t.remove(); }, 400); }, 2600);
  }
  function copy(txt, btn) {
    var done = function () { if (btn) { var o = btn.textContent; btn.textContent = '✓ Đã chép'; setTimeout(function () { btn.textContent = o; }, 1400); } toast('Đã chép – dán vào AI và sửa cho đúng bài của bạn nhé!'); };
    try { navigator.clipboard.writeText(txt).then(done, function () { fallback(); }); } catch (_) { fallback(); }
    function fallback() { var ta = h('textarea', { style: 'position:fixed;opacity:0' }); ta.value = txt; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); done(); } catch (_) {} ta.remove(); }
  }
  function beep() { try { var C = window.AudioContext || window.webkitAudioContext; var a = new C(); [660, 880, 990].forEach(function (f, i) { var o = a.createOscillator(), g = a.createGain(); o.frequency.value = f; o.connect(g); g.connect(a.destination); g.gain.setValueAtTime(.18, a.currentTime + i * .18); g.gain.exponentialRampToValueAtTime(.001, a.currentTime + i * .18 + .25); o.start(a.currentTime + i * .18); o.stop(a.currentTime + i * .18 + .26); }); } catch (_) {} }
  function speak(text) {
    try { var s = window.speechSynthesis; if (!s) { toast('Máy bạn chưa hỗ trợ đọc to.'); return; } s.cancel(); var u = new SpeechSynthesisUtterance(text); u.lang = 'en-US'; u.rate = .85; var v = s.getVoices().filter(function (x) { return /^en(-|_)US/i.test(x.lang); })[0]; if (v) u.voice = v; s.speak(u); } catch (_) {}
  }
  function heading(kicker, kcls, title, hl, p) {
    return h('div', { class: 'section-heading split-heading' }, [h('div', null, [h('span', { class: 'section-kicker ' + (kcls || 'purple'), text: kicker }), h('h2', null, [title + ' ', h('span', { class: 'text-coral', text: hl })])]), p ? h('p', { text: p }) : null]);
  }
  function section(id, kids, extra) { return h('section', { id: id, class: 'section-pad x13 ' + (extra || ''), 'data-view': id, 'data-x13': '1' }, [h('div', { class: 'container' }, kids)]); }
  function btn(text, href, cls, dl) { return h('a', { class: 'btn btn-small ' + (cls || 'btn-primary'), href: href, target: /^https?:/.test(href) || dl ? '_blank' : null, rel: 'noopener', download: dl || null, text: text }); }

  /* ---------- trình phát bài hát ---------- */
  function songPlayer(small) {
    var au = h('audio', { preload: 'none', src: L.song });
    var play = h('button', { class: 'x13-play', type: 'button', 'aria-label': 'Phát bài hát', text: '▶' });
    var bar = h('i'); var prog = h('div', { class: 'x13-prog' }, [bar]); var tm = h('small', { class: 'x13-tm', text: '0:00 / 0:39' });
    var eq = h('div', { class: 'x13-eq' }, [h('b'), h('b'), h('b'), h('b'), h('b')]);
    var fmt = function (s) { s = Math.max(0, Math.round(s || 0)); return Math.floor(s / 60) + ':' + ('0' + s % 60).slice(-2); };
    play.addEventListener('click', function () { document.querySelectorAll('.x13-song audio').forEach(function (o) { if (o !== au) o.pause(); }); if (au.paused) au.play().catch(function () { toast('Chưa phát được – thử lại nhé!'); }); else au.pause(); });
    au.addEventListener('play', function () { play.textContent = '❚❚'; wrap.classList.add('on'); });
    au.addEventListener('pause', function () { play.textContent = '▶'; wrap.classList.remove('on'); });
    au.addEventListener('timeupdate', function () { bar.style.width = (au.currentTime / (au.duration || 39) * 100) + '%'; tm.textContent = fmt(au.currentTime) + ' / ' + fmt(au.duration || 39); });
    prog.addEventListener('click', function (e) { var r = prog.getBoundingClientRect(); au.currentTime = (e.clientX - r.left) / r.width * (au.duration || 39); if (au.paused) au.play(); });
    var wrap = h('div', { class: 'x13-song' + (small ? ' small' : '') }, [au, play, h('div', { class: 'x13-song-main' }, [h('b', { text: '🎵 Năm điều nhớ nha' }), h('span', { text: 'Bài hát của CLB · Tự làm – Gợi ý – Kiểm chứng – Giữ kín – Ghi rõ' }), prog, tm]), eq, small ? null : h('a', { class: 'x13-dl', href: L.song, download: 'Nam_dieu_nho_nha.m4a', title: 'Tải bài hát', text: '⬇' })]);
    return wrap;
  }

  /* ---------- 4 khu: trang của từng khu ---------- */
  function zoneSection(z) {
    var grid = h('div', { class: 'x13-zone-items' }, z.items.map(function (it) {
      return h('a', { class: 'x13-zi', href: '#' + it[0], style: '--zt:var(--' + it[4] + ')' }, [h('span', { class: 'x13-zi-ic', text: it[1] }), h('b', { text: it[2] }), h('small', { text: it[3] }), h('em', { text: 'Vào xem →' })]);
    }));
    var extra = null;
    if (z.id === 'kiem-tra') extra = h('div', { class: 'x13-parent' }, [h('div', null, [h('b', { text: '👨‍👩‍👧 Góc phụ huynh' }), h('span', { text: 'Phụ huynh đăng nhập bằng tài khoản của con để xem chuỗi ngày học, nhiệm vụ đã làm và tiến độ thử thách.' })]), h('button', { class: 'btn btn-small btn-primary', type: 'button', text: '🔐 Đăng nhập', onclick: function () { var b = $('acctTopBtn'); if (b) b.click(); } })]);
    if (z.id === 'luyen') extra = h('div', { class: 'x13-parent' }, [h('div', null, [h('b', { text: '🌱 Hỏi trợ lý Mầm' }), h('span', { text: 'Bí bài? Mầm gợi ý từng bước, không đưa đáp án. Bấm nút “Hỏi Mầm” ở góc dưới màn hình.' })])]);
    return section(z.id, [
      h('div', { class: 'x13-zone-hero', style: '--z1:' + z.c1 + ';--z2:' + z.c2 }, [
        h('div', { class: 'x13-zone-txt' }, [h('span', { class: 'x13-zone-no', text: z.n }), h('span', { class: 'x13-zone-kick', text: 'NGÔI NHÀ MẦM · KHU ' + z.n }), h('h2', null, [z.name + ' ', h('span', { class: 'x13-verb', text: z.icon + ' ' + z.verb })]), h('p', { text: z.desc }),
          h('div', { class: 'x13-zone-nav' }, ZONES.map(function (o) { return h('a', { href: '#' + o.id, class: o.id === z.id ? 'on' : '', text: o.n + ' · ' + o.verb }); }))]),
        h('img', { class: 'x13-zone-photo', src: A + z.photo, alt: 'Phòng ' + z.name + ' trong mô hình Ngôi nhà Mầm', loading: 'lazy' })]),
      grid, extra]);
  }

  /* ---------- Bộ quy tắc ---------- */
  function quyTac() {
    var RULES = [['✋', 'Tự làm trước, hỏi AI sau', 'Tự làm khoảng 15 phút trước khi hỏi. Tránh chụp đề gửi AI ngay.'], ['💡', 'Xin gợi ý, không xin đáp án', 'Hỏi “Gợi ý bước tiếp” thay vì “Giải giúp bài này”.'], ['🔍', 'Kiểm chứng trước khi tin', 'Đối chiếu câu trả lời của AI với sách giáo khoa và vở ghi.'], ['🔒', 'Giữ kín thông tin cá nhân', 'Giữ kín số điện thoại, địa chỉ và mật khẩu.'], ['✍️', 'Ghi rõ phần AI hỗ trợ', 'Ghi tên công cụ AI đã dùng và phần việc AI hỗ trợ.']];
    var WHEN = [['Tự học, ôn bài', 'Thực hiện theo 4 bước ươm mầm.', 'ok', 'ĐƯỢC DÙNG'], ['Bài tập về nhà', 'Tự làm trước, sau đó mới hỏi gợi ý.', 'mid', 'CÓ ĐIỀU KIỆN'], ['Bài văn, đoạn văn', 'Chỉ hỏi gợi ý ý tưởng rồi tự viết bài.', 'mid', 'CÓ ĐIỀU KIỆN'], ['Slide, bài dự thi, báo tường', 'Cần được cho phép và ghi rõ phần AI hỗ trợ.', 'mid', 'CÓ ĐIỀU KIỆN'], ['Kiểm tra trên lớp', 'Không dùng AI.', 'no', 'KHÔNG DÙNG'], ['Kiểm tra trực tuyến', 'Không dùng, trừ khi thầy cô cho phép.', 'no', 'KHÔNG DÙNG']];
    var ROLES = [['🧑‍🎓', 'Học sinh', ['Thực hiện 5 điều và 4 bước.', 'Ghi sổ tự học cùng AI sau mỗi buổi.', 'Tự làm bài, tránh nhờ AI làm thay.']], ['👩‍🏫', 'Giáo viên', ['Hướng dẫn dùng AI trong tiết học.', 'Kiểm tra nhanh “không AI” đầu giờ.', 'Chấm cả quá trình làm bài.']], ['👨‍👩‍👧', 'Phụ huynh', ['Theo dõi sổ tự học của con.', 'Nhắc con tự làm trước, hỏi AI sau.', 'Động viên khi con tự làm tốt.']]];
    var DECL = 'Công cụ AI: ……………\nPhần AI hỗ trợ: ……………\nPhần còn lại do mình tự làm.';
    var signed = get('pledge', null);
    var nameIn = h('input', { maxlength: '40', placeholder: 'Họ tên – lớp, VD: Nguyễn Văn An – 10A1' }); nameIn.value = (signed && signed.name) || get('pname', '');
    var checks = RULES.map(function (r, i) { var c = h('input', { type: 'checkbox' }); if (signed) c.checked = true; return h('label', { class: 'x13-chk' }, [c, ' ' + (i + 1) + '. ' + r[1]]); });
    var status = h('div', { class: 'x13-pledge-ok' });
    function paint() { var s = get('pledge', null); status.hidden = !s; if (s) status.innerHTML = '✍️ <b>' + s.name.replace(/</g, '&lt;') + '</b> đã ký cam kết ngày ' + dmy(s.day) + '. Cố lên nhé!'; }
    var sign = h('button', { class: 'btn btn-small btn-primary', type: 'button', text: '✍️ Ký cam kết', onclick: function () {
      var nm = nameIn.value.trim(); if (!nm) { toast('Ghi họ tên – lớp trước nhé!'); nameIn.focus(); return; }
      if (checks.some(function (l) { return !l.querySelector('input').checked; })) { toast('Đánh dấu đủ 5 điều rồi mới ký được nha!'); return; }
      put('pledge', { name: nm, day: todayKey() }); put('pname', nm); paint(); beep(); toast('Đã ký cam kết! Tự học vững vàng nhé 🌱');
    } });
    paint();
    return section('quy-tac', [
      heading('KHU 1 · HIỂU', 'purple', 'Bộ quy tắc', 'sử dụng AI trong tự học', 'Dùng AI để hỗ trợ việc tự học – không để AI học thay mình. Nhớ 5 điều, biết khi nào được dùng AI và ký cam kết nhé!'),
      h('div', { class: 'x13-rules' }, RULES.map(function (r, i) { return h('div', { class: 'x13-rule' }, [h('span', { class: 'x13-rule-no', text: i + 1 }), h('span', { class: 'x13-rule-ic', text: r[0] }), h('b', { text: r[1] }), h('p', { text: r[2] })]); })),
      songPlayer(),
      h('h3', { class: 'x13-h3', text: '🚦 Khi nào được dùng AI?' }),
      h('div', { class: 'x13-when' }, WHEN.map(function (w) { return h('div', { class: 'x13-w ' + w[2] }, [h('b', { text: w[0] }), h('span', { text: w[1] }), h('em', { text: w[3] })]); })),
      h('h3', { class: 'x13-h3', text: '🤝 Trách nhiệm của mỗi bên' }),
      h('div', { class: 'x13-roles' }, ROLES.map(function (r) { return h('div', { class: 'x13-role' }, [h('span', { class: 'x13-role-ic', text: r[0] }), h('b', { text: r[1] }), h('ul', null, r[2].map(function (t) { return h('li', { text: t }); }))]); })),
      h('div', { class: 'x13-two' }, [
        h('div', { class: 'x13-card' }, [h('h3', { class: 'x13-h3', text: '🏷️ Mẫu ghi rõ phần AI' }), h('pre', { class: 'x13-decl', text: DECL }), h('button', { class: 'btn btn-small btn-ghost', type: 'button', text: '📋 Chép mẫu', onclick: function (e) { copy(DECL, e.currentTarget); } })]),
        h('div', { class: 'x13-card x13-pledge' }, [h('h3', { class: 'x13-h3', text: '✍️ Ký cam kết thực hiện 5 điều' }), h('div', { class: 'x13-chks' }, checks), nameIn, sign, status])
      ]),
      h('div', { class: 'x13-poster' }, [h('img', { src: A + 'bo-quy-tac.jpg', alt: 'Bộ quy tắc sử dụng AI trong tự học', loading: 'lazy', onclick: function () { window.open(A + 'bo-quy-tac.jpg', '_blank'); } }), h('div', { class: 'x13-poster-act' }, [btn('⬇ Tải Bộ quy tắc (PDF)', L.quytac, 'btn-primary', 'Bo_quy_tac_su_dung_AI.pdf'), btn('👀 Xem ảnh lớn', A + 'bo-quy-tac.jpg', 'btn-ghost')])])
    ]);
  }

  /* ---------- 4 bước ươm mầm & nhật ký ---------- */
  function uomMam() {
    var STEPS = [['1', '🧭', 'Tự định hướng', 'Lập kế hoạch', 'Đặt mục tiêu, chọn nội dung. Nhờ AI gợi ý cách chia nhỏ bài.', '“Chia bài này thành 3 phần nhỏ.”', '#8b6cf0'], ['2', '💡', 'Hỏi gợi ý', 'Thực hiện', 'Tự làm khoảng 15 phút rồi nhờ AI gợi ý từng bước.', '“Gợi ý bước tiếp, đừng giải hộ.”', '#f0a93e'], ['3', '🛠️', 'Tự làm, phản biện', 'Thực hiện', 'Tự hoàn thành bài, sau đó nhờ AI chỉ ra lỗi sai.', '“Bài mình sai ở đâu?”', '#f06292'], ['4', '🏁', 'Tự đánh giá', 'Kiểm tra', 'Gấp sách, tự giảng lại bài. Nhờ AI ra câu hỏi ôn tập.', '“Ra 5 câu hỏi cho mình tự ôn.”', '#22b38a']];
    var total = 15 * 60, left = total, timer = null;
    var face = h('b', { class: 'x13-tface', text: '15:00' }); var ring = h('div', { class: 'x13-ring' }, [face]);
    var go = h('button', { class: 'btn btn-small btn-primary', type: 'button', text: '▶ Bắt đầu tự làm' });
    var rs = h('button', { class: 'btn btn-small btn-ghost', type: 'button', text: '↺ Làm lại' });
    function draw() { face.textContent = Math.floor(left / 60) + ':' + ('0' + left % 60).slice(-2); ring.style.setProperty('--p', ((total - left) / total * 100) + '%'); }
    go.addEventListener('click', function () {
      if (timer) { clearInterval(timer); timer = null; go.textContent = '▶ Làm tiếp'; return; }
      go.textContent = '❚❚ Tạm dừng';
      timer = setInterval(function () { left--; draw(); if (left <= 0) { clearInterval(timer); timer = null; go.textContent = '▶ Bắt đầu tự làm'; left = total; beep(); toast('Hết 15 phút tự làm! Giờ bạn có thể hỏi AI gợi ý 🌱'); var n = get('sessions', 0) + 1; put('sessions', n); cnt.textContent = n; } }, 1000);
    });
    rs.addEventListener('click', function () { if (timer) clearInterval(timer); timer = null; left = total; draw(); go.textContent = '▶ Bắt đầu tự làm'; });
    var cnt = h('b', { text: get('sessions', 0) }); draw();
    return section('uom-mam', [
      heading('KHU 4 · KIỂM TRA', 'mint', '4 bước', 'ươm mầm', 'Quy trình dùng AI trong mỗi buổi tự học: tự định hướng → hỏi gợi ý → tự làm, phản biện → tự đánh giá. Ghi lại vào nhật ký ươm mầm để thấy mình lớn lên từng ngày.'),
      h('div', { class: 'x13-steps' }, STEPS.map(function (s) { return h('div', { class: 'x13-step', style: '--sc:' + s[6] }, [h('span', { class: 'x13-step-no', text: s[0] }), h('span', { class: 'x13-step-ic', text: s[1] }), h('small', { text: s[3] }), h('b', { text: s[2] }), h('p', { text: s[4] }), h('q', { text: s[5].replace(/[“”]/g, '') }), h('button', { class: 'x13-mini', type: 'button', text: '📋 Chép câu lệnh', onclick: function (e) { copy(s[5].replace(/[“”]/g, ''), e.currentTarget); } })]); })),
      h('div', { class: 'x13-two' }, [
        h('div', { class: 'x13-card x13-timer' }, [h('h3', { class: 'x13-h3', text: '⏱️ Hẹn giờ 15 phút tự làm' }), h('p', { class: 'x13-muted', text: 'Bấm bắt đầu, tự làm bài. Hết giờ Mầm sẽ báo – lúc đó mới hỏi AI gợi ý nhé!' }), ring, h('div', { class: 'x13-row' }, [go, rs]), h('small', { class: 'x13-muted' }, ['Bạn đã hoàn thành ', cnt, ' lượt tự làm 15 phút trên máy này.'])]),
        h('div', { class: 'x13-card x13-diary' }, [h('h3', { class: 'x13-h3', text: '📗 Nhật ký ươm mầm (Sổ tự học cùng AI)' }), h('p', { class: 'x13-muted', text: 'Sổ Google Trang tính tự tính số buổi, số phút tự làm, mục tiêu đã đạt và vẽ biểu đồ tiến độ cho bạn.' }),
          h('ul', { class: 'x13-list' }, [h('li', null, [h('b', { text: 'Tổng quan: ' }), 'điền họ tên, lớp, số phút dự định từng môn – phần còn lại tự tính.']), h('li', null, [h('b', { text: 'Nhật kí tự học: ' }), 'mỗi buổi ghi một dòng: môn, nội dung, phút tự làm, AI hỗ trợ ở bước nào.']), h('li', null, [h('b', { text: 'Mục tiêu: ' }), 'viết mục tiêu cụ thể, có hạn; đạt rồi chọn “Có”.']), h('li', null, [h('b', { text: 'Gửi thầy cô: ' }), 'bấm Chia sẻ → thêm email thầy cô (quyền Người xem).'])]),
          h('div', { class: 'x13-row' }, [btn('📗 Tạo sổ của mình', L.sheetCopy, 'btn-primary'), btn('👀 Xem sổ mẫu', L.sheetView, 'btn-ghost')]), h('small', { class: 'x13-muted', text: 'Bấm “Tạo sổ của mình” → “Tạo bản sao” để có sổ riêng trong Google Drive của bạn.' })])
      ])
    ]);
  }

  /* ---------- Mầm Anh ngữ ---------- */
  function dayIdx(off) { var d = new Date(todayKey() + 'T00:00:00Z'); d.setUTCDate(d.getUTCDate() + (off || 0)); return Math.floor((d - Date.UTC(2026, 0, 1)) / 864e5); }
  function wordOf(off) { var i = ((dayIdx(off) * 37) % WORDS.length + WORDS.length) % WORDS.length; return WORDS[i]; }
  function anhNgu() {
    var w = wordOf(0); var learned = get('words', {});
    var said = h('button', { class: 'btn btn-small btn-primary', type: 'button' });
    function paintSaid() { var ok = !!learned[todayKey()]; said.textContent = ok ? '✅ Hôm nay đã học xong' : '🗣️ Mình đã đọc to 3 lần'; said.disabled = ok; streak.textContent = countStreak(); }
    function countStreak() { var n = 0; for (var i = 0; i < 400; i++) { var d = new Date(todayKey() + 'T00:00:00Z'); d.setUTCDate(d.getUTCDate() - i); var k = d.toISOString().slice(0, 10); if (learned[k]) n++; else if (i > 0) break; } return n; }
    var streak = h('b');
    said.addEventListener('click', function () { learned[todayKey()] = w[0]; put('words', learned); paintSaid(); beep(); toast('Giỏi lắm! Mai quay lại học từ mới nhé 🔤'); });
    paintSaid();
    var card = h('div', { class: 'x13-word' }, [
      h('span', { class: 'x13-word-day', text: 'Từ của ngày ' + dmy(todayKey()) }),
      h('div', { class: 'x13-word-main' }, [h('b', { class: 'x13-w-en', text: w[0] }), h('button', { class: 'x13-say', type: 'button', 'aria-label': 'Nghe phát âm', text: '🔊', onclick: function () { speak(w[0]); } })]),
      h('div', { class: 'x13-w-ipa' }, [h('span', { text: w[1] }), h('em', { text: w[2] })]),
      h('div', { class: 'x13-w-vi', text: '= ' + w[3] }),
      h('div', { class: 'x13-w-ex' }, [h('button', { class: 'x13-say small', type: 'button', 'aria-label': 'Nghe câu ví dụ', text: '🔊', onclick: function () { speak(w[4]); } }), h('div', null, [h('b', { text: w[4] }), h('span', { text: w[5] })])]),
      h('div', { class: 'x13-row' }, [said, h('small', { class: 'x13-muted' }, ['🔥 Chuỗi học từ: ', streak, ' ngày'])])
    ]);
    /* ôn 6 từ trước */
    var rev = h('div', { class: 'x13-flips' });
    for (var i = 1; i <= 6; i++) (function (x) { var f = h('button', { class: 'x13-flip', type: 'button' }, [h('b', { text: x[0] }), h('span', { text: x[3] })]); f.addEventListener('click', function () { f.classList.toggle('on'); if (f.classList.contains('on')) speak(x[0]); }); rev.appendChild(f); })(wordOf(-i));
    /* đố nhanh */
    var qz = h('div', { class: 'x13-quiz' });
    function quiz() {
      qz.innerHTML = ''; var off = -(1 + Math.floor(Math.random() * 6)); var q = wordOf(off); var opts = [q[3]];
      while (opts.length < 3) { var r = WORDS[Math.floor(Math.random() * WORDS.length)][3]; if (opts.indexOf(r) < 0) opts.push(r); }
      opts.sort(function () { return Math.random() - .5; });
      qz.appendChild(h('p', null, ['❓ ', h('b', { text: q[0] }), ' nghĩa là gì?']));
      var row = h('div', { class: 'x13-row' }); opts.forEach(function (o) { row.appendChild(h('button', { class: 'x13-opt', type: 'button', text: o, onclick: function (e) { var ok = o === q[3]; e.currentTarget.classList.add(ok ? 'ok' : 'no'); if (ok) { beep(); toast('Chính xác! 🎉'); setTimeout(quiz, 1100); } else toast('Chưa đúng – thử lại nhé!'); } })); });
      qz.appendChild(row);
    }
    quiz();
    return section('anh-ngu', [
      heading('KHU 2 · LUYỆN', 'mint', 'Mầm Anh ngữ', 'mỗi ngày một từ', 'Hưởng ứng phát động của thầy hiệu trưởng: mỗi ngày học và nói một từ tiếng Anh. Nghe – đọc to 3 lần – đặt một câu của riêng bạn.'),
      h('div', { class: 'x13-two' }, [card, h('div', { class: 'x13-card' }, [h('h3', { class: 'x13-h3', text: '🔁 Ôn lại 6 từ trước' }), h('p', { class: 'x13-muted', text: 'Nhớ nghĩa trước, rồi bấm thẻ để lật và nghe.' }), rev, h('h3', { class: 'x13-h3', text: '⚡ Đố nhanh' }), qz])]),
      h('div', { class: 'x13-tip' }, ['💬 Thử với trợ lý Mầm hoặc AI: ', h('q', { text: 'Mình vừa học từ “' + w[0] + '”. Hãy kiểm tra câu mình tự đặt, chỉ ra lỗi nếu có, đừng viết lại hộ.' })])
    ]);
  }

  /* ---------- Đếm ngược ---------- */
  function cdParts(ms) { ms = Math.max(0, ms); return [Math.floor(ms / 864e5), Math.floor(ms / 36e5) % 24, Math.floor(ms / 6e4) % 60, Math.floor(ms / 1e3) % 60]; }
  var cdTargets = [];
  function cdBox(e, big) {
    var nums = [0, 1, 2, 3].map(function () { return h('b'); }); var labels = ['ngày', 'giờ', 'phút', 'giây'];
    var box = h('div', { class: 'x13-cd ' + e.id + (big ? ' big' : '') }, [h('div', { class: 'x13-cd-top' }, [h('span', { class: 'x13-cd-ic', text: e.icon }), h('div', null, [h('b', { text: e.name }), h('small', { text: e.sub })])]), h('div', { class: 'x13-cd-nums' }, nums.map(function (n, i) { return h('div', null, [n, h('small', { text: labels[i] })]); })), h('div', { class: 'x13-cd-msg' })]);
    cdTargets.push({ e: e, nums: nums, box: box }); return box;
  }
  function cdTick() {
    var now = Date.now();
    cdTargets.forEach(function (t) {
      var at = Date.parse(t.e.at), end = Date.parse(t.e.end), p = cdParts(at - now);
      t.nums.forEach(function (n, i) { n.textContent = i ? ('0' + p[i]).slice(-2) : p[i]; });
      var msg = t.box.querySelector('.x13-cd-msg');
      msg.textContent = now >= end ? 'Đã thi xong – chúc mừng bạn! 🎉' : now >= at ? 'Đang trong kì thi – bình tĩnh, tự tin nhé! 💪' : p[0] <= 7 ? 'Chỉ còn ' + (p[0] + 1) + ' ngày – ôn theo kế hoạch nhé!' : 'Mỗi ngày một chút, đều đặn là được.';
    });
  }
  function demNguoc() {
    return section('dem-nguoc', [
      heading('KHU 4 · KIỂM TRA', 'yellow', 'Đếm ngược', 'kì thi', 'Biết còn bao nhiêu ngày để chia nhỏ việc ôn tập. Tự học đều đặn, không ôn dồn.'),
      h('div', { class: 'x13-cds' }, EXAMS.map(function (e) { return h('div', { class: 'x13-card' }, [cdBox(e, true), h('h3', { class: 'x13-h3', text: '📌 Gợi ý ôn tập' }), h('ul', { class: 'x13-list' }, e.tips.map(function (t) { return h('li', { text: t }); }))]); })),
      h('div', { class: 'x13-tip' }, ['💬 Câu lệnh lập lịch ôn: ', h('q', { text: 'Mình còn … ngày đến kì thi, mỗi tối rảnh 1 tiếng, môn yếu là … Gợi ý lịch ôn theo ngày để mình tự chọn và chỉnh.' }), h('button', { class: 'x13-mini', type: 'button', text: '📋 Chép', onclick: function (ev) { copy('Mình còn … ngày đến kì thi, mỗi tối rảnh 1 tiếng, môn yếu là … Gợi ý lịch ôn theo ngày để mình tự chọn và chỉnh.', ev.currentTarget); } })])
    ]);
  }

  /* ---------- Thư viện & NotebookLM ---------- */
  function thuVien() {
    var FLOW = [['① Tự học', 'Đọc bài trong SGK, vở ghi'], ['② Tự làm', 'Làm bài bằng sức mình trước'], ['③ Hỏi NotebookLM', 'Nhờ gợi ý, chỉ lỗi, tạo câu hỏi'], ['④ Đối chiếu', 'Bấm trích dẫn, so với tài liệu gốc'], ['⑤ Tự ghi lại', 'Viết điều đã hiểu bằng lời mình']];
    var PR = [['Nắm ý chính', 'Tóm tắt 5 ý chính của bài này, mỗi ý một câu ngắn.'], ['Hiểu khái niệm', 'Giải thích khái niệm … bằng lời dễ hiểu, kèm một ví dụ có trong bài.'], ['Hệ thống kiến thức', 'Lập dàn ý các ý chính của bài theo dạng sơ đồ.'], ['Tự kiểm tra', 'Tạo 10 câu hỏi trắc nghiệm từ bài này, chưa ghi đáp án.'], ['Xem lại bài làm', 'Đây là bài làm của mình: … Hãy chỉ ra chỗ đúng, chỗ chưa đúng dựa trên tài liệu, nhưng đừng viết lại bài giúp mình.'], ['Xin gợi ý khi bí', 'Mình đang làm bài … và bị bí ở bước … Hãy gợi ý hướng làm, không đưa đáp án.'], ['Tìm chỗ chưa hiểu', 'Hỏi mình 3 câu để kiểm tra xem mình đã hiểu phần … chưa, hỏi từng câu một.'], ['So sánh, phân biệt', 'Lập bảng so sánh … và … theo nội dung trong tài liệu.']];
    var DL = [['💬', '20 câu lệnh mẫu', 'File Word · in hoặc dán vở', L.word, '20_cau_lenh_mau_hoi_AI.docx'], ['📜', 'Bộ quy tắc sử dụng AI', 'PDF · 1 trang A4 ngang', L.quytac, 'Bo_quy_tac_su_dung_AI.pdf'], ['📘', 'Cẩm nang tự học cùng AI', 'PDF · 22 trang', L.camnang, 'Cam_nang_tu_hoc_cung_AI.pdf'], ['📓', 'Sổ tay dùng NotebookLM', 'PDF · 7 trang', L.sotay, 'So_tay_NotebookLM.pdf'], ['📗', 'Sổ tự học cùng AI', 'Google Trang tính · tạo bản sao', L.sheetCopy, null]];
    return section('thu-vien', [
      heading('KHU 3 · TRA CỨU', 'purple', 'Thư viện', '& trợ lý NotebookLM', 'Tra cứu có nguồn: NotebookLM chỉ trả lời dựa trên tài liệu của lớp và ghi rõ trích dẫn để bạn đối chiếu.'),
      h('div', { class: 'x13-nb' }, [
        h('div', { class: 'x13-nb-txt' }, [h('span', { class: 'x13-pill', text: '📒 Trợ lý NotebookLM của CLB' }), h('h3', { text: 'Hỏi theo đúng sách vở của mình' }), h('p', { text: 'Trợ lý Mầm gợi ý cách làm bài các môn; NotebookLM giúp bạn học và ôn tập từ chính tài liệu thầy cô đưa vào – có số trích dẫn, bấm vào là thấy đoạn gốc.' }),
          h('div', { class: 'x13-row' }, [btn('🚀 Mở trợ lý NotebookLM', L.notebook, 'btn-primary'), btn('📓 Đọc sổ tay hướng dẫn', L.sotay, 'btn-ghost')]), h('small', { class: 'x13-muted', text: 'Cần đăng nhập tài khoản Google. Không đưa số điện thoại, địa chỉ, ảnh cá nhân vào NotebookLM.' })]),
        h('a', { class: 'x13-nb-cover', href: L.sotay, target: '_blank', rel: 'noopener' }, [h('img', { src: A + 'so-tay-bia.jpg', alt: 'Bìa sổ tay hướng dẫn dùng NotebookLM', loading: 'lazy' })])]),
      h('div', { class: 'x13-flow' }, FLOW.map(function (f) { return h('div', null, [h('b', { text: f[0] }), h('span', { text: f[1] })]); })),
      h('h3', { class: 'x13-h3', text: '💬 Câu lệnh mẫu cho NotebookLM' }),
      h('div', { class: 'x13-prs' }, PR.map(function (p) { return h('div', { class: 'x13-pr' }, [h('small', { text: p[0] }), h('span', { text: p[1] }), h('button', { class: 'x13-mini', type: 'button', text: '📋 Chép', onclick: function (e) { copy(p[1], e.currentTarget); } })]); })),
      h('h3', { class: 'x13-h3', text: '⬇️ Tài liệu tải về' }),
      h('div', { class: 'x13-dls' }, DL.map(function (d) { return h('a', { class: 'x13-dlc', href: d[3], target: '_blank', rel: 'noopener', download: d[4] || null }, [h('span', { text: d[0] }), h('b', { text: d[1] }), h('small', { text: d[2] }), h('em', { text: d[4] ? 'Tải về ⬇' : 'Mở ↗' })]); })),
      h('div', { class: 'x13-socials' }, [h('a', { href: L.tiktok, target: '_blank', rel: 'noopener', class: 'x13-tt' }, [h('b', { text: '♪ TikTok CLB' }), h('span', { text: '@tuhocthongminhcungai · video ngắn nhắc tự học mỗi ngày' })]), h('a', { href: '#bai-viet', class: 'x13-tt alt' }, [h('b', { text: '📰 Bài viết CLB' }), h('span', { text: 'Tin giáo dục, mẹo học, an toàn mạng' })])])
    ]);
  }

  /* ---------- Ngôi nhà Mầm & móc khóa ---------- */
  function moHinh() {
    return section('mo-hinh', [
      heading('SẢN PHẨM CỦA NHÓM', 'coral', 'Ngôi nhà Mầm', '& móc khóa CLB', 'Mô hình gỗ do nhóm tự thiết kế, chế tác; mỗi phòng là một khu, quét mã QR là vào đúng khu đó trên website.'),
      h('div', { class: 'x13-house' }, [h('img', { src: A + 'mo-hinh.jpg', alt: 'Mô hình Ngôi nhà Mầm nhìn từ trên xuống', loading: 'lazy', onclick: function () { window.open(A + 'mo-hinh.jpg', '_blank'); } }),
        h('div', { class: 'x13-house-txt' }, [h('b', { text: '🏡 Ngôi nhà Mầm – Hệ sinh thái tự học thông minh cùng AI' }), h('p', { text: 'Cây Mầm ở giữa là trung tâm. Bốn phòng quanh cây là bốn bước của hành trình tự học: Hiểu – Luyện – Tra cứu – Kiểm tra. Mô hình được đặt ở bảng tin, mỗi phòng dán một mã QR.' }),
          h('div', { class: 'x13-mini-zones' }, ZONES.map(function (z) { return h('a', { href: '#' + z.id, style: '--z1:' + z.c1 }, [h('i', { text: z.n }), z.name + ' · ' + z.verb]); }))])]),
      h('div', { class: 'x13-rooms' }, ZONES.map(function (z) { return h('a', { class: 'x13-room', href: '#' + z.id, style: '--z1:' + z.c1 + ';--z2:' + z.c2 }, [h('img', { src: A + z.photo, alt: 'Phòng ' + z.name, loading: 'lazy' }), h('div', null, [h('span', { text: z.n + ' · ' + z.verb.toUpperCase() }), h('b', { text: z.icon + ' ' + z.name }), h('small', { text: z.desc })])]); })),
      h('h3', { class: 'x13-h3', text: '🔑 Móc khóa CLB' }),
      h('div', { class: 'x13-keys' }, [
        h('div', { class: 'x13-card' }, [h('img', { src: A + 'moc-khoa-so-tay.jpg', alt: 'Móc khóa sổ tay gấp 5 mặt', loading: 'lazy' }), h('b', { text: '📒 Móc khóa sổ tay gấp' }), h('p', { class: 'x13-muted', text: 'Năm mặt gấp gọn: “Tự nghĩ trước – Hỏi AI sau”, 4 bước hỏi AI thông minh, Dùng AI an toàn & trung thực, Tự học thông minh cùng AI và “Dùng AI để học – không để AI làm thay”. Mang theo cặp, cần là mở ra xem.' })]),
        h('div', { class: 'x13-card' }, [h('img', { src: A + 'moc-khoa-dia-nhac.jpg', alt: 'Móc khóa đĩa nhạc tích hợp NFC', loading: 'lazy' }), h('b', { text: '💿 Móc khóa đĩa nhạc NFC' }), h('p', { class: 'x13-muted', text: 'Móc khóa tích hợp chip NFC, lưu bài hát do chính nhóm sáng tác. Chỉ cần chạm điện thoại là nghe được giai điệu riêng của CLB.' }), songPlayer(true)])
      ])
    ]);
  }

  /* ---------- Trang chủ: khối Ngôi nhà Mầm + đếm ngược + từ của ngày ---------- */
  function homeBlock() {
    var w = wordOf(0);
    return h('section', { id: 'nha-mam', class: 'section-pad x13 x13-home', 'data-view': 'trang-chu', 'data-x13': '1' }, [h('div', { class: 'container' }, [
      h('div', { class: 'x13-home-grid' }, [
        h('a', { class: 'x13-home-photo', href: '#mo-hinh' }, [h('img', { src: A + 'mo-hinh.jpg', alt: 'Mô hình Ngôi nhà Mầm', loading: 'lazy' }), h('span', { text: '🏡 Ngôi nhà Mầm · xem mô hình →' })]),
        h('div', null, [h('span', { class: 'section-kicker purple', text: 'NGÔI NHÀ MẦM' }), h('h2', { class: 'x13-home-h' }, ['4 khu ', h('span', { class: 'text-coral', text: 'tự học thông minh' })]), h('p', { class: 'x13-muted', text: 'Hiểu – Luyện – Tra cứu – Kiểm tra. Chọn khu bạn cần hôm nay nhé!' }),
          h('div', { class: 'x13-home-zones' }, ZONES.map(function (z) { return h('a', { href: '#' + z.id, style: '--z1:' + z.c1 + ';--z2:' + z.c2 + ';--zt:' + z.tint }, [h('i', { text: z.n }), h('span', { class: 'x13-hz-ic', text: z.icon }), h('b', { text: z.name }), h('em', { text: z.verb })]); }))])
      ]),
      h('div', { class: 'x13-home-strip' }, [
        cdBox(EXAMS[0]), cdBox(EXAMS[1]),
        h('a', { class: 'x13-home-word', href: '#anh-ngu' }, [h('small', { text: '🔤 Từ tiếng Anh hôm nay' }), h('b', { text: w[0] }), h('span', { text: w[1] + ' · ' + w[3] }), h('em', { text: 'Học ngay →' })])
      ])
    ])]);
  }

  /* ---------- Menu trái: chia 4 khu ---------- */
  function regroupNav() {
    var nav = $('mainNav'); if (!nav || nav.dataset.x13) return; nav.dataset.x13 = '1';
    var map = {}; nav.querySelectorAll('a[href^="#"]').forEach(function (a) { map[a.getAttribute('href').slice(1)] = a; });
    var mk = function (id, ic, label, tone) { if (map[id]) return map[id]; var a = h('a', { href: '#' + id }, [h('span', { class: 'nav-ic', style: '--ic:var(--' + tone + ')', 'aria-hidden': 'true', text: ic }), h('span', { text: label })]); a.dataset.v = id; return a; };
    var frag = document.createDocumentFragment();
    if (map['trang-chu']) frag.appendChild(map['trang-chu']);
    ZONES.forEach(function (z) {
      var head = h('a', { href: '#' + z.id, class: 'x13-ng', style: '--z1:' + z.c1 + ';--z2:' + z.c2 }, [h('i', { text: z.n }), h('span', { text: z.name }), h('em', { text: z.verb })]); head.dataset.v = z.id; frag.appendChild(head);
      z.items.forEach(function (it) { var a = mk(it[0], it[1], it[2], it[4]); a.classList.add('x13-sub'); frag.appendChild(a); });
    });
    frag.appendChild(h('hr', { class: 'nav-sep' }));
    ['gioi-thieu'].forEach(function (id) { if (map[id]) frag.appendChild(map[id]); });
    frag.appendChild(mk('mo-hinh', '🏡', 'Ngôi nhà Mầm & móc khóa', 'p-sand'));
    if (map['tham-gia']) frag.appendChild(map['tham-gia']);
    Object.keys(map).forEach(function (id) { if (!map[id].parentNode || map[id].parentNode === nav) { if (!frag.contains(map[id])) frag.appendChild(map[id]); } });
    nav.innerHTML = ''; nav.appendChild(frag);
  }

  /* ---------- Thêm TikTok, NotebookLM vào mục Tham gia ---------- */
  function joinLinks() {
    var sec = $('tham-gia'); if (!sec || sec.querySelector('.x13-join')) return;
    var box = h('div', { class: 'x13-join' }, [h('a', { href: L.tiktok, target: '_blank', rel: 'noopener' }, ['♪ ', h('b', { text: 'TikTok CLB' }), ' @tuhocthongminhcungai']), h('a', { href: L.notebook, target: '_blank', rel: 'noopener' }, ['📒 ', h('b', { text: 'Trợ lý NotebookLM' })]), h('a', { href: '#mo-hinh' }, ['🎵 ', h('b', { text: 'Bài hát “Năm điều nhớ nha”' })])]);
    var c = sec.querySelector('.container') || sec; c.appendChild(box);
  }

  /* ---------- Giấy chứng nhận theo mẫu “Người cầm lái AI” + khung ảnh ---------- */
  var cPhoto = null, cLogo = null;
  function wrapText(c, t, maxW) { var words = t.split(' '), lines = [], cur = ''; words.forEach(function (w) { var test = cur ? cur + ' ' + w : w; if (c.measureText(test).width > maxW && cur) { lines.push(cur); cur = w; } else cur = test; }); if (cur) lines.push(cur); return lines; }
  function drawCert(cv, name, kind) {
    var c = cv.getContext('2d'), W = cv.width, H = cv.height; var SERIF = '"Noto Serif","Times New Roman",Georgia,serif', SANS = '"Be Vietnam Pro","Nunito",Arial,sans-serif';
    var khen = kind === 'khen';
    c.clearRect(0, 0, W, H);
    var g = c.createLinearGradient(0, 0, W, H); g.addColorStop(0, '#fffaf0'); g.addColorStop(1, '#fbf1dc'); c.fillStyle = g; c.fillRect(0, 0, W, H);
    for (var i = 0; i < 140; i++) { c.fillStyle = 'rgba(190,160,100,' + (Math.random() * .05) + ')'; c.beginPath(); c.arc(Math.random() * W, Math.random() * H, Math.random() * 3, 0, 7); c.fill(); }
    c.strokeStyle = '#c9a443'; c.lineWidth = 10; c.strokeRect(26, 26, W - 52, H - 52);
    c.strokeStyle = '#e3c878'; c.lineWidth = 3; c.strokeRect(46, 46, W - 92, H - 92);
    c.setLineDash([2, 7]); c.strokeStyle = '#d8b65f'; c.lineWidth = 2; c.strokeRect(58, 58, W - 116, H - 116); c.setLineDash([]);
    [[46, 46, 1, 1], [W - 46, 46, -1, 1], [46, H - 46, 1, -1], [W - 46, H - 46, -1, -1]].forEach(function (p) {
      c.save(); c.translate(p[0], p[1]); c.scale(p[2], p[3]); c.fillStyle = '#c9a443'; c.beginPath(); c.moveTo(0, 0); c.lineTo(70, 0); c.quadraticCurveTo(30, 8, 22, 22); c.quadraticCurveTo(8, 30, 0, 70); c.closePath(); c.fill();
      c.fillStyle = '#7bb661'; c.beginPath(); c.ellipse(36, 36, 13, 7, Math.PI / 4, 0, 7); c.fill(); c.restore();
    });
    /* khung ảnh */
    var px = 250, py = 430, pr = 132;
    c.save(); c.shadowColor = 'rgba(120,90,30,.25)'; c.shadowBlur = 18; c.fillStyle = '#fff'; c.beginPath(); c.arc(px, py, pr + 16, 0, 7); c.fill(); c.restore();
    var rg = c.createLinearGradient(px - pr, py - pr, px + pr, py + pr); rg.addColorStop(0, '#e9c766'); rg.addColorStop(.5, '#b8902f'); rg.addColorStop(1, '#f1d88a');
    c.lineWidth = 10; c.strokeStyle = rg; c.beginPath(); c.arc(px, py, pr + 8, 0, 7); c.stroke();
    c.save(); c.beginPath(); c.arc(px, py, pr, 0, 7); c.clip();
    if (cPhoto) { var s = Math.max(pr * 2 / cPhoto.width, pr * 2 / cPhoto.height); var w = cPhoto.width * s, hh = cPhoto.height * s; c.drawImage(cPhoto, px - w / 2, py - hh / 2, w, hh); }
    else { var bg = c.createLinearGradient(0, py - pr, 0, py + pr); bg.addColorStop(0, '#eaf7e4'); bg.addColorStop(1, '#cdebc0'); c.fillStyle = bg; c.fillRect(px - pr, py - pr, pr * 2, pr * 2); c.font = '110px serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('🌱', px, py - 14); c.font = '600 22px ' + SANS; c.fillStyle = '#5c7f4e'; c.fillText('Ghép ảnh của bạn', px, py + 78); }
    c.restore();
    /* ruy băng dưới ảnh */
    c.fillStyle = '#d9534f'; c.beginPath(); c.moveTo(px - 110, py + pr + 6); c.lineTo(px + 110, py + pr + 6); c.lineTo(px + 96, py + pr + 30); c.lineTo(px + 110, py + pr + 54); c.lineTo(px - 110, py + pr + 54); c.lineTo(px - 96, py + pr + 30); c.closePath(); c.fill();
    c.fillStyle = '#fff'; c.font = '800 22px ' + SANS; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(khen ? '⭐ 7 NGÀY ⭐' : '⭐ 15 NGÀY ⭐', px, py + pr + 31);
    /* chữ */
    var tx = 745; c.textAlign = 'center'; c.textBaseline = 'alphabetic';
    c.fillStyle = '#5a6b3a'; c.font = '700 30px ' + SERIF; c.fillText('CLB AI', tx, 135);
    c.fillStyle = '#c0392b'; c.font = '800 68px ' + SERIF; c.fillText(khen ? 'GIẤY KHEN' : 'GIẤY CHỨNG NHẬN', tx, 215);
    c.fillStyle = '#6a5a3a'; c.font = 'italic 30px ' + SERIF; c.fillText('Chúc mừng bạn', tx, 268);
    c.font = '700 26px ' + SERIF; c.fillStyle = '#6a5a3a'; c.textAlign = 'left'; c.fillText('Tên:', 470, 336);
    c.strokeStyle = '#b89a5a'; c.lineWidth = 2; c.setLineDash([3, 5]); c.beginPath(); c.moveTo(535, 340); c.lineTo(1080, 340); c.stroke(); c.setLineDash([]);
    c.textAlign = 'center'; c.fillStyle = '#4a35b8'; var fs = 44; c.font = 'italic 800 ' + fs + 'px ' + SERIF; while (c.measureText(name).width > 520 && fs > 26) { fs -= 2; c.font = 'italic 800 ' + fs + 'px ' + SERIF; } c.fillText(name, 808, 330);
    c.fillStyle = '#4e4a3a'; c.font = '26px ' + SERIF;
    c.fillText(khen ? 'đã kiên trì 7 ngày tự học thông minh cùng AI' : 'đã hoàn thành thử thách tự học và trở thành', tx, 400);
    if (khen) c.fillText('xứng đáng được khen tặng danh hiệu', tx, 438);
    /* băng xanh */
    var by = khen ? 470 : 438, bw = 560, bh = 76;
    c.fillStyle = '#3f7d3a'; c.beginPath(); c.moveTo(tx - bw / 2 - 30, by + 10); c.lineTo(tx - bw / 2, by + 10); c.lineTo(tx - bw / 2, by + bh + 10); c.lineTo(tx - bw / 2 - 30, by + bh + 10); c.lineTo(tx - bw / 2 - 16, by + bh / 2 + 10); c.closePath(); c.fill();
    c.beginPath(); c.moveTo(tx + bw / 2 + 30, by + 10); c.lineTo(tx + bw / 2, by + 10); c.lineTo(tx + bw / 2, by + bh + 10); c.lineTo(tx + bw / 2 + 30, by + bh + 10); c.lineTo(tx + bw / 2 + 16, by + bh / 2 + 10); c.closePath(); c.fill();
    var gg = c.createLinearGradient(0, by, 0, by + bh); gg.addColorStop(0, '#7cbf5c'); gg.addColorStop(1, '#4f9a45'); c.fillStyle = gg; c.fillRect(tx - bw / 2, by, bw, bh);
    c.strokeStyle = '#f5e7b0'; c.lineWidth = 2; c.strokeRect(tx - bw / 2 + 6, by + 6, bw - 12, bh - 12);
    c.fillStyle = '#fffdf2'; c.font = '800 36px ' + SERIF; c.textBaseline = 'middle'; c.fillText(khen ? '🌟 NGƯỜI TỰ HỌC CHĂM CHỈ 🌟' : '🌲 NGƯỜI CẦM LÁI AI 🌲', tx, by + bh / 2 + 2); c.textBaseline = 'alphabetic';
    c.fillStyle = '#7a5a2a'; c.font = 'italic 26px ' + SERIF; c.fillText('Tự nghĩ trước – Hỏi AI sau', tx, by + bh + 50);
    /* chân */
    var d = todayKey().split('-'); c.textAlign = 'left'; c.fillStyle = '#5a5040'; c.font = 'italic 22px ' + SERIF; c.fillText('Trường T, ngày ' + d[2] + ' tháng ' + d[1] + ' năm ' + d[0], 470, H - 150);
    c.textAlign = 'center'; c.font = '700 22px ' + SERIF; c.fillStyle = '#5a5040'; c.fillText('TM. BAN CHỦ NHIỆM CLB', 960, H - 190);
    c.save(); c.translate(960, H - 118); c.rotate(-.18); c.strokeStyle = 'rgba(200,40,40,.75)'; c.lineWidth = 4; c.beginPath(); c.arc(0, 0, 54, 0, 7); c.stroke(); c.lineWidth = 2; c.beginPath(); c.arc(0, 0, 44, 0, 7); c.stroke();
    c.fillStyle = 'rgba(200,40,40,.8)'; c.font = '800 17px ' + SANS; c.textBaseline = 'middle'; c.fillText('CLB AI', 0, -12); c.font = '700 13px ' + SANS; c.fillText('★ TRƯỜNG T ★', 0, 10); c.font = '700 12px ' + SANS; c.fillText(khen ? 'GIẤY KHEN' : '15 NGÀY', 0, 28); c.restore();
    if (cLogo) { c.save(); c.beginPath(); c.arc(130, H - 130, 46, 0, 7); c.clip(); c.drawImage(cLogo, 84, H - 176, 92, 92); c.restore(); c.strokeStyle = '#c9a443'; c.lineWidth = 3; c.beginPath(); c.arc(130, H - 130, 46, 0, 7); c.stroke(); }
  }
  function hookCert() {
    var card = $('giftCard'); if (!card) return;
    var cv = card.querySelector('canvas.cert-canvas'); if (!cv || cv.dataset.x13) return; cv.dataset.x13 = '1';
    var t = (card.querySelector('h3') || {}).textContent || ''; var kind = /giấy khen/i.test(t) ? 'khen' : 'cn';
    var inp = card.querySelector('.fld input'); var fi = card.querySelector('.cert-photo-btn input');
    var redraw = function () { drawCert(cv, (inp && inp.value.trim()) || 'Người cầm lái AI', kind); };
    var later = function () { [0, 80, 300, 900].forEach(function (ms) { setTimeout(redraw, ms); }); };
    if (inp) inp.addEventListener('input', later);
    if (fi) fi.addEventListener('change', function () { var f = fi.files && fi.files[0]; if (!f) return; var im = new Image(); im.onload = function () { cPhoto = im; later(); }; im.src = URL.createObjectURL(f); });
    var lab = card.querySelector('.cert-photo-btn'); if (lab && !lab.dataset.x13) { lab.dataset.x13 = '1'; lab.classList.add('x13-photo-btn'); }
    if (!cLogo) { var src = (window.CLB_BASE && window.CLB_BASE.profile && window.CLB_BASE.profile.logo) || 'favicon.jpg'; var lg = new Image(); lg.onload = function () { cLogo = lg; later(); }; lg.src = src; }
    later();
  }

  /* ---------- Sân chơi: giữ 4 trò cần thiết ---------- */
  function trimGames() {
    ['match', 'shield', 'tower'].forEach(function (g) { document.querySelectorAll('.gtab[data-g="' + g + '"], [data-p="' + g + '"]').forEach(function (n) { n.remove(); }); });
    var act = document.querySelector('.gtab.active'); if (!act) { var f = document.querySelector('.gtab'); if (f) f.click(); }
    document.querySelectorAll('.mod-tag').forEach(function (t) { if (/GAME$/.test(t.textContent)) t.textContent = document.querySelectorAll('.gtab').length + ' GAME'; });
  }

  /* ---------- CSS ---------- */
  var CSS = ".x13 .x13-h3{font-family:var(--fd);font-size:1.25rem;color:var(--ink);margin:26px 0 12px}.x13-muted{color:var(--ink-2,#5d6386);font-size:.92rem;line-height:1.55}.x13-row{display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin-top:12px}.x13-card{background:#fff;border:1.5px solid var(--line,#ebe5f8);border-radius:24px;padding:20px 22px;box-shadow:var(--soft)}.x13-card .x13-h3:first-child{margin-top:0}.x13-two{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:18px;margin-top:22px}.x13-list{margin:10px 0 0;padding-left:20px;line-height:1.6;color:var(--ink)}.x13-list li{margin:4px 0}.x13-tip{margin-top:22px;padding:14px 18px;border-radius:18px;background:#fff8e1;border:2px dashed #f3cf6b;color:var(--ink);line-height:1.6;display:flex;flex-wrap:wrap;gap:8px;align-items:center}.x13-tip q{font-style:italic;color:#6b4ff0}.x13-mini{border:0;background:#f1ecff;color:#5a3fd0;border-radius:999px;padding:5px 12px;font-weight:800;font-size:.8rem;cursor:pointer}.x13-mini:hover{background:#e2d8ff}.x13-pill{display:inline-block;background:#fff;border-radius:999px;padding:5px 12px;font-weight:800;font-size:.8rem;color:#3f6fd0}.btn-ghost{background:#fff;color:#5a3fd0;border:2px solid #d9cdfa}/* toast */.x13-toast{position:fixed;left:50%;bottom:28px;transform:translate(-50%,30px);opacity:0;background:#2a2560;color:#fff;padding:12px 20px;border-radius:999px;font-weight:700;z-index:99999;transition:.3s;max-width:90vw;text-align:center;box-shadow:0 10px 30px rgba(0,0,0,.25)}.x13-toast.on{opacity:1;transform:translate(-50%,0)}/* menu trái */#mainNav a.x13-ng{margin-top:10px;padding:7px 10px;border-radius:14px;background:linear-gradient(90deg,color-mix(in srgb,var(--z1) 16%,#fff),color-mix(in srgb,var(--z2) 14%,#fff));display:flex;align-items:center;gap:8px;font-weight:900;color:var(--ink)}#mainNav a.x13-ng i{width:22px;height:22px;flex:none;border-radius:50%;background:var(--z1);color:#fff;font-style:normal;font-size:.78rem;display:grid;place-items:center}#mainNav a.x13-ng em{margin-left:auto;font-style:normal;font-size:.68rem;font-weight:900;color:#fff;background:var(--z1);padding:2px 8px;border-radius:999px}#mainNav a.x13-sub{padding-left:22px;font-size:.93em}/* khối trang chủ */.x13-home{padding-top:18px!important;padding-bottom:10px!important}.x13-home-grid{display:grid;grid-template-columns:minmax(220px,340px) 1fr;gap:26px;align-items:center}.x13-home-photo{position:relative;display:block;border-radius:30px;overflow:hidden;background:#fff;box-shadow:var(--soft);aspect-ratio:1/1}.x13-home-photo img{width:100%;height:100%;object-fit:cover;transition:transform .6s}.x13-home-photo:hover img{transform:scale(1.05) rotate(-1deg)}.x13-home-photo span{position:absolute;left:12px;right:12px;bottom:12px;background:rgba(255,255,255,.92);border-radius:999px;padding:7px 12px;font-weight:800;font-size:.85rem;color:#3d2f9c;text-align:center}.x13-home-h{font-family:var(--fd);font-size:clamp(1.6rem,3vw,2.3rem);margin:8px 0 4px;color:var(--ink)}.x13-home-zones{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin-top:14px}.x13-home-zones a{position:relative;display:flex;flex-direction:column;align-items:flex-start;gap:4px;padding:16px 14px 14px;border-radius:22px;background:var(--zt);border:2px solid color-mix(in srgb,var(--z1) 30%,#fff);color:var(--ink);text-decoration:none;transition:transform .2s,box-shadow .2s;overflow:hidden}.x13-home-zones a:hover{transform:translateY(-4px);box-shadow:0 12px 24px color-mix(in srgb,var(--z1) 25%,transparent)}.x13-home-zones a::after{content:\"\";position:absolute;right:-24px;bottom:-24px;width:80px;height:80px;border-radius:50%;background:linear-gradient(135deg,var(--z1),var(--z2));opacity:.25}.x13-home-zones i{font-style:normal;width:26px;height:26px;border-radius:50%;background:var(--z1);color:#fff;display:grid;place-items:center;font-weight:900;font-size:.85rem}.x13-hz-ic{font-size:1.9rem;line-height:1}.x13-home-zones b{font-family:var(--fd);font-size:1.15rem}.x13-home-zones em{font-style:normal;font-weight:900;font-size:.72rem;letter-spacing:.06em;text-transform:uppercase;color:#fff;background:var(--z1);border-radius:999px;padding:2px 9px}.x13-home-strip{display:grid;grid-template-columns:1fr 1fr minmax(200px,.8fr);gap:14px;margin-top:22px}.x13-home-word{display:flex;flex-direction:column;gap:2px;padding:14px 18px;border-radius:22px;background:linear-gradient(135deg,#e3f3ff,#f2ecff);border:2px solid #cfe2ff;color:var(--ink);text-decoration:none}.x13-home-word b{font-family:var(--fd);font-size:1.7rem;color:#3f6fd0;line-height:1.1}.x13-home-word span{font-size:.88rem;color:var(--ink-2)}.x13-home-word em{font-style:normal;font-weight:800;font-size:.82rem;color:#5a3fd0;margin-top:4px}.x13-home-word small{font-weight:800;color:#5a6b9a}/* đếm ngược */.x13-cd{padding:14px 16px;border-radius:22px;background:linear-gradient(135deg,#fff2e4,#ffe3ec);border:2px solid #ffd2b8}.x13-cd.tn{background:linear-gradient(135deg,#ece6ff,#e0f3ff);border-color:#d6cbff}.x13-cd-top{display:flex;gap:10px;align-items:center}.x13-cd-ic{font-size:1.7rem}.x13-cd-top b{display:block;font-family:var(--fd);font-size:1.05rem;color:var(--ink)}.x13-cd-top small{color:var(--ink-2);font-size:.78rem}.x13-cd-nums{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-top:10px}.x13-cd-nums div{background:#fff;border-radius:14px;text-align:center;padding:6px 2px;box-shadow:0 3px 8px rgba(80,60,140,.08)}.x13-cd-nums b{display:block;font-family:var(--fd);font-size:1.45rem;color:#e0507a;line-height:1.1;font-variant-numeric:tabular-nums}.x13-cd.tn .x13-cd-nums b{color:#5a3fd0}.x13-cd-nums small{font-size:.7rem;color:var(--ink-2);font-weight:700}.x13-cd-msg{margin-top:8px;font-size:.82rem;font-weight:700;color:#8a4b2e}.x13-cd.tn .x13-cd-msg{color:#4a3aa8}.x13-cd.big .x13-cd-nums b{font-size:2.2rem}.x13-cd.big .x13-cd-top b{font-size:1.25rem}.x13-cds{display:grid;grid-template-columns:repeat(auto-fit,minmax(320px,1fr));gap:18px;margin-top:20px}/* trang khu */.x13-zone-hero{display:grid;grid-template-columns:1.2fr minmax(220px,.8fr);gap:24px;align-items:center;padding:26px;border-radius:32px;background:linear-gradient(135deg,color-mix(in srgb,var(--z1) 18%,#fff),color-mix(in srgb,var(--z2) 22%,#fff));border:2px solid color-mix(in srgb,var(--z1) 30%,#fff);position:relative;overflow:hidden}.x13-zone-no{position:absolute;right:38%;top:-30px;font-family:var(--fd);font-size:12rem;font-weight:900;color:color-mix(in srgb,var(--z1) 14%,transparent);line-height:1;pointer-events:none}.x13-zone-kick{display:inline-block;font-weight:900;font-size:.75rem;letter-spacing:.12em;color:var(--z1);background:#fff;padding:5px 12px;border-radius:999px}.x13-zone-txt h2{font-family:var(--fd);font-size:clamp(2rem,4vw,3rem);margin:12px 0 8px;color:var(--ink)}.x13-verb{display:inline-block;font-size:.5em;vertical-align:middle;color:#fff;background:var(--z1);padding:6px 14px;border-radius:999px}.x13-zone-txt p{color:var(--ink);line-height:1.6;max-width:520px}.x13-zone-nav{display:flex;flex-wrap:wrap;gap:8px;margin-top:14px}.x13-zone-nav a{padding:6px 12px;border-radius:999px;background:rgba(255,255,255,.75);font-weight:800;font-size:.82rem;color:var(--ink);text-decoration:none}.x13-zone-nav a.on{background:var(--z1);color:#fff}.x13-zone-photo{width:100%;max-height:330px;object-fit:cover;border-radius:24px;border:6px solid #fff;box-shadow:var(--soft);transform:rotate(2deg)}.x13-zone-items{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:16px;margin-top:22px}.x13-zi{display:flex;flex-direction:column;gap:4px;padding:20px;border-radius:24px;background:var(--zt);color:var(--ink);text-decoration:none;border:2px solid rgba(255,255,255,.8);box-shadow:var(--soft);transition:transform .2s}.x13-zi:hover{transform:translateY(-4px) rotate(-.5deg)}.x13-zi-ic{font-size:2rem}.x13-zi b{font-family:var(--fd);font-size:1.2rem}.x13-zi small{color:var(--ink-2)}.x13-zi em{font-style:normal;font-weight:800;color:#5a3fd0;margin-top:6px;font-size:.85rem}.x13-parent{display:flex;flex-wrap:wrap;gap:14px;align-items:center;justify-content:space-between;margin-top:18px;padding:16px 20px;border-radius:22px;background:#fff;border:2px dashed #d9cdfa}.x13-parent b{display:block;font-family:var(--fd);font-size:1.1rem}.x13-parent span{color:var(--ink-2);font-size:.92rem}/* quy tắc */.x13-rules{display:grid;grid-template-columns:repeat(5,1fr);gap:12px;margin-top:20px}.x13-rule{position:relative;padding:18px 14px 14px;border-radius:22px;background:#fff;border:2px solid #efe7ff;box-shadow:var(--soft);text-align:center}.x13-rule:nth-child(2){border-color:#ffe2a8}.x13-rule:nth-child(3){border-color:#cfe6ff}.x13-rule:nth-child(4){border-color:#ffd3df}.x13-rule:nth-child(5){border-color:#c9f0de}.x13-rule-no{position:absolute;left:12px;top:10px;width:26px;height:26px;border-radius:50%;background:#7b5cff;color:#fff;font-weight:900;display:grid;place-items:center;font-size:.85rem}.x13-rule-ic{display:block;font-size:2.2rem}.x13-rule b{display:block;font-family:var(--fd);font-size:1.05rem;margin:6px 0 4px;color:var(--ink)}.x13-rule p{font-size:.85rem;color:var(--ink-2);line-height:1.45;margin:0}.x13-when{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:10px}.x13-w{display:grid;grid-template-columns:1fr auto;gap:2px 10px;padding:12px 14px;border-radius:16px;background:#fff;border-left:6px solid #22b38a;box-shadow:0 3px 10px rgba(80,60,140,.06)}.x13-w b{font-size:.98rem}.x13-w span{grid-column:1;font-size:.85rem;color:var(--ink-2)}.x13-w em{grid-row:1/3;grid-column:2;align-self:center;font-style:normal;font-weight:900;font-size:.72rem;padding:4px 9px;border-radius:999px;background:#d8f6ea;color:#16805f;white-space:nowrap}.x13-w.mid{border-color:#f0a93e}.x13-w.mid em{background:#fff0d2;color:#a8650c}.x13-w.no{border-color:#ef5a6f}.x13-w.no em{background:#ffe0e5;color:#c22f47}.x13-roles{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:14px}.x13-role{padding:18px;border-radius:22px;background:#fff;box-shadow:var(--soft)}.x13-role-ic{font-size:2rem}.x13-role b{display:block;font-family:var(--fd);font-size:1.15rem;margin:4px 0}.x13-role ul{margin:0;padding-left:18px;color:var(--ink);line-height:1.55;font-size:.92rem}.x13-decl{white-space:pre-wrap;background:#f6f3ff;border-radius:14px;padding:12px 14px;font-family:inherit;font-size:.95rem;line-height:1.7;margin:0 0 10px}.x13-chks{display:flex;flex-direction:column;gap:6px;margin-bottom:10px}.x13-chk{display:flex;gap:8px;align-items:center;font-weight:700;font-size:.92rem;cursor:pointer}.x13-chk input{width:18px;height:18px;accent-color:#7b5cff}.x13-pledge input:not([type]){width:100%;padding:10px 14px;border-radius:14px;border:2px solid #e2d9fb;font:inherit;margin-bottom:10px}.x13-pledge-ok{margin-top:10px;padding:10px 14px;border-radius:14px;background:#e3f8ee;color:#16704f;font-weight:700}.x13-poster{margin-top:24px;padding:14px;border-radius:26px;background:#fff;box-shadow:var(--soft);text-align:center}.x13-poster img{width:100%;border-radius:18px;cursor:zoom-in}.x13-poster-act{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;margin-top:12px}/* bài hát */.x13-song{display:flex;align-items:center;gap:14px;margin-top:20px;padding:14px 18px;border-radius:24px;background:linear-gradient(120deg,#2d2470,#6b4ff0 60%,#f06292);color:#fff;box-shadow:0 12px 28px rgba(80,50,180,.28)}.x13-song.small{margin-top:12px;padding:10px 14px}.x13-play{flex:none;width:54px;height:54px;border-radius:50%;border:0;background:#fff;color:#6b4ff0;font-size:1.3rem;font-weight:900;cursor:pointer;box-shadow:0 0 0 6px rgba(255,255,255,.2)}.x13-song.on .x13-play{animation:x13pulse 1.4s infinite}@keyframes x13pulse{50%{box-shadow:0 0 0 12px rgba(255,255,255,.08)}}.x13-song-main{flex:1;min-width:0;display:flex;flex-direction:column;gap:3px}.x13-song-main b{font-family:var(--fd);font-size:1.1rem}.x13-song-main span{font-size:.8rem;opacity:.85}.x13-prog{height:7px;border-radius:9px;background:rgba(255,255,255,.25);cursor:pointer;margin-top:4px}.x13-prog i{display:block;height:100%;width:0;border-radius:9px;background:#ffd25c}.x13-tm{font-size:.75rem;opacity:.85}.x13-eq{display:flex;gap:3px;align-items:flex-end;height:30px}.x13-eq b{width:5px;height:30%;background:#ffd25c;border-radius:3px}.x13-song.on .x13-eq b{animation:x13eq .9s ease-in-out infinite}.x13-song.on .x13-eq b:nth-child(2){animation-delay:.15s}.x13-song.on .x13-eq b:nth-child(3){animation-delay:.3s}.x13-song.on .x13-eq b:nth-child(4){animation-delay:.45s}.x13-song.on .x13-eq b:nth-child(5){animation-delay:.6s}@keyframes x13eq{0%,100%{height:25%}50%{height:100%}}.x13-dl{flex:none;width:38px;height:38px;border-radius:50%;background:rgba(255,255,255,.18);color:#fff;display:grid;place-items:center;text-decoration:none;font-weight:900}/* ươm mầm */.x13-steps{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;margin-top:20px;counter-reset:s}.x13-step{position:relative;display:flex;flex-direction:column;gap:4px;padding:20px 16px 16px;border-radius:24px;background:#fff;border-top:7px solid var(--sc);box-shadow:var(--soft)}.x13-step:not(:last-child)::after{content:\"➜\";position:absolute;right:-14px;top:42%;font-size:1.2rem;color:var(--sc);z-index:2}.x13-step-no{position:absolute;right:14px;top:10px;font-family:var(--fd);font-size:2.4rem;font-weight:900;color:color-mix(in srgb,var(--sc) 22%,#fff);line-height:1}.x13-step-ic{font-size:2rem}.x13-step small{font-weight:900;font-size:.72rem;letter-spacing:.08em;text-transform:uppercase;color:var(--sc)}.x13-step b{font-family:var(--fd);font-size:1.15rem;color:var(--ink)}.x13-step p{font-size:.88rem;color:var(--ink-2);line-height:1.5;margin:0}.x13-step q{font-style:italic;font-weight:700;color:var(--sc);font-size:.92rem;margin:4px 0}.x13-step .x13-mini{align-self:flex-start;margin-top:auto}.x13-timer{text-align:center}.x13-timer .x13-row{justify-content:center}.x13-ring{--p:0%;width:170px;height:170px;margin:10px auto 0;border-radius:50%;background:conic-gradient(#22b38a var(--p),#e9f6ef 0);display:grid;place-items:center}.x13-tface{width:132px;height:132px;border-radius:50%;background:#fff;display:grid;place-items:center;font-family:var(--fd);font-size:2.3rem;color:#1f7a5c;font-variant-numeric:tabular-nums}/* Anh ngữ */.x13-word{position:relative;padding:24px;border-radius:28px;background:linear-gradient(135deg,#e3f3ff,#f4eeff 60%,#ffeef4);border:2px solid #d4e5ff;box-shadow:var(--soft)}.x13-word-day{font-weight:900;font-size:.78rem;letter-spacing:.06em;color:#3f6fd0;background:#fff;border-radius:999px;padding:5px 12px}.x13-word-main{display:flex;align-items:center;gap:12px;margin-top:12px}.x13-w-en{font-family:var(--fd);font-size:clamp(2.6rem,6vw,3.6rem);color:#2f5fc4;line-height:1}.x13-say{border:0;width:48px;height:48px;border-radius:50%;background:#fff;font-size:1.4rem;cursor:pointer;box-shadow:0 4px 12px rgba(50,90,200,.18)}.x13-say.small{width:38px;height:38px;font-size:1.05rem;flex:none}.x13-w-ipa{display:flex;gap:10px;align-items:center;margin-top:6px;font-size:1.1rem;color:#555c86}.x13-w-ipa em{font-style:normal;font-weight:800;font-size:.8rem;background:#fff;border-radius:999px;padding:2px 10px;color:#7b5cff}.x13-w-vi{margin-top:8px;font-family:var(--fd);font-size:1.4rem;color:var(--ink)}.x13-w-ex{display:flex;gap:10px;align-items:center;margin-top:14px;padding:12px 14px;border-radius:18px;background:rgba(255,255,255,.8)}.x13-w-ex b{display:block;color:var(--ink)}.x13-w-ex span{font-size:.88rem;color:var(--ink-2)}.x13-flips{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}.x13-flip{border:2px solid #e2d9fb;background:#fff;border-radius:16px;padding:14px 8px;cursor:pointer;min-height:72px;font:inherit}.x13-flip b{display:block;font-family:var(--fd);font-size:1.1rem;color:#5a3fd0}.x13-flip span{display:none;font-size:.85rem;color:var(--ink)}.x13-flip.on{background:#f3efff}.x13-flip.on span{display:block}.x13-quiz p{margin:0 0 8px;font-size:1rem}.x13-opt{border:2px solid #e2d9fb;background:#fff;border-radius:999px;padding:8px 14px;font:inherit;font-weight:700;cursor:pointer}.x13-opt.ok{background:#d8f6ea;border-color:#22b38a}.x13-opt.no{background:#ffe0e5;border-color:#ef5a6f}/* thư viện */.x13-nb{display:grid;grid-template-columns:1fr 200px;gap:22px;align-items:center;margin-top:20px;padding:24px;border-radius:30px;background:linear-gradient(135deg,#e4f1ff,#efe9ff);border:2px solid #cfe2ff}.x13-nb h3{font-family:var(--fd);font-size:1.6rem;margin:10px 0 6px;color:var(--ink)}.x13-nb p{line-height:1.6;color:var(--ink);margin:0}.x13-nb-cover img{width:100%;border-radius:14px;box-shadow:0 12px 28px rgba(40,60,140,.25);transform:rotate(3deg);transition:transform .3s}.x13-nb-cover:hover img{transform:rotate(0) scale(1.03)}.x13-flow{display:grid;grid-template-columns:repeat(5,1fr);gap:10px;margin-top:16px}.x13-flow div{padding:12px;border-radius:18px;background:#fff;text-align:center;box-shadow:0 3px 10px rgba(60,80,160,.07)}.x13-flow b{display:block;color:#3f6fd0;font-family:var(--fd)}.x13-flow span{font-size:.82rem;color:var(--ink-2)}.x13-prs{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:10px}.x13-pr{display:flex;flex-direction:column;gap:6px;padding:14px;border-radius:18px;background:#fff;border:1.5px solid #e6ecfb}.x13-pr small{font-weight:900;color:#3f6fd0;font-size:.75rem;text-transform:uppercase;letter-spacing:.05em}.x13-pr span{font-size:.92rem;line-height:1.5}.x13-pr .x13-mini{align-self:flex-start}.x13-dls{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:12px}.x13-dlc{display:flex;flex-direction:column;gap:3px;padding:16px;border-radius:20px;background:#fff;box-shadow:var(--soft);color:var(--ink);text-decoration:none;transition:transform .2s}.x13-dlc:hover{transform:translateY(-3px)}.x13-dlc span{font-size:1.8rem}.x13-dlc b{font-family:var(--fd)}.x13-dlc small{color:var(--ink-2)}.x13-dlc em{font-style:normal;font-weight:800;color:#5a3fd0;font-size:.85rem;margin-top:4px}.x13-socials{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:12px;margin-top:18px}.x13-tt{display:flex;flex-direction:column;padding:16px 18px;border-radius:20px;background:linear-gradient(120deg,#111,#2b2b2b);color:#fff;text-decoration:none;border-left:6px solid #25f4ee;box-shadow:inset -6px 0 0 #fe2c55}.x13-tt b{font-size:1.1rem}.x13-tt span{font-size:.85rem;opacity:.8}.x13-tt.alt{background:linear-gradient(120deg,#fff4d6,#ffe3ec);color:var(--ink);border-left-color:#f0a93e;box-shadow:none}/* mô hình */.x13-house{display:grid;grid-template-columns:minmax(260px,460px) 1fr;gap:26px;align-items:center;margin-top:20px}.x13-house img{width:100%;border-radius:50%;background:#fff;box-shadow:0 20px 50px rgba(110,80,30,.22);cursor:zoom-in;animation:x13spin 60s linear infinite}.x13-house img:hover{animation-play-state:paused}@keyframes x13spin{to{transform:rotate(360deg)}}@media (prefers-reduced-motion:reduce){.x13-house img{animation:none}}.x13-house-txt b{font-family:var(--fd);font-size:1.4rem;color:var(--ink);display:block}.x13-house-txt p{line-height:1.65;color:var(--ink)}.x13-mini-zones{display:flex;flex-wrap:wrap;gap:8px}.x13-mini-zones a{display:flex;align-items:center;gap:6px;padding:6px 12px 6px 6px;border-radius:999px;background:#fff;box-shadow:0 3px 8px rgba(0,0,0,.06);font-weight:800;color:var(--ink);text-decoration:none;font-size:.88rem}.x13-mini-zones i{font-style:normal;width:22px;height:22px;border-radius:50%;background:var(--z1);color:#fff;display:grid;place-items:center;font-size:.75rem}.x13-rooms{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;margin-top:24px}.x13-room{display:flex;flex-direction:column;border-radius:24px;overflow:hidden;background:#fff;box-shadow:var(--soft);color:var(--ink);text-decoration:none;transition:transform .2s}.x13-room:hover{transform:translateY(-5px)}.x13-room img{width:100%;aspect-ratio:4/4.4;object-fit:cover}.x13-room div{padding:12px 14px;border-top:5px solid var(--z1)}.x13-room span{font-weight:900;font-size:.72rem;letter-spacing:.08em;color:var(--z1)}.x13-room b{display:block;font-family:var(--fd);font-size:1.15rem}.x13-room small{color:var(--ink-2);font-size:.82rem;line-height:1.4}.x13-keys{display:grid;grid-template-columns:1.3fr 1fr;gap:16px}.x13-keys img{width:100%;border-radius:16px;margin-bottom:10px}.x13-keys b{font-family:var(--fd);font-size:1.15rem}.x13-join{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;margin-top:20px}.x13-join a{padding:10px 16px;border-radius:999px;background:#fff;box-shadow:var(--soft);color:var(--ink);text-decoration:none}/* giấy chứng nhận: nút ghép ảnh nổi bật */.x13-photo-btn{display:inline-flex!important;align-items:center;gap:6px;background:linear-gradient(90deg,#ffe0ea,#efe6ff)!important;border:2px dashed #c9a443!important;border-radius:999px;padding:8px 16px;font-weight:800;cursor:pointer}/* điện thoại */@media (max-width:980px){.x13-rules{grid-template-columns:repeat(2,1fr)}.x13-steps{grid-template-columns:repeat(2,1fr)}.x13-step::after{display:none}.x13-rooms{grid-template-columns:repeat(2,1fr)}.x13-flow{grid-template-columns:repeat(2,1fr)}.x13-home-strip{grid-template-columns:1fr 1fr}.x13-home-word{grid-column:1/-1}}@media (max-width:720px){.x13-home-grid,.x13-zone-hero,.x13-house,.x13-nb,.x13-keys{grid-template-columns:1fr}.x13-home-photo{max-width:320px;margin:0 auto}.x13-home-zones{grid-template-columns:repeat(2,1fr)}.x13-home-strip{grid-template-columns:1fr}.x13-zone-no{display:none}.x13-nb-cover{max-width:180px}.x13-rules{grid-template-columns:1fr 1fr}.x13-cd-nums b{font-size:1.25rem}.x13-flips{grid-template-columns:repeat(2,1fr)}.x13-song{flex-wrap:wrap}.x13-eq{display:none}}@media (max-width:430px){.x13-rules,.x13-steps,.x13-rooms{grid-template-columns:1fr}}/* Mầm to hơn, dễ dùng trên điện thoại */.chat-toggle{font-size:17px!important;padding:14px 22px!important;gap:10px!important}.chat-toggle span{font-size:26px;line-height:1}.chat-panel{width:min(460px,calc(100vw - 24px))!important;height:min(640px,calc(100vh - 120px))!important;border-radius:24px!important}.chat-head{padding:16px 18px!important}.chat-head b{font-size:18px}.chat-head>span{font-size:30px}.chat-head button{font-size:28px;width:44px;height:44px;border-radius:50%;border:0;background:rgba(255,255,255,.7);cursor:pointer;margin-left:auto}.chat-line{font-size:17px!important;line-height:1.6!important}.chat-quick button{font-size:15px!important;padding:8px 13px!important;border-radius:999px!important}.chat-send input{font-size:17px!important;min-height:50px;padding:10px 14px!important;border-radius:16px!important}.chat-send button{min-width:54px;min-height:50px;font-size:20px!important;border-radius:16px!important}.chat-widget:has(.chat-panel:not([hidden])){z-index:3000!important}@media (max-width:720px){.chat-widget{right:12px!important;bottom:14px!important}.chat-toggle{font-size:18px!important;padding:15px 22px!important}.chat-panel{position:fixed!important;inset:0!important;width:100vw!important;height:100dvh!important;max-height:none!important;border-radius:0!important;border:0!important}.chat-head{padding-top:max(16px,env(safe-area-inset-top))!important}.chat-send{padding-bottom:max(12px,env(safe-area-inset-bottom))!important}.chat-quick{flex-wrap:nowrap!important;overflow-x:auto!important;-webkit-overflow-scrolling:touch}.chat-quick button{flex:none!important}.chat-line{max-width:92%!important}.chat-widget:has(.chat-panel:not([hidden])) .chat-toggle{display:none!important}}/* Lời khen – nhắc khi trả lời */.mam-cheer{position:fixed;left:50%;top:18%;transform:translate(-50%,-14px) scale(.85);opacity:0;z-index:4000;display:flex;align-items:center;gap:12px;padding:14px 26px;border-radius:999px;background:#fff;box-shadow:0 18px 40px rgba(40,30,110,.25);font-family:var(--fd);font-size:22px;font-weight:900;pointer-events:none;transition:opacity .25s,transform .25s;width:max-content;max-width:90vw;text-align:left}.mam-cheer span{font-size:36px;line-height:1}.mam-cheer.ok{border:3px solid #22c39a;color:#0f7a59}.mam-cheer.bad{border:3px solid #ff8a5b;color:#c2410c}.mam-cheer.show{opacity:1;transform:translate(-50%,0) scale(1)}.mam-cheer.bad.show{animation:x13shake .4s}@keyframes x13shake{25%{transform:translate(calc(-50% - 8px),0)}75%{transform:translate(calc(-50% + 8px),0)}}@media (max-width:480px){.mam-cheer{font-size:18px;padding:12px 18px;border-radius:22px}.mam-cheer span{font-size:28px}}/* kế hoạch: nút to hơn trên điện thoại */@media (max-width:720px){.plan-item{min-height:64px}.pi-txt b{font-size:15px}}.plan-item .pi-txt b,.plan-item .pi-txt small{display:block!important;-webkit-line-clamp:unset!important;line-clamp:unset!important;overflow:visible!important;white-space:normal!important;text-overflow:clip!important;max-height:none!important}";

  /* ---------- khởi động ---------- */
  function init() {
    if (document.querySelector('[data-x13]')) return;
    var main = $('main'); if (!main) return;
    var st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
    var hero = $('trang-chu'); var hb = homeBlock(); if (hero && hero.parentNode) hero.parentNode.insertBefore(hb, hero.nextSibling); else main.prepend(hb);
    var anchor = $('tham-gia') || null;
    [zoneSection(ZONES[0]), zoneSection(ZONES[1]), zoneSection(ZONES[2]), zoneSection(ZONES[3]), quyTac(), uomMam(), anhNgu(), demNguoc(), thuVien(), moHinh()].forEach(function (s) { main.insertBefore(s, anchor); });
    regroupNav(); joinLinks(); trimGames();
    var homeOff = hero && hero.classList.contains('view-off');
    document.querySelectorAll('section[data-x13]').forEach(function (s) { if (s.id !== 'nha-mam' || homeOff) s.classList.add('view-off'); });
    var fixCrumb = function () { setTimeout(function () { var id = (location.hash || '').slice(1); var z = ZONES.filter(function (o) { return o.id === id; })[0]; var cr = $('crumbHere'); if (z && cr) cr.textContent = 'Khu ' + z.n + ' · ' + z.name + ' (' + z.verb + ')'; }, 0); };
    window.addEventListener('hashchange', fixCrumb); document.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('a[href^="#"]')) setTimeout(fixCrumb, 0); }); fixCrumb();
    cdTick(); setInterval(cdTick, 1000);
    var id = (location.hash || '').slice(1);
    if (id && document.getElementById(id) && document.getElementById(id).closest('[data-x13]')) { try { window.dispatchEvent(new HashChangeEvent('hashchange')); } catch (_) { window.dispatchEvent(new Event('hashchange')); } }
    var gm = $('giftModal'); if (gm) new MutationObserver(hookCert).observe(gm, { childList: true, subtree: true, attributes: true, attributeFilter: ['hidden'] });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(init, 0); }); else setTimeout(init, 0);
})();
