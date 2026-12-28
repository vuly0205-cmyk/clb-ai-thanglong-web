/* CLB AI Trường T · v21 – Mầm Anh ngữ: “Học thêm từ” (từ vựng về AI, tự học, CLB, web) và “Thì của ngày” (mỗi ngày 1 thì, bấm mới mở, nhớ rồi thì đánh dấu; ví dụ đều về AI – CLB – web) */
(function () {
  'use strict';
  var P = 'clbmam_';
  function get(k, d) { try { var v = localStorage.getItem(P + k); return v === null ? d : JSON.parse(v); } catch (_) { return d; } }
  function put(k, v) { try { localStorage.setItem(P + k, JSON.stringify(v)); } catch (_) {} }
  function h(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html !== undefined) e.innerHTML = html; return e; }
  function esc(t) { return String(t == null ? '' : t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function today() { return new Date(Date.now() + 7 * 3600e3).toISOString().slice(0, 10); }
  function dayNo() { return Math.floor(Date.parse(today() + 'T00:00:00Z') / 864e5); }
  function ML() { return window.MamLi || null; }
  var enV = null;
  function findEn() { try { var vs = speechSynthesis.getVoices(); enV = vs.filter(function (v) { return /^en[-_]US/i.test(v.lang) && /natural|google|online/i.test(v.name); })[0] || vs.filter(function (v) { return /^en[-_]US/i.test(v.lang); })[0] || vs.filter(function (v) { return /^en/i.test(v.lang); })[0] || null; } catch (_) {} }
  if (window.speechSynthesis) { findEn(); try { speechSynthesis.addEventListener('voiceschanged', findEn); } catch (_) {} }
  function say(t) { try { speechSynthesis.cancel(); var u = new SpeechSynthesisUtterance(t); if (enV) u.voice = enV; u.lang = enV ? enV.lang : 'en-US'; u.rate = 0.92; speechSynthesis.speak(u); } catch (_) {} }
  function spk(t) { var b = h('button', 'v21-spk', '🔊'); b.type = 'button'; b.title = 'Nghe'; b.addEventListener('click', function (e) { e.stopPropagation(); say(t); }); return b; }

  /* ================= TỪ VỰNG: AI – TỰ HỌC – CLB – WEB ================= */
  var W = function (w, ipa, pos, vi, ex, exv) { return { w: w, ipa: ipa, pos: pos, vi: vi, ex: ex, exv: exv }; };
  var VOCAB = [
    W('prompt', '/prɒmpt/', 'n', 'câu lệnh (gửi cho AI)', 'A good prompt asks for a hint, not the answer.', 'Câu lệnh tốt xin gợi ý chứ không xin đáp án.'),
    W('hint', '/hɪnt/', 'n', 'gợi ý', 'Mầm gives you a hint when you get stuck.', 'Mầm cho bạn gợi ý khi bạn bị bí.'),
    W('chatbot', '/ˈtʃætbɒt/', 'n', 'trợ lý trò chuyện, chatbot', 'Our club website has a chatbot called Mầm.', 'Web CLB có một chatbot tên là Mầm.'),
    W('data', '/ˈdeɪtə/', 'n', 'dữ liệu', 'AI learns from a lot of data.', 'AI học từ rất nhiều dữ liệu.'),
    W('source', '/sɔːs/', 'n', 'nguồn (thông tin)', 'Always check the source before you believe it.', 'Luôn kiểm tra nguồn trước khi tin.'),
    W('citation', '/saɪˈteɪʃn/', 'n', 'trích dẫn', 'NotebookLM shows a citation for each answer.', 'NotebookLM ghi trích dẫn cho mỗi câu trả lời.'),
    W('verify', '/ˈverɪfaɪ/', 'v', 'kiểm chứng', 'We verify what AI says with our textbook.', 'Chúng mình kiểm chứng điều AI nói bằng sách giáo khoa.'),
    W('accurate', '/ˈækjərət/', 'adj', 'chính xác', 'AI answers are not always accurate.', 'Câu trả lời của AI không phải lúc nào cũng chính xác.'),
    W('mistake', '/mɪˈsteɪk/', 'n', 'lỗi sai', 'Find the mistake in the AI answer.', 'Hãy tìm lỗi sai trong câu trả lời của AI.'),
    W('fake', '/feɪk/', 'adj', 'giả', 'This photo is fake. It was made by AI.', 'Bức ảnh này là giả. Nó do AI tạo ra.'),
    W('deepfake', '/ˈdiːpfeɪk/', 'n', 'video, ảnh giả bằng AI', 'A deepfake can copy someone’s face and voice.', 'Deepfake có thể giả mặt và giọng của một người.'),
    W('privacy', '/ˈprɪvəsi/', 'n', 'sự riêng tư', 'Protect your privacy: never share your password.', 'Bảo vệ sự riêng tư: đừng bao giờ chia sẻ mật khẩu.'),
    W('password', '/ˈpɑːswɜːd/', 'n', 'mật khẩu', 'Do not type your password into a chatbot.', 'Đừng gõ mật khẩu vào chatbot.'),
    W('honest', '/ˈɒnɪst/', 'adj', 'trung thực', 'Be honest: say which part AI helped with.', 'Hãy trung thực: nói rõ phần nào AI đã giúp.'),
    W('declare', '/dɪˈkleə/', 'v', 'khai báo', 'Declare it when you use AI for homework.', 'Hãy khai báo khi bạn dùng AI làm bài tập.'),
    W('summarize', '/ˈsʌməraɪz/', 'v', 'tóm tắt', 'Ask AI to summarize the lesson in five points.', 'Nhờ AI tóm tắt bài học thành năm ý.'),
    W('explain', '/ɪkˈspleɪn/', 'v', 'giải thích', 'Please explain this word with an example.', 'Làm ơn giải thích từ này kèm một ví dụ.'),
    W('outline', '/ˈaʊtlaɪn/', 'n', 'dàn ý', 'I write my own outline first, then ask AI for feedback.', 'Mình tự viết dàn ý trước, rồi nhờ AI nhận xét.'),
    W('feedback', '/ˈfiːdbæk/', 'n', 'lời nhận xét', 'AI feedback helps me fix my essay.', 'Nhận xét của AI giúp mình sửa bài văn.'),
    W('draft', '/drɑːft/', 'n', 'bản nháp', 'This is my first draft. What can I improve?', 'Đây là bản nháp đầu tiên của mình. Mình có thể sửa gì?'),
    W('brainstorm', '/ˈbreɪnstɔːm/', 'v', 'động não, nghĩ ý tưởng', 'Our team brainstormed ideas for the club logo.', 'Nhóm mình đã động não tìm ý tưởng cho logo CLB.'),
    W('quiz', '/kwɪz/', 'n', 'câu đố nhanh', 'Make a quiz with five questions for me.', 'Hãy ra cho mình câu đố gồm năm câu.'),
    W('review', '/rɪˈvjuː/', 'v', 'ôn tập', 'I review my notes every evening.', 'Mình ôn lại ghi chép mỗi tối.'),
    W('habit', '/ˈhæbɪt/', 'n', 'thói quen', 'Self-study every day is a good habit.', 'Tự học mỗi ngày là một thói quen tốt.'),
    W('goal', '/ɡəʊl/', 'n', 'mục tiêu', 'My goal is to learn one new word a day.', 'Mục tiêu của mình là học một từ mới mỗi ngày.'),
    W('streak', '/striːk/', 'n', 'chuỗi ngày liên tiếp', 'Keep your streak: study for a few minutes today.', 'Giữ chuỗi: học vài phút hôm nay nhé.'),
    W('badge', '/bædʒ/', 'n', 'huy hiệu', 'You get a badge after seven days.', 'Bạn nhận huy hiệu sau bảy ngày.'),
    W('level', '/ˈlevl/', 'n', 'cấp độ', 'Play games to go up a level.', 'Chơi game để lên cấp.'),
    W('progress', '/ˈprəʊɡres/', 'n', 'sự tiến bộ', 'The website shows your progress every day.', 'Web hiển thị sự tiến bộ của bạn mỗi ngày.'),
    W('challenge', '/ˈtʃælɪndʒ/', 'n', 'thử thách', 'Join the 15-day challenge with Mầm.', 'Tham gia thử thách 15 ngày cùng Mầm.'),
    W('club', '/klʌb/', 'n', 'câu lạc bộ', 'Our AI club meets after school.', 'CLB AI của chúng mình sinh hoạt sau giờ học.'),
    W('member', '/ˈmembə/', 'n', 'thành viên', 'Every member signs the AI pledge.', 'Mỗi thành viên đều ký cam kết dùng AI.'),
    W('pledge', '/pledʒ/', 'n', 'lời cam kết', 'I signed the pledge to use AI honestly.', 'Mình đã ký cam kết dùng AI trung thực.'),
    W('rule', '/ruːl/', 'n', 'quy tắc', 'Rule number one: think first, ask AI later.', 'Quy tắc số một: tự nghĩ trước, hỏi AI sau.'),
    W('website', '/ˈwebsaɪt/', 'n', 'trang web', 'You can learn English on our club website.', 'Bạn có thể học tiếng Anh trên web CLB.'),
    W('upload', '/ˌʌpˈləʊd/', 'v', 'tải lên', 'Do not upload private photos to AI tools.', 'Đừng tải ảnh riêng tư lên các công cụ AI.'),
    W('generate', '/ˈdʒenəreɪt/', 'v', 'tạo ra (bằng AI)', 'AI can generate pictures, but they may be wrong.', 'AI có thể tạo ra hình ảnh, nhưng có thể sai.'),
    W('algorithm', '/ˈælɡərɪðəm/', 'n', 'thuật toán', 'An algorithm is a list of steps to solve a problem.', 'Thuật toán là chuỗi các bước để giải một vấn đề.'),
    W('bias', '/ˈbaɪəs/', 'n', 'sự thiên lệch', 'AI can have bias, so think critically.', 'AI có thể thiên lệch, nên hãy suy nghĩ phản biện.'),
    W('critical thinking', '/ˈkrɪtɪkl ˈθɪŋkɪŋ/', 'n', 'tư duy phản biện', 'Critical thinking helps you spot AI mistakes.', 'Tư duy phản biện giúp bạn nhận ra lỗi của AI.'),
    W('teamwork', '/ˈtiːmwɜːk/', 'n', 'làm việc nhóm', 'Our wooden model of Mầm’s house is great teamwork.', 'Mô hình gỗ Ngôi nhà Mầm là một sản phẩm làm việc nhóm tuyệt vời.'),
    W('presentation', '/ˌpreznˈteɪʃn/', 'n', 'bài thuyết trình', 'We used AI for ideas, but we wrote the presentation ourselves.', 'Chúng mình dùng AI lấy ý tưởng, nhưng tự viết bài thuyết trình.')
  ];

  /* ================= 11 THÌ – MỖI NGÀY 1 THÌ ================= */
  var T = function (o) { return o; };
  var TENSES = [
    T({ en: 'Present Simple', vi: 'Hiện tại đơn', use: ['Thói quen, việc lặp lại', 'Sự thật, điều luôn đúng'], f: ['(+) S + V(s/es)', '(–) S + do/does not + V', '(?) Do/Does + S + V?'], sig: 'always, usually, often, every day, sometimes, never',
      ex: [['Mầm gives hints, not answers.', 'Mầm đưa gợi ý, không đưa đáp án.'], ['Our club meets every Friday.', 'CLB mình sinh hoạt vào thứ Sáu hằng tuần.'], ['AI doesn’t always tell the truth.', 'AI không phải lúc nào cũng nói đúng.']],
      q: [['I usually ___ the source before I trust AI.', ['check', 'checks', 'checking'], 0], ['Mầm ___ us to think first.', ['remind', 'reminds', 'is remind'], 1]] }),
    T({ en: 'Present Continuous', vi: 'Hiện tại tiếp diễn', use: ['Việc đang diễn ra ngay lúc nói', 'Việc tạm thời trong giai đoạn này'], f: ['(+) S + am/is/are + V-ing', '(–) S + am/is/are not + V-ing', '(?) Am/Is/Are + S + V-ing?'], sig: 'now, right now, at the moment, Look!, Listen!',
      ex: [['I am reviewing History with NotebookLM now.', 'Bây giờ mình đang ôn Lịch sử bằng NotebookLM.'], ['Look! Mầm is watering the tree.', 'Nhìn kìa! Mầm đang tưới cây.'], ['We are building a prompt tower in the game.', 'Chúng mình đang xây tháp câu lệnh trong game.']],
      q: [['Shh! I ___ my essay without AI.', ['write', 'am writing', 'wrote'], 1], ['They ___ the 15-minute timer at the moment.', ['are using', 'uses', 'used'], 0]] }),
    T({ en: 'Present Perfect', vi: 'Hiện tại hoàn thành', use: ['Việc đã xảy ra, kết quả còn đến hiện tại', 'Kinh nghiệm (đã từng)'], f: ['(+) S + have/has + V3/ed', '(–) S + have/has not + V3/ed', '(?) Have/Has + S + V3/ed?'], sig: 'already, yet, just, ever, never, since, for',
      ex: [['I have learned 20 AI words this month.', 'Tháng này mình đã học được 20 từ về AI.'], ['Our club has made a wooden model of Mầm’s house.', 'CLB mình đã làm mô hình gỗ Ngôi nhà Mầm.'], ['Have you signed the AI pledge yet?', 'Bạn đã ký cam kết dùng AI chưa?']],
      q: [['I ___ already ___ my homework.', ['have / finished', 'has / finish', 'am / finishing'], 0], ['She ___ never used a deepfake app.', ['have', 'has', 'is'], 1]] }),
    T({ en: 'Present Perfect Continuous', vi: 'Hiện tại hoàn thành tiếp diễn', use: ['Việc bắt đầu trong quá khứ, kéo dài đến bây giờ (nhấn mạnh quá trình)'], f: ['(+) S + have/has been + V-ing', '(–) S + have/has not been + V-ing', '(?) Have/Has + S + been + V-ing?'], sig: 'for, since, all day, how long',
      ex: [['I have been practising English with Mầm for 15 days.', 'Mình đã luyện tiếng Anh cùng Mầm được 15 ngày rồi.'], ['We have been testing the new game since 8 a.m.', 'Chúng mình đã thử game mới từ 8 giờ sáng.'], ['How long have you been keeping your streak?', 'Bạn giữ chuỗi lửa được bao lâu rồi?']],
      q: [['I ___ for my exam since Monday.', ['have been studying', 'am study', 'studied'], 0], ['She ___ the handbook all morning.', ['has been reading', 'have been reading', 'reads'], 0]] }),
    T({ en: 'Past Simple', vi: 'Quá khứ đơn', use: ['Việc đã xảy ra và kết thúc trong quá khứ'], f: ['(+) S + V2/ed', '(–) S + did not + V', '(?) Did + S + V?'], sig: 'yesterday, last week, ago, in 2025',
      ex: [['Yesterday I asked AI for a hint, not the answer.', 'Hôm qua mình xin AI gợi ý, không xin đáp án.'], ['Our team designed the club logo last month.', 'Tháng trước nhóm mình đã thiết kế logo CLB.'], ['Did you check the source?', 'Bạn đã kiểm tra nguồn chưa?']],
      q: [['Last night I ___ Mầm a question about Math.', ['ask', 'asked', 'asking'], 1], ['We ___ the club video two days ago.', ['make', 'made', 'have made'], 1]] }),
    T({ en: 'Past Continuous', vi: 'Quá khứ tiếp diễn', use: ['Việc đang diễn ra tại một thời điểm trong quá khứ', 'Việc đang xảy ra thì có việc khác xen vào'], f: ['(+) S + was/were + V-ing', '(–) S + was/were not + V-ing', '(?) Was/Were + S + V-ing?'], sig: 'at 8 p.m. yesterday, when, while',
      ex: [['I was reading the handbook when Mầm reminded me.', 'Mình đang đọc cẩm nang thì Mầm nhắc.'], ['At 9 p.m. yesterday, we were playing the quiz game.', 'Lúc 9 giờ tối qua, chúng mình đang chơi game đố vui.'], ['While she was writing, AI was checking her grammar.', 'Trong lúc bạn ấy viết, AI đang kiểm tra ngữ pháp.']],
      q: [['I ___ my homework when the power went out.', ['was doing', 'did', 'am doing'], 0], ['They ___ the poster at 3 p.m. yesterday.', ['were designing', 'was designing', 'design'], 0]] }),
    T({ en: 'Past Perfect', vi: 'Quá khứ hoàn thành', use: ['Việc xảy ra trước một việc khác trong quá khứ'], f: ['(+) S + had + V3/ed', '(–) S + had not + V3/ed', '(?) Had + S + V3/ed?'], sig: 'before, after, by the time, already',
      ex: [['I had finished my homework before I asked AI.', 'Mình đã làm xong bài trước khi hỏi AI.'], ['By the time the teacher arrived, we had set up the club booth.', 'Khi cô đến, chúng mình đã dựng xong gian CLB.'], ['She realised the photo had been made by AI.', 'Bạn ấy nhận ra bức ảnh đã được AI tạo ra.']],
      q: [['After I ___ the lesson, I took the quiz.', ['had read', 'have read', 'read have'], 0], ['We ___ the rules before the game started.', ['had learned', 'have learned', 'learn'], 0]] }),
    T({ en: 'Past Perfect Continuous', vi: 'Quá khứ hoàn thành tiếp diễn', use: ['Việc kéo dài liên tục trước một thời điểm/việc khác trong quá khứ'], f: ['(+) S + had been + V-ing', '(–) S + had not been + V-ing', '(?) Had + S + been + V-ing?'], sig: 'for, since, before, how long',
      ex: [['We had been testing the website for an hour before it worked.', 'Chúng mình đã thử web suốt một tiếng trước khi nó chạy được.'], ['I was tired because I had been studying all evening.', 'Mình mệt vì đã học suốt cả buổi tối.'], ['She had been practising English for a month before the contest.', 'Bạn ấy đã luyện tiếng Anh một tháng trước cuộc thi.']],
      q: [['They ___ for two hours before the AI gave a good idea.', ['had been brainstorming', 'have brainstorm', 'were brainstorm'], 0], ['I ___ my streak for 30 days before I forgot one day.', ['had been keeping', 'am keeping', 'keep'], 0]] }),
    T({ en: 'Future Simple (will)', vi: 'Tương lai đơn', use: ['Quyết định ngay lúc nói', 'Dự đoán, lời hứa'], f: ['(+) S + will + V', '(–) S + will not (won’t) + V', '(?) Will + S + V?'], sig: 'tomorrow, next week, I think, probably, soon',
      ex: [['AI will help us, but we will think first.', 'AI sẽ giúp chúng mình, nhưng mình sẽ tự nghĩ trước.'], ['I promise I will declare my AI use.', 'Mình hứa sẽ khai báo việc dùng AI.'], ['Will Mầm remind me tomorrow?', 'Ngày mai Mầm có nhắc mình không?']],
      q: [['I think AI ___ change how we study.', ['will', 'is', 'did'], 0], ['Don’t worry, I ___ tell anyone your password.', ['won’t', 'don’t', 'didn’t'], 0]] }),
    T({ en: 'Near Future (be going to)', vi: 'Tương lai gần', use: ['Dự định, kế hoạch đã có từ trước', 'Dự đoán có dấu hiệu rõ'], f: ['(+) S + am/is/are going to + V', '(–) S + am/is/are not going to + V', '(?) Am/Is/Are + S + going to + V?'], sig: 'tonight, next month, plan, (có dấu hiệu sẵn)',
      ex: [['I am going to join the 15-day challenge.', 'Mình định tham gia thử thách 15 ngày.'], ['Our club is going to make a TikTok video next week.', 'Tuần sau CLB mình định làm một video TikTok.'], ['Look at the clouds! The photobooth picture is going to be dark.', 'Nhìn mây kìa! Ảnh photobooth sắp bị tối rồi.']],
      q: [['We ___ going to present our AI project tomorrow.', ['are', 'is', 'will'], 0], ['She has bought a notebook. She ___ to start a study diary.', ['is going', 'will going', 'goes'], 0]] }),
    T({ en: 'Future Continuous', vi: 'Tương lai tiếp diễn', use: ['Việc sẽ đang diễn ra tại một thời điểm trong tương lai'], f: ['(+) S + will be + V-ing', '(–) S + will not be + V-ing', '(?) Will + S + be + V-ing?'], sig: 'at this time tomorrow, at 8 p.m. tonight',
      ex: [['At 8 p.m. tomorrow, I will be studying with the 15-minute timer.', 'Lúc 8 giờ tối mai, mình sẽ đang học với đồng hồ 15 phút.'], ['This time next week, we will be showing our model at school.', 'Giờ này tuần sau, chúng mình sẽ đang trưng bày mô hình ở trường.'], ['Will you be using the website tonight?', 'Tối nay bạn có đang dùng web không?']],
      q: [['At this time tomorrow, I ___ my History exam.', ['will be taking', 'take', 'took'], 0], ['Don’t call at 9 – we ___ the club meeting.', ['will be having', 'have had', 'had'], 0]] }),
    T({ en: 'Future Perfect', vi: 'Tương lai hoàn thành', use: ['Việc sẽ hoàn thành trước một thời điểm trong tương lai'], f: ['(+) S + will have + V3/ed', '(–) S + will not have + V3/ed', '(?) Will + S + have + V3/ed?'], sig: 'by + thời gian, by the time, before',
      ex: [['By June 2027, I will have finished my review plan.', 'Đến tháng 6/2027, mình sẽ hoàn thành kế hoạch ôn tập.'], ['By Friday, our club will have uploaded ten new articles.', 'Đến thứ Sáu, CLB sẽ đăng xong mười bài viết mới.'], ['Will you have learned 100 words by the end of the year?', 'Đến cuối năm bạn sẽ học được 100 từ chứ?']],
      q: [['By next month, I ___ the 15-day challenge.', ['will have completed', 'complete', 'am completing'], 0], ['By 2030, AI ___ many jobs.', ['will have changed', 'changes', 'changed'], 0]] })
  ];

  function vocabBox() {
    var box = h('div', 'v21-card'); box.id = 'v21-vocab';
    var st = get('en_more', { i: 0, done: [] }); if (!st.done) st.done = [];
    var hd = h('div', 'v21-hd', '<span>➕</span><div><b>Học thêm từ</b><small>Muốn học thêm thì bấm nhé – từ vựng về AI, tự học, CLB và web. Không bắt buộc!</small></div>');
    var tog = h('button', 'v21-open', 'Mở ▾'); tog.type = 'button'; hd.appendChild(tog); box.appendChild(hd);
    var body = h('div', 'v21-body'); body.hidden = true; box.appendChild(body);
    tog.addEventListener('click', function () { body.hidden = !body.hidden; tog.textContent = body.hidden ? 'Mở ▾' : 'Đóng ▴'; if (!body.hidden) draw(); });
    function draw() {
      var w = VOCAB[st.i % VOCAB.length]; body.innerHTML = '';
      var card = h('div', 'v21-word');
      var top = h('div', 'v21-wtop'); top.appendChild(h('b', '', esc(w.w))); top.appendChild(spk(w.w)); card.appendChild(top);
      card.appendChild(h('div', 'v21-ipa', esc(w.ipa) + ' <em>' + esc(w.pos) + '</em>'));
      var vi = h('div', 'v21-vi hide', '= ' + esc(w.vi)); var peek = h('button', 'v21-mini', '👀 Xem nghĩa'); peek.type = 'button'; peek.addEventListener('click', function () { vi.classList.remove('hide'); peek.remove(); }); card.append(peek, vi);
      var ex = h('div', 'v21-ex'); ex.appendChild(spk(w.ex)); ex.appendChild(h('div', '', '<b>' + esc(w.ex) + '</b><span>' + esc(w.exv) + '</span>')); card.appendChild(ex);
      body.appendChild(card);
      var row = h('div', 'v21-row');
      var ok = h('button', 'v21-btn good', '✅ Thuộc rồi – từ tiếp'); ok.type = 'button';
      ok.addEventListener('click', function () { if (st.done.indexOf(w.w) < 0) st.done.push(w.w); st.i++; put('en_more', st); var m = ML(); if (m) m.quick(true); draw(); });
      var skip = h('button', 'v21-btn', '⏭ Để sau'); skip.type = 'button'; skip.addEventListener('click', function () { st.i++; put('en_more', st); draw(); });
      row.append(ok, skip); body.appendChild(row);
      body.appendChild(h('small', 'v21-muted', '📚 Đã thuộc ' + st.done.length + '/' + VOCAB.length + ' từ.' + (st.done.length ? ' Gần đây: ' + esc(st.done.slice(-5).join(', ')) : '')));
    }
    return box;
  }

  function tenseBox() {
    var box = h('div', 'v21-card v21-tense'); box.id = 'v21-tense';
    var mem = get('en_tense', {});
    /* học lần lượt từ thì dễ đến khó: hôm nay là thì đầu tiên chưa nhớ (tính đến hôm qua); học hết thì xoay vòng để ôn */
    var before = {}; Object.keys(mem).forEach(function (d) { if (d < today()) before[mem[d]] = 1; });
    var idx = mem[today()] ? TENSES.map(function (x) { return x.en; }).indexOf(mem[today()]) : TENSES.findIndex(function (x) { return !before[x.en]; });
    if (idx < 0) idx = ((dayNo() % TENSES.length) + TENSES.length) % TENSES.length;
    var tz = TENSES[idx]; var doneToday = mem[today()] === tz.en;
    var hd = h('div', 'v21-hd', '<span>📘</span><div><b>Thì của ngày: ' + esc(tz.en) + '</b><small>' + esc(tz.vi) + ' · mỗi ngày Mầm dạy 1 thì. Bấm để mở bài.</small></div>');
    var badge = h('em', 'v21-badge', doneToday ? '✅ Đã nhớ' : 'Chưa học'); hd.appendChild(badge);
    var tog = h('button', 'v21-open', 'Mở ▾'); tog.type = 'button'; hd.appendChild(tog); box.appendChild(hd);
    var body = h('div', 'v21-body'); body.hidden = true; box.appendChild(body);
    tog.addEventListener('click', function () { body.hidden = !body.hidden; tog.textContent = body.hidden ? 'Mở ▾' : 'Đóng ▴'; if (!body.hidden && !body.firstChild) draw(); });
    function draw() {
      body.innerHTML = '';
      body.appendChild(h('div', 'v21-sec', '<b>🎯 Dùng khi nào?</b><ul>' + tz.use.map(function (u) { return '<li>' + esc(u) + '</li>'; }).join('') + '</ul>'));
      body.appendChild(h('div', 'v21-sec v21-form', '<b>🧩 Công thức</b>' + tz.f.map(function (x) { return '<code>' + esc(x) + '</code>'; }).join('')));
      body.appendChild(h('div', 'v21-sec', '<b>🔎 Dấu hiệu nhận biết</b><p>' + esc(tz.sig) + '</p>'));
      var exs = h('div', 'v21-sec', '<b>💬 Ví dụ về AI, CLB và web</b>');
      tz.ex.forEach(function (e) { var r = h('div', 'v21-ex'); r.appendChild(spk(e[0])); r.appendChild(h('div', '', '<b>' + esc(e[0]) + '</b><span>' + esc(e[1]) + '</span>')); exs.appendChild(r); });
      body.appendChild(exs);
      var qz = h('div', 'v21-sec', '<b>✏️ Làm thử 2 câu</b>'); var okN = 0, n = 0;
      tz.q.forEach(function (q) {
        var r = h('div', 'v21-q', '<p>' + esc(q[0]) + '</p>'); var opts = h('div', 'v21-row');
        q[1].forEach(function (o, j) { var b = h('button', 'v21-btn', esc(o)); b.type = 'button'; b.addEventListener('click', function () { if (r.dataset.done) return; r.dataset.done = 1; n++; var ok = j === q[2]; if (ok) okN++; b.classList.add(ok ? 'ok' : 'bad'); if (!ok) opts.children[q[2]].classList.add('ok'); var m = ML(); if (m) m.quick(ok); if (n === tz.q.length) fin(); }); opts.appendChild(b); });
        r.appendChild(opts); qz.appendChild(r);
      });
      body.appendChild(qz);
      var res = h('div', 'v21-res'); body.appendChild(res);
      var memo = h('button', 'v21-btn good', doneToday ? '✅ Hôm nay đã nhớ thì này' : '🧠 Mình nhớ rồi'); memo.type = 'button'; memo.disabled = doneToday;
      memo.addEventListener('click', function () { mem[today()] = tz.en; put('en_tense', mem); memo.textContent = '✅ Hôm nay đã nhớ thì này'; memo.disabled = true; badge.textContent = '✅ Đã nhớ'; var m = ML(); if (m) m.praise('Nhớ thêm một thì rồi!'); paintLearned(); });
      body.appendChild(memo);
      function fin() { res.textContent = okN === tz.q.length ? '🎉 Đúng cả ' + okN + ' câu! Bấm “Mình nhớ rồi” là xong bài hôm nay.' : '🙂 Đúng ' + okN + '/' + tz.q.length + '. Đọc lại công thức rồi bấm “Mình nhớ rồi” nhé.'; }
      var learned = h('div', 'v21-learned'); body.appendChild(learned);
      function paintLearned() {
        var names = []; Object.keys(mem).sort().forEach(function (d) { if (names.indexOf(mem[d]) < 0) names.push(mem[d]); });
        learned.innerHTML = names.length ? '<small>📚 Các thì bạn đã nhớ: </small>' : '<small>📚 Ngày mai Mầm dạy thì: <b>' + esc(TENSES[(idx + 1) % TENSES.length].en) + '</b></small>';
        names.forEach(function (nm) { var t = TENSES.filter(function (x) { return x.en === nm; })[0]; if (!t) return; var c = h('button', 'v21-chip', esc(t.vi)); c.type = 'button'; c.title = 'Ôn lại ' + t.en; c.addEventListener('click', function () { tz = t; doneToday = mem[today()] === t.en; draw(); }); learned.appendChild(c); });
      }
      paintLearned();
    }
    return box;
  }

  var CSS = [
    '.v21-card{margin-top:16px;padding:14px 16px;border-radius:20px;background:#fff;position:relative}',
    '.v21-hd{display:flex;align-items:center;gap:12px}.v21-hd>span{font-size:30px;width:52px;height:52px;border-radius:16px;display:grid;place-items:center;background:#eef6ff;flex:none}.v21-hd>div{flex:1;min-width:0}.v21-hd b{display:block;font-size:17px;color:#2a1f7a}.v21-hd small{color:#5b6380;font-size:13.5px;line-height:1.45}',
    '.v21-open{border:0;border-radius:99px;padding:8px 14px;font:inherit;font-weight:900;font-size:14px;cursor:pointer;background:linear-gradient(135deg,#2f8fe6,#7b5cff);color:#fff;box-shadow:0 4px 0 #1f5fb0;flex:none}',
    '.v21-badge{font-style:normal;font-weight:900;font-size:12.5px;padding:4px 9px;border-radius:99px;background:#fff3d6;color:#a86400;flex:none}',
    '.v21-body{margin-top:12px;display:grid;gap:10px}',
    '.v21-word{border-radius:16px;background:#f4f8ff;padding:12px 14px;display:grid;gap:6px}.v21-wtop{display:flex;align-items:center;gap:10px}.v21-wtop b{font-size:30px;color:#2a1f7a;font-family:"Baloo 2",inherit}',
    '.v21-ipa{color:#5b6380}.v21-ipa em{font-style:normal;background:#e8e3ff;border-radius:6px;padding:1px 6px;margin-left:6px;font-size:12.5px;font-weight:800}',
    '.v21-vi{font-weight:800;color:#106b4f}.v21-vi.hide{display:none}',
    '.v21-ex{display:flex;gap:8px;align-items:flex-start;background:#fff;border-radius:12px;padding:8px 10px}.v21-ex b{display:block;color:#2a1f7a;font-size:15px}.v21-ex span{color:#5b6380;font-size:14px}',
    '.v21-spk{border:0;background:#e8f3ff;border-radius:50%;width:32px;height:32px;cursor:pointer;flex:none;font-size:15px}',
    '.v21-row{display:flex;flex-wrap:wrap;gap:8px}',
    '.v21-btn{border:2px solid #e1dbff;background:#fff;border-radius:12px;padding:8px 12px;font:inherit;font-size:14.5px;font-weight:800;color:#2a1f7a;cursor:pointer}.v21-btn.good{background:linear-gradient(135deg,#1fb488,#3fd0a5);color:#fff;border:0;box-shadow:0 4px 0 #128a66}.v21-btn.ok{background:#e3f9ee;border-color:#1fb488;color:#0e6b4c}.v21-btn.bad{background:#ffe9ec;border-color:#ff6b7f;color:#9b2c3a}.v21-btn:disabled{opacity:.75;cursor:default}',
    '.v21-mini{border:0;background:#fff3d6;border-radius:99px;padding:5px 11px;font:inherit;font-weight:800;font-size:13px;cursor:pointer;justify-self:start}',
    '.v21-muted{color:#6a6690;font-size:13px}',
    '.v21-sec{background:#f8f6ff;border-radius:14px;padding:10px 12px}.v21-sec>b{display:block;color:#2a1f7a;margin-bottom:4px}.v21-sec ul{margin:0;padding-left:20px}.v21-sec p{margin:0;color:#3a3f66}',
    '.v21-form code{display:block;background:#fff;border-radius:8px;padding:6px 10px;margin:4px 0;font-size:14.5px;color:#7a2fb0;font-weight:800;font-family:inherit}',
    '.v21-q p{margin:6px 0;font-weight:800;color:#2b2f55}',
    '.v21-res{font-weight:800;color:#2a1f7a}',
    '.v21-learned{display:flex;flex-wrap:wrap;gap:6px;align-items:center}.v21-chip{border:2px solid #d8ecff;background:#f0f7ff;border-radius:99px;padding:4px 10px;font:inherit;font-size:13px;font-weight:800;cursor:pointer;color:#1f5fb0}'
  ].join('\n');
  function mount() {
    var sec = document.getElementById('anh-ngu'); if (!sec) return false; if (document.getElementById('v21-tense')) return true;
    var anchor = document.getElementById('v16-read') || sec.querySelector('.x13-word'); if (!anchor) return false;
    var host = anchor.id === 'v16-read' ? anchor : anchor.parentNode;
    var wrap = h('div', 'v21-wrap'); wrap.append(vocabBox(), tenseBox());
    host.parentNode.insertBefore(wrap, host.nextSibling);
    if (!document.getElementById('v21-css')) { var st = document.createElement('style'); st.id = 'v21-css'; st.textContent = CSS; document.head.appendChild(st); }
    return true;
  }
  function boot() { var n = 0; (function w() { if (!mount() && n++ < 80) setTimeout(w, 300); })(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(boot, 1200); }); else setTimeout(boot, 1200);
})();
