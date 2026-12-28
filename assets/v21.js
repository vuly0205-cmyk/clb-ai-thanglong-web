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

  /* ================= 12 THÌ – HỌC NHUYỄN THÌ MỚI SANG THÌ MỚI =================
     t: bảng chia theo ngôi [dạng, chủ ngữ, công thức, ví dụ]
     rule: quy tắc chia/viết · tip: mẹo nhớ · trap: lỗi hay sai
     q: [câu, [đáp án], vị trí đúng, giải thích] – kiểm tra 8 câu, đúng từ 7 câu là "nhuyễn" */
  var T = function (o) { return o; };
  var S1 = 'I / You / We / They', S3 = 'He / She / It (1 người, 1 vật)';
  var TENSES = [
    T({ en: 'Present Simple', vi: 'Hiện tại đơn', hook: 'Việc LẶP ĐI LẶP LẠI hoặc LUÔN ĐÚNG.',
      use: [['Thói quen, việc làm thường xuyên', 'I check the source every time.'], ['Sự thật, điều luôn đúng', 'AI learns from data.'], ['Lịch cố định (giờ học, lịch tàu…)', 'Our club meets on Friday.']],
      t: [['(+)', S1, 'S + V (nguyên mẫu)', 'I check / They check'], ['(+)', S3, 'S + V-s/es', 'She checks / Mầm watches'], ['(–)', S1, 'S + do not (don’t) + V', 'We don’t copy answers.'], ['(–)', S3, 'S + does not (doesn’t) + V', 'He doesn’t copy answers.'], ['(?)', S1, 'Do + S + V?', 'Do you use AI?'], ['(?)', S3, 'Does + S + V?', 'Does she use AI?'], ['Động từ to be', 'I · He/She/It · You/We/They', 'am · is · are', 'I am / Mầm is / We are']],
      rule: ['Thêm <b>-es</b> khi động từ tận cùng bằng <b>o, s, x, z, ch, sh</b>: go→goes, watch→watches, fix→fixes.', 'Phụ âm + <b>y</b> → <b>ies</b>: study→studies, try→tries. Nguyên âm + y giữ nguyên: play→plays.', 'Đặc biệt: <b>have → has</b> (He has a laptop).'],
      tip: ['🐍 <b>Mẹo “con rắn S”:</b> He – She – It đi đâu cũng kéo theo đuôi <b>S</b>. Thấy 1 người/1 vật (Lan, Mầm, my teacher, AI) là nhớ thêm s.', '🎒 <b>Mẹo “S chuyển nhà”:</b> có <b>does/doesn’t</b> thì chữ S đã chuyển sang does rồi, động từ phía sau <b>trả về nguyên mẫu</b>: She doesn’t check (không phải checks).', '🎵 Câu thần chú phát âm -es: “<b>Ông Sáu Xem Zalo CHờ SHipper</b>” = o, s, x, z, ch, sh.'],
      trap: ['❌ She don’t like → ✅ She <b>doesn’t</b> like', '❌ Does he uses? → ✅ Does he <b>use</b>?', '❌ AI help us → ✅ AI <b>helps</b> us'],
      sig: 'always, usually, often, sometimes, rarely, never, every day/week, once a week',
      ex: [['Mầm gives hints, not answers.', 'Mầm đưa gợi ý, không đưa đáp án.'], ['Our club meets every Friday.', 'CLB mình sinh hoạt thứ Sáu hằng tuần.'], ['AI doesn’t always tell the truth.', 'AI không phải lúc nào cũng nói đúng.']],
      q: [['My friend Lan ___ NotebookLM every evening.', ['uses', 'use', 'using'], 0, 'Lan = She → động từ thêm s: uses.'], ['We ___ the source before we trust AI.', ['check', 'checks', 'checking'], 0, 'We → động từ nguyên mẫu.'], ['Mầm ___ us to think first.', ['reminds', 'remind', 'is remind'], 0, 'Mầm = It → reminds.'], ['She ___ copy answers from AI.', ['doesn’t', 'don’t', 'isn’t'], 0, 'She → phủ định dùng doesn’t.'], ['___ your teacher allow AI in class?', ['Does', 'Do', 'Is'], 0, 'your teacher = she/he → Does.'], ['He doesn’t ___ fake news.', ['share', 'shares', 'sharing'], 0, 'Sau doesn’t, động từ về nguyên mẫu (S đã chuyển sang does).'], ['My brother ___ English with AI.', ['studies', 'studys', 'study'], 0, 'Phụ âm + y → ies: studies.'], ['AI ___ from a lot of data.', ['learns', 'learn', 'is learn'], 0, 'Sự thật luôn đúng, AI = It → learns.']] }),
    T({ en: 'Present Continuous', vi: 'Hiện tại tiếp diễn', hook: 'Việc ĐANG xảy ra NGAY LÚC NÓI.',
      use: [['Việc đang diễn ra ngay bây giờ', 'I am reading the handbook now.'], ['Việc tạm thời trong giai đoạn này', 'This month we are learning about AI safety.'], ['Kế hoạch đã chốt trong tương lai gần', 'We are meeting at 3 p.m. tomorrow.']],
      t: [['(+)', 'I', 'I + am + V-ing', 'I am typing a prompt.'], ['(+)', S3, 'S + is + V-ing', 'Mầm is watering the tree.'], ['(+)', 'You / We / They', 'S + are + V-ing', 'They are playing the quiz.'], ['(–)', 'Tất cả', 'S + am/is/are + not + V-ing', 'She isn’t using AI.'], ['(?)', 'Tất cả', 'Am/Is/Are + S + V-ing?', 'Are you studying?']],
      rule: ['Động từ tận cùng <b>-e</b> → bỏ e: write→writ<b>ing</b>, make→making.', '1 âm tiết, kết thúc phụ âm–nguyên âm–phụ âm → <b>gấp đôi</b> phụ âm cuối: run→ru<b>nn</b>ing, chat→cha<b>tt</b>ing, stop→stopping.', '<b>-ie → -ying</b>: lie→lying, die→dying.', 'Động từ chỉ cảm xúc/nhận thức thường KHÔNG dùng -ing: know, like, love, want, need, understand.'],
      tip: ['🧱 <b>Mẹo “2 mảnh ghép”:</b> luôn cần đủ 2 mảnh <b>be + V-ing</b>. Thiếu am/is/are là sai: ❌ I typing.', '👀 Thấy <b>Look! Listen! Now! At the moment!</b> = đang xảy ra trước mắt → dùng ngay thì này.', '🪞 Ngôi của be y như hiện tại đơn: <b>I am – He/She/It is – You/We/They are</b>.'],
      trap: ['❌ She is write → ✅ She is <b>writing</b>', '❌ I am knowing → ✅ I <b>know</b>', '❌ They studying → ✅ They <b>are</b> studying'],
      sig: 'now, right now, at the moment, at present, Look!, Listen!, Be quiet!',
      ex: [['I am reviewing Physics with NotebookLM now.', 'Bây giờ mình đang ôn Vật lí bằng NotebookLM.'], ['Look! Mầm is watering the tree.', 'Nhìn kìa! Mầm đang tưới cây.'], ['We are building a prompt tower in the game.', 'Chúng mình đang xây tháp câu lệnh trong game.']],
      q: [['Shh! I ___ my essay without AI.', ['am writing', 'write', 'writing'], 0, 'Shh! = ngay lúc nói; I → am + V-ing.'], ['Look! Mầm ___ the tree.', ['is watering', 'are watering', 'waters'], 0, 'Look! → đang xảy ra; Mầm = It → is.'], ['They ___ the quiz game at the moment.', ['are playing', 'is playing', 'play'], 0, 'They → are + V-ing.'], ['She ___ AI right now. She is reading a book.', ['isn’t using', 'doesn’t using', 'not using'], 0, 'Phủ định: is not + V-ing.'], ['___ you ___ for the test now?', ['Are / studying', 'Do / study', 'Is / studying'], 0, 'you → Are … V-ing?'], ['We are ___ with our club friends.', ['chatting', 'chating', 'chat'], 0, 'chat: 1 âm tiết, phụ âm–nguyên âm–phụ âm → gấp đôi t.'], ['He ___ the answer. (biết)', ['knows', 'is knowing', 'know'], 0, 'know không dùng ở thì tiếp diễn; He → knows.'], ['Listen! The teacher ___ about deepfakes.', ['is talking', 'talks', 'are talking'], 0, 'Listen! → đang xảy ra; the teacher = she → is.']] }),
    T({ en: 'Past Simple', vi: 'Quá khứ đơn', hook: 'Việc ĐÃ XẢY RA và ĐÃ XONG trong quá khứ.',
      use: [['Việc đã xong ở thời điểm xác định trong quá khứ', 'I asked AI for a hint yesterday.'], ['Chuỗi hành động nối tiếp trong quá khứ', 'I opened the app, typed a prompt and checked the answer.']],
      t: [['(+)', 'Tất cả các ngôi', 'S + V2/V-ed', 'I asked / She asked'], ['(–)', 'Tất cả', 'S + did not (didn’t) + V', 'He didn’t copy.'], ['(?)', 'Tất cả', 'Did + S + V?', 'Did you check?'], ['To be (+)', 'I / He / She / It', 'was', 'Mầm was happy.'], ['To be (+)', 'You / We / They', 'were', 'We were at the club.']],
      rule: ['Có quy tắc: thêm <b>-ed</b>: ask→asked; tận cùng e → thêm d: use→used; phụ âm + y → <b>ied</b>: study→studied; gấp đôi: stop→stopped.', 'Bất quy tắc phải học thuộc (cột 2): go→<b>went</b>, make→<b>made</b>, write→<b>wrote</b>, see→<b>saw</b>, have→<b>had</b>, get→<b>got</b>.'],
      tip: ['🎉 <b>Mẹo “Quá khứ đơn chia đều”:</b> khác hiện tại đơn, quá khứ đơn KHÔNG phân biệt He/She/It – ai cũng dùng V2/ed. Chỉ <b>to be</b> mới tách: was/were.', '🎒 <b>Mẹo “did ăn hết”:</b> có <b>did/didn’t</b> thì did đã mang quá khứ rồi, động từ sau <b>trả về nguyên mẫu</b>: Did you go? (không phải went).', '🔢 Mỗi ngày thuộc 3 động từ bất quy tắc theo nhịp: <b>go – went – gone, see – saw – seen, write – wrote – written</b>.'],
      trap: ['❌ Did you went? → ✅ Did you <b>go</b>?', '❌ She didn’t asked → ✅ She didn’t <b>ask</b>', '❌ We was → ✅ We <b>were</b>'],
      sig: 'yesterday, last night/week/year, ago, in 2025, when I was a child',
      ex: [['Yesterday I asked AI for a hint, not the answer.', 'Hôm qua mình xin AI gợi ý, không xin đáp án.'], ['Our team designed the club logo last month.', 'Tháng trước nhóm mình thiết kế logo CLB.'], ['Did you check the source?', 'Bạn đã kiểm tra nguồn chưa?']],
      q: [['Last night I ___ Mầm a question about Math.', ['asked', 'ask', 'asks'], 0, 'last night → quá khứ: asked.'], ['We ___ the club video two days ago.', ['made', 'maked', 'make'], 0, 'make là bất quy tắc: made.'], ['She ___ use AI for her essay last week.', ['didn’t', 'doesn’t', 'wasn’t'], 0, 'last week → didn’t + V.'], ['Did you ___ the handbook yesterday?', ['read', 'readed', 'reads'], 0, 'Sau Did, động từ nguyên mẫu.'], ['Mầm ___ very angry yesterday because I lost my streak.', ['was', 'were', 'is'], 0, 'Mầm = It → was.'], ['They ___ at the club meeting last Friday.', ['were', 'was', 'are'], 0, 'They → were.'], ['He ___ English with AI last summer.', ['studied', 'studyed', 'studies'], 0, 'Phụ âm + y → ied.'], ['I ___ to the AI workshop in 2025.', ['went', 'goed', 'go'], 0, 'go → went (bất quy tắc).']] }),
    T({ en: 'Past Continuous', vi: 'Quá khứ tiếp diễn', hook: 'Việc ĐANG diễn ra tại 1 lúc trong QUÁ KHỨ.',
      use: [['Đang làm gì vào 1 giờ cụ thể trong quá khứ', 'At 9 p.m. yesterday, I was studying.'], ['Việc đang diễn ra (dài) thì việc khác xen vào (ngắn)', 'I was reading when Mầm called.'], ['2 việc cùng đang diễn ra', 'While I was writing, AI was checking my grammar.']],
      t: [['(+)', 'I / He / She / It', 'S + was + V-ing', 'Mầm was sleeping.'], ['(+)', 'You / We / They', 'S + were + V-ing', 'We were playing.'], ['(–)', 'Tất cả', 'S + was/were not + V-ing', 'I wasn’t using AI.'], ['(?)', 'Tất cả', 'Was/Were + S + V-ing?', 'Were you studying?']],
      rule: ['Cách thêm -ing giống hiện tại tiếp diễn (bỏ e, gấp đôi phụ âm).', 'Việc DÀI đang xảy ra → quá khứ tiếp diễn; việc NGẮN chen vào → quá khứ đơn.'],
      tip: ['🎬 <b>Mẹo “phim và cú chớp”:</b> việc đang diễn ra như <b>đoạn phim dài</b> (was/were + V-ing), việc xen vào như <b>cú chớp đèn</b> (V2/ed). I was typing (phim) when the power went out (chớp).', '🔗 <b>while</b> + việc dài (tiếp diễn); <b>when</b> thường + việc ngắn (quá khứ đơn).', '🪞 Ngôi: I/He/She/It → <b>was</b>; You/We/They → <b>were</b>.'],
      trap: ['❌ I was type → ✅ I was <b>typing</b>', '❌ They was playing → ✅ They <b>were</b> playing', '❌ When she was calling, I slept → ✅ When she <b>called</b>, I <b>was sleeping</b>'],
      sig: 'at 8 p.m. yesterday, at this time last week, when, while, all day yesterday',
      ex: [['I was reading the handbook when Mầm reminded me.', 'Mình đang đọc cẩm nang thì Mầm nhắc.'], ['At 9 p.m. yesterday, we were playing the quiz game.', 'Lúc 9 giờ tối qua, chúng mình đang chơi game đố vui.'], ['While she was writing, AI was checking her grammar.', 'Trong lúc bạn ấy viết, AI đang soát ngữ pháp.']],
      q: [['I ___ my homework when the club website crashed.', ['was doing', 'did', 'am doing'], 0, 'Việc dài đang làm thì bị việc ngắn xen vào.'], ['They ___ the poster at 3 p.m. yesterday.', ['were designing', 'was designing', 'designed'], 0, 'Giờ cụ thể trong quá khứ; They → were.'], ['Mầm ___ when I opened the app.', ['was sleeping', 'were sleeping', 'slept'], 0, 'Mầm = It → was + V-ing.'], ['While I was typing, my friend ___ the source.', ['was checking', 'checks', 'is checking'], 0, '2 việc cùng đang diễn ra → cả hai tiếp diễn.'], ['___ you ___ at 8 p.m. last night?', ['Were / studying', 'Was / studying', 'Did / studying'], 0, 'you → Were … V-ing?'], ['She was chatting with AI when the teacher ___ in.', ['came', 'was coming', 'comes'], 0, 'Việc ngắn xen vào → quá khứ đơn.'], ['We ___ attention when the robot fell down.', ['weren’t paying', 'wasn’t paying', 'didn’t paying'], 0, 'We → weren’t + V-ing.'], ['At this time last week, I ___ the 15-day challenge.', ['was starting', 'am starting', 'start'], 0, 'At this time last week → quá khứ tiếp diễn.']] }),
    T({ en: 'Future Simple (will)', vi: 'Tương lai đơn', hook: 'QUYẾT ĐỊNH NGAY LÚC NÓI, lời hứa, dự đoán.',
      use: [['Quyết định ngay lúc nói', 'The page is slow. I will refresh it.'], ['Lời hứa, đề nghị giúp đỡ', 'I will declare my AI use.'], ['Dự đoán theo ý kiến (không có bằng chứng)', 'I think AI will change schools.']],
      t: [['(+)', 'Tất cả các ngôi', 'S + will + V', 'She will help.'], ['(–)', 'Tất cả', 'S + will not (won’t) + V', 'I won’t cheat.'], ['(?)', 'Tất cả', 'Will + S + V?', 'Will Mầm remind me?']],
      rule: ['Sau <b>will</b> luôn là động từ nguyên mẫu, KHÔNG thêm s/ed/ing.', 'won’t = will not. Viết tắt: I’ll, she’ll, we’ll.'],
      tip: ['💡 <b>Mẹo “bóng đèn bật”:</b> ý tưởng vừa nảy ra trong đầu ngay lúc nói → <b>will</b>. Chưa từng lên kế hoạch.', '🤝 <b>Mẹo “móc ngoéo”:</b> hứa hẹn, thề thốt → will: I promise I will…', '🧊 <b>Will là “tủ lạnh”:</b> đóng băng động từ ở dạng nguyên mẫu, ngôi nào cũng như nhau: He will go (không goes).'],
      trap: ['❌ She will goes → ✅ She will <b>go</b>', '❌ I will to help → ✅ I will <b>help</b>', '❌ Will you helping? → ✅ Will you <b>help</b>?'],
      sig: 'tomorrow, next week, soon, in the future, I think, I’m sure, probably, maybe, promise',
      ex: [['AI will help us, but we will think first.', 'AI sẽ giúp, nhưng mình sẽ tự nghĩ trước.'], ['I promise I will declare my AI use.', 'Mình hứa sẽ khai báo việc dùng AI.'], ['Will Mầm remind me tomorrow?', 'Mai Mầm có nhắc mình không?']],
      q: [['I think AI ___ change how we study.', ['will', 'is', 'did'], 0, 'I think → dự đoán → will.'], ['Don’t worry, I ___ tell anyone your password.', ['won’t', 'don’t', 'didn’t'], 0, 'Lời hứa → won’t.'], ['She will ___ us with the poster.', ['help', 'helps', 'helping'], 0, 'Sau will → nguyên mẫu.'], ['The page is frozen. – OK, I ___ it again.', ['will reload', 'reload', 'am reload'], 0, 'Quyết định ngay lúc nói → will.'], ['___ you join our AI club next year?', ['Will', 'Do', 'Are'], 0, 'Câu hỏi tương lai: Will + S + V?'], ['Mầm ___ be happy if you keep your streak.', ['will', 'is', 'does'], 0, 'Dự đoán kết quả → will be.'], ['I promise I ___ copy answers again.', ['won’t', 'will', 'am not'], 0, 'Hứa không làm → won’t.'], ['Maybe AI ___ write better essays in 2030.', ['will', 'wills', 'is going'], 0, 'will không bao giờ thêm s.']] }),
    T({ en: 'Near Future (be going to)', vi: 'Tương lai gần', hook: 'KẾ HOẠCH CÓ SẴN hoặc dự đoán CÓ BẰNG CHỨNG.',
      use: [['Dự định đã lên kế hoạch từ trước', 'I am going to join the 15-day challenge.'], ['Dự đoán có dấu hiệu rõ ràng trước mắt', 'The battery is 1%. The laptop is going to die.']],
      t: [['(+)', 'I', 'I + am going to + V', 'I am going to learn Python.'], ['(+)', S3, 'S + is going to + V', 'She is going to present.'], ['(+)', 'You / We / They', 'S + are going to + V', 'We are going to make a video.'], ['(–)', 'Tất cả', 'S + am/is/are not going to + V', 'He isn’t going to cheat.'], ['(?)', 'Tất cả', 'Am/Is/Are + S + going to + V?', 'Are you going to sign the pledge?']],
      rule: ['Sau <b>going to</b> là động từ nguyên mẫu.', 'Ngôi của be: I am – He/She/It is – You/We/They are.'],
      tip: ['📅 <b>Mẹo “lịch đã ghi”:</b> việc đã ghi vào lịch, đã chuẩn bị (mua sổ, đăng ký rồi…) → <b>be going to</b>. Vừa nghĩ ra → <b>will</b>.', '☁️ <b>Mẹo “nhìn mây đoán mưa”:</b> có bằng chứng trước mắt (mây đen, pin 1%) → be going to: It is going to rain.', '🧱 Cần đủ 3 mảnh: <b>be + going to + V</b>. Thiếu be là sai: ❌ I going to.'],
      trap: ['❌ I going to study → ✅ I <b>am</b> going to study', '❌ She is going to studies → ✅ … going to <b>study</b>', '❌ We are going join → ✅ We are going <b>to</b> join'],
      sig: 'tonight, tomorrow, next week (khi đã có kế hoạch), dấu hiệu trước mắt: Look at…',
      ex: [['I am going to join the 15-day challenge.', 'Mình định tham gia thử thách 15 ngày.'], ['Our club is going to make a TikTok video next week.', 'Tuần sau CLB định làm video TikTok.'], ['Look! The robot is going to fall.', 'Nhìn kìa! Con robot sắp đổ rồi.']],
      q: [['We ___ going to present our AI project tomorrow.', ['are', 'is', 'will'], 0, 'We → are going to.'], ['She has bought a notebook. She ___ to start a study diary.', ['is going', 'will going', 'goes'], 0, 'Có dấu hiệu chuẩn bị → be going to.'], ['Look at the battery! The phone ___ die.', ['is going to', 'will', 'goes to'], 0, 'Bằng chứng trước mắt → is going to.'], ['I ___ going to use AI to write my essay. I will write it myself.', ['am not', 'not', 'don’t'], 0, 'I → am not going to.'], ['___ they going to join the club?', ['Are', 'Is', 'Do'], 0, 'they → Are … going to?'], ['He is going to ___ a website for our club.', ['build', 'builds', 'building'], 0, 'Sau going to → nguyên mẫu.'], ['A: The printer is broken. B: I ___ call the teacher. (vừa nghĩ ra)', ['will', 'am going to', 'going to'], 0, 'Quyết định ngay lúc nói → will (không phải going to).'], ['Our team has a plan: we ___ to test the game on Monday.', ['are going', 'will', 'goes'], 0, 'Có kế hoạch từ trước → are going to.']] }),
    T({ en: 'Present Perfect', vi: 'Hiện tại hoàn thành', hook: 'ĐÃ làm (không nói lúc nào) – KẾT QUẢ còn đến BÂY GIỜ.',
      use: [['Việc đã xảy ra, không nói rõ thời gian, kết quả còn ở hiện tại', 'I have finished my homework.'], ['Kinh nghiệm: đã từng / chưa từng', 'Have you ever used NotebookLM?'], ['Việc bắt đầu trong quá khứ, còn kéo dài đến nay (for/since)', 'I have been a club member since 2025.']],
      t: [['(+)', S1, 'S + have + V3/ed', 'I have learned 20 words.'], ['(+)', S3, 'S + has + V3/ed', 'Mầm has grown.'], ['(–)', S1, 'S + have not (haven’t) + V3/ed', 'We haven’t finished.'], ['(–)', S3, 'S + has not (hasn’t) + V3/ed', 'She hasn’t signed yet.'], ['(?)', S1, 'Have + S + V3/ed?', 'Have you signed?'], ['(?)', S3, 'Has + S + V3/ed?', 'Has he signed?']],
      rule: ['V3 có quy tắc = V-ed; bất quy tắc học cột 3: go→<b>gone</b>, see→<b>seen</b>, write→<b>written</b>, make→<b>made</b>, do→<b>done</b>.', '<b>for</b> + khoảng thời gian (for 2 years); <b>since</b> + mốc thời gian (since 2025, since Monday).', 'Có thời gian xác định trong quá khứ (yesterday, last week, ago) → KHÔNG dùng thì này, dùng quá khứ đơn.'],
      tip: ['🐍 <b>Mẹo “con rắn S” lại xuất hiện:</b> He/She/It dùng <b>has</b> (có chữ s), còn lại dùng <b>have</b>.', '📸 <b>Mẹo “ảnh chụp hôm nay”:</b> quan tâm KẾT QUẢ bây giờ (cây đã lớn, bài đã xong) chứ không quan tâm lúc nào → have/has + V3.', '⏳ <b>For</b> = “trong suốt bao lâu” (đếm được: 3 days); <b>Since</b> = “kể từ cái mốc” (một điểm: Monday).', '🧭 Vị trí từ: have <b>already/just/ever/never</b> + V3; <b>yet</b> đứng cuối câu phủ định/câu hỏi.'],
      trap: ['❌ I have saw → ✅ I have <b>seen</b>', '❌ She have finished → ✅ She <b>has</b> finished', '❌ I have finished it yesterday → ✅ I <b>finished</b> it yesterday'],
      sig: 'already, just, yet, ever, never, so far, recently, for + khoảng, since + mốc',
      ex: [['I have learned 20 AI words this month.', 'Tháng này mình đã học được 20 từ về AI.'], ['Our club has made a wooden model of Mầm’s house.', 'CLB đã làm mô hình gỗ Ngôi nhà Mầm.'], ['Have you signed the AI pledge yet?', 'Bạn đã ký cam kết dùng AI chưa?']],
      q: [['I have already ___ my homework.', ['finished', 'finish', 'finishing'], 0, 'have + V3/ed.'], ['She ___ never used a deepfake app.', ['has', 'have', 'is'], 0, 'She → has.'], ['___ you ever ___ NotebookLM?', ['Have / used', 'Did / used', 'Has / use'], 0, 'Kinh nghiệm “ever” → Have + S + V3?'], ['We have been in the AI club ___ 2025.', ['since', 'for', 'ago'], 0, '2025 là mốc → since.'], ['Mầm has grown ___ two weeks.', ['for', 'since', 'in'], 0, 'two weeks là khoảng → for.'], ['He hasn’t signed the pledge ___.', ['yet', 'already', 'ago'], 0, 'yet đứng cuối câu phủ định.'], ['I ___ the club video yesterday.', ['watched', 'have watched', 'has watched'], 0, 'yesterday là thời gian xác định → quá khứ đơn.'], ['They have ___ ten articles for the website.', ['written', 'wrote', 'writed'], 0, 'write – wrote – written: dùng V3.']] }),
    T({ en: 'Present Perfect Continuous', vi: 'Hiện tại hoàn thành tiếp diễn', hook: 'Đã làm TỪ TRƯỚC và VẪN ĐANG làm, nhấn QUÁ TRÌNH.',
      use: [['Việc bắt đầu trong quá khứ, kéo dài liên tục đến bây giờ', 'I have been practising for 15 days.'], ['Việc vừa dừng nhưng để lại dấu vết', 'My eyes are tired. I have been looking at the screen.']],
      t: [['(+)', S1, 'S + have been + V-ing', 'We have been testing.'], ['(+)', S3, 'S + has been + V-ing', 'She has been reading.'], ['(–)', 'Tất cả', 'S + have/has not been + V-ing', 'He hasn’t been sleeping well.'], ['(?)', 'Tất cả', 'Have/Has + S + been + V-ing?', 'How long have you been learning?']],
      rule: ['Luôn có đủ <b>have/has + been + V-ing</b>.', 'Không dùng với động từ trạng thái (know, like, want…). Dùng hiện tại hoàn thành thay thế: I have known her for years.'],
      tip: ['🔥 <b>Mẹo “chuỗi lửa streak”:</b> giống streak học bài: bắt đầu từ trước, <b>vẫn đang cháy</b> đến hôm nay → have been + V-ing.', '🧮 <b>Mẹo “đếm 3 mảnh”:</b> have/has – been – V-ing. Thiếu been là sai: ❌ I have practising.', '❓ Câu hỏi <b>How long…?</b> thường dùng thì này.', '⚖️ So sánh: <b>have done</b> = nhấn KẾT QUẢ (đã xong 3 bài); <b>have been doing</b> = nhấn QUÁ TRÌNH (làm suốt 3 tiếng).'],
      trap: ['❌ I have been practise → ✅ have been <b>practising</b>', '❌ She have been reading → ✅ She <b>has</b> been reading', '❌ I am studying for 2 hours → ✅ I <b>have been studying</b> for 2 hours'],
      sig: 'for, since, all day, all morning, how long, recently, lately',
      ex: [['I have been practising English with Mầm for 15 days.', 'Mình luyện tiếng Anh cùng Mầm được 15 ngày rồi.'], ['We have been testing the new game since 8 a.m.', 'Chúng mình thử game mới từ 8 giờ sáng.'], ['How long have you been keeping your streak?', 'Bạn giữ chuỗi lửa được bao lâu rồi?']],
      q: [['I ___ for my exam since Monday.', ['have been studying', 'am studying', 'studied'], 0, 'Từ Monday đến giờ, vẫn đang học.'], ['She ___ the handbook all morning.', ['has been reading', 'have been reading', 'is reading'], 0, 'She → has been + V-ing.'], ['How long ___ you been using AI?', ['have', 'has', 'did'], 0, 'you → have been.'], ['We have ___ working on the website for 3 weeks.', ['been', 'being', 'be'], 0, 'Đủ 3 mảnh: have – been – V-ing.'], ['My eyes hurt. I ___ at the screen too long.', ['have been looking', 'look', 'am look'], 0, 'Kết quả còn dấu vết ở hiện tại → have been looking.'], ['He has been ___ the robot all day.', ['fixing', 'fix', 'fixed'], 0, 'been + V-ing.'], ['I ___ our club leader for two years. (biết)', ['have known', 'have been knowing', 'am knowing'], 0, 'know là động từ trạng thái → have known.'], ['Mầm ___ me to study since this morning.', ['has been reminding', 'have been reminding', 'is reminding'], 0, 'Mầm = It → has been.']] }),
    T({ en: 'Past Perfect', vi: 'Quá khứ hoàn thành', hook: 'Việc xảy ra TRƯỚC một việc khác trong QUÁ KHỨ.',
      use: [['Việc xảy ra trước một việc khác đã qua', 'I had finished my homework before I asked AI.'], ['Việc xong trước một mốc trong quá khứ', 'By 9 p.m., we had uploaded the video.']],
      t: [['(+)', 'Tất cả các ngôi', 'S + had + V3/ed', 'She had left.'], ['(–)', 'Tất cả', 'S + had not (hadn’t) + V3/ed', 'I hadn’t checked.'], ['(?)', 'Tất cả', 'Had + S + V3/ed?', 'Had you finished?']],
      rule: ['Mọi ngôi đều dùng <b>had</b> – không phân biệt He/She/It.', 'Việc xảy ra TRƯỚC → had + V3; việc xảy ra SAU → quá khứ đơn.'],
      tip: ['🥇🥈 <b>Mẹo “về nhất – về nhì”:</b> trong 2 việc quá khứ, việc <b>về nhất (xảy ra trước)</b> mặc áo <b>had + V3</b>, việc về nhì mặc áo V2/ed.', '🔑 Thấy <b>before, after, by the time, by + giờ trong quá khứ</b> → nghĩ ngay đến had + V3.', '😌 Dễ hơn hiện tại hoàn thành: chỉ có 1 chữ <b>had</b> cho tất cả.'],
      trap: ['❌ I had went → ✅ I had <b>gone</b>', '❌ Before I asked AI, I have finished → ✅ … I <b>had</b> finished', '❌ She had finish → ✅ She had <b>finished</b>'],
      sig: 'before, after, by the time, by + thời điểm quá khứ, already, when (việc trước)',
      ex: [['I had finished my homework before I asked AI.', 'Mình làm xong bài rồi mới hỏi AI.'], ['By the time the teacher arrived, we had set up the club booth.', 'Khi cô đến, chúng mình đã dựng xong gian CLB.'], ['She realised the photo had been made by AI.', 'Bạn ấy nhận ra bức ảnh đã được AI tạo ra.']],
      q: [['After I ___ the lesson, I took the quiz.', ['had read', 'have read', 'was reading'], 0, 'Đọc xong (trước) rồi mới làm quiz (sau).'], ['We ___ the rules before the game started.', ['had learned', 'have learned', 'learn'], 0, 'Việc trước → had + V3.'], ['By the time Mầm woke up, I ___ my homework.', ['had finished', 'finished have', 'have finished'], 0, 'By the time + quá khứ → had + V3.'], ['She ___ checked the source, so she didn’t believe the post.', ['had', 'has', 'have'], 0, 'Mọi ngôi dùng had.'], ['___ you finished the poster before the meeting?', ['Had', 'Have', 'Did'], 0, 'Câu hỏi: Had + S + V3?'], ['I realised I ___ my password.', ['had forgotten', 'forgot have', 'have forgotten'], 0, 'Quên (trước) rồi mới nhận ra (sau).'], ['Lan had ___ to the club room before the meeting started.', ['gone', 'went', 'go'], 0, 'go – went – gone: dùng V3.'], ['When I arrived, the AI workshop ___ already ___.', ['had / started', 'has / started', 'was / start'], 0, 'Cuộc họp bắt đầu trước khi mình đến.']] }),
    T({ en: 'Past Perfect Continuous', vi: 'Quá khứ hoàn thành tiếp diễn', hook: 'Việc đã KÉO DÀI LIÊN TỤC trước một việc khác trong QUÁ KHỨ.',
      use: [['Việc kéo dài trước 1 việc/mốc quá khứ (nhấn quá trình)', 'We had been testing for an hour before it worked.'], ['Giải thích nguyên nhân của 1 tình trạng trong quá khứ', 'I was tired because I had been studying all night.']],
      t: [['(+)', 'Tất cả các ngôi', 'S + had been + V-ing', 'She had been waiting.'], ['(–)', 'Tất cả', 'S + had not been + V-ing', 'I hadn’t been sleeping.'], ['(?)', 'Tất cả', 'Had + S + been + V-ing?', 'Had you been waiting long?']],
      rule: ['Mọi ngôi đều dùng <b>had been + V-ing</b>.', 'Thường đi với <b>for + khoảng thời gian</b> và một việc quá khứ đơn làm mốc.'],
      tip: ['🔁 <b>Mẹo “lùi một bước”:</b> lấy hiện tại hoàn thành tiếp diễn (have been V-ing) rồi <b>lùi về quá khứ</b>: have → <b>had</b>. Thế là xong!', '😴 Hay dùng để giải thích vì sao mệt, ướt, buồn… <b>trong quá khứ</b>.', '🧮 3 mảnh: had – been – V-ing.'],
      trap: ['❌ had been study → ✅ had been <b>studying</b>', '❌ She has been waiting before he came → ✅ She <b>had</b> been waiting', '❌ They had being → ✅ They had <b>been</b>'],
      sig: 'for, since, before, until, how long, all day (+ một việc quá khứ)',
      ex: [['We had been testing the website for an hour before it worked.', 'Chúng mình thử web suốt một tiếng thì nó mới chạy.'], ['I was tired because I had been studying all evening.', 'Mình mệt vì đã học suốt buổi tối.'], ['She had been practising English for a month before the contest.', 'Bạn ấy luyện tiếng Anh một tháng trước cuộc thi.']],
      q: [['They ___ for two hours before AI gave a good idea.', ['had been brainstorming', 'have brainstormed', 'were brainstorm'], 0, 'Kéo dài 2 tiếng trước một việc quá khứ.'], ['I ___ my streak for 30 days before I forgot one day.', ['had been keeping', 'am keeping', 'have kept'], 0, 'Quá trình trước một việc quá khứ.'], ['He was tired because he ___ all night.', ['had been coding', 'has been coding', 'codes'], 0, 'Giải thích nguyên nhân trong quá khứ.'], ['She had ___ waiting for 20 minutes when the AI finally answered.', ['been', 'being', 'be'], 0, 'had + been + V-ing.'], ['We had been ___ the robot for a week before it moved.', ['building', 'build', 'built'], 0, 'been + V-ing.'], ['How long ___ you been waiting before the show started?', ['had', 'have', 'did'], 0, 'Mốc là quá khứ → had.'], ['Mầm ___ for me all day before I logged in.', ['had been waiting', 'has been waiting', 'waits'], 0, 'Mọi ngôi đều had been.'], ['The club robot was hot. It ___ all night.', ['had been running', 'has been running', 'runs'], 0, 'Dấu vết trong quá khứ → had been running.']] }),
    T({ en: 'Future Continuous', vi: 'Tương lai tiếp diễn', hook: 'Việc SẼ ĐANG diễn ra tại 1 lúc trong TƯƠNG LAI.',
      use: [['Sẽ đang làm gì vào 1 giờ cụ thể trong tương lai', 'At 8 p.m. tomorrow, I will be studying.'], ['Hỏi lịch trình người khác một cách lịch sự', 'Will you be using the computer tonight?']],
      t: [['(+)', 'Tất cả các ngôi', 'S + will be + V-ing', 'She will be presenting.'], ['(–)', 'Tất cả', 'S + will not (won’t) be + V-ing', 'I won’t be playing.'], ['(?)', 'Tất cả', 'Will + S + be + V-ing?', 'Will you be coming?']],
      rule: ['Sau <b>will</b> luôn là <b>be</b> (nguyên mẫu) – không dùng is/are/am.', 'Mọi ngôi giống nhau.'],
      tip: ['📸 <b>Mẹo “chụp ảnh tương lai”:</b> tưởng tượng chụp ảnh vào đúng 8 giờ tối mai – bạn đang làm gì trong ảnh? → will be + V-ing.', '🧊 <b>Will là tủ lạnh:</b> đông cứng mọi thứ sau nó về nguyên mẫu, nên luôn là <b>will be</b>, không phải will is.', '🔑 Thấy <b>at this time tomorrow / at 8 p.m. tonight / this time next week</b> → dùng ngay.'],
      trap: ['❌ I will studying → ✅ I will <b>be</b> studying', '❌ She will is working → ✅ She will <b>be</b> working', '❌ Will you be come? → ✅ Will you be <b>coming</b>?'],
      sig: 'at this time tomorrow, at 8 p.m. tonight, this time next week, all day tomorrow',
      ex: [['At 8 p.m. tomorrow, I will be studying with the 15-minute timer.', '8 giờ tối mai mình sẽ đang học với đồng hồ 15 phút.'], ['This time next week, we will be showing our model at school.', 'Giờ này tuần sau, chúng mình sẽ đang trưng bày mô hình.'], ['Will you be using the website tonight?', 'Tối nay bạn có đang dùng web không?']],
      q: [['At this time tomorrow, I ___ my History exam.', ['will be taking', 'take', 'will take be'], 0, 'At this time tomorrow → will be + V-ing.'], ['Don’t call at 9 – we ___ the club meeting.', ['will be having', 'have had', 'had'], 0, 'Lúc 9 giờ sẽ đang họp.'], ['She will ___ presenting at 10 a.m. tomorrow.', ['be', 'is', 'being'], 0, 'Sau will luôn là be.'], ['___ you be using the laptop tonight?', ['Will', 'Are', 'Do'], 0, 'Will + S + be + V-ing?'], ['This time next week, they ___ the club booth at the school fair.', ['will be running', 'run', 'are runned'], 0, 'This time next week → tương lai tiếp diễn.'], ['I won’t be ___ games at 8 p.m. I will be studying.', ['playing', 'play', 'played'], 0, 'be + V-ing.'], ['At midnight, Mầm ___ in its little house.', ['will be sleeping', 'will sleeping', 'sleeps be'], 0, 'Đủ 3 mảnh: will – be – V-ing.'], ['Tomorrow at 7 a.m., we ___ the new robot.', ['will be testing', 'are test', 'tested'], 0, 'Giờ cụ thể trong tương lai.']] }),
    T({ en: 'Future Perfect', vi: 'Tương lai hoàn thành', hook: 'Việc SẼ XONG TRƯỚC một mốc trong TƯƠNG LAI.',
      use: [['Việc sẽ hoàn thành trước một thời điểm tương lai', 'By June, I will have finished my plan.'], ['Việc sẽ xong trước một việc khác trong tương lai', 'By the time you arrive, we will have set up the booth.']],
      t: [['(+)', 'Tất cả các ngôi', 'S + will have + V3/ed', 'She will have finished.'], ['(–)', 'Tất cả', 'S + will not have + V3/ed', 'I won’t have finished.'], ['(?)', 'Tất cả', 'Will + S + have + V3/ed?', 'Will you have finished?']],
      rule: ['Sau will luôn là <b>have</b> – kể cả He/She/It (không dùng has).', 'Dấu hiệu quan trọng nhất: <b>by + mốc tương lai</b>.'],
      tip: ['🏁 <b>Mẹo “vạch đích”:</b> chữ <b>by</b> là vạch đích. Trước khi chạm vạch, việc đã xong → will have + V3.', '🧊 Will là tủ lạnh: He will <b>have</b> (không phải will has).', '🔁 Giống hiện tại hoàn thành (have + V3), chỉ thêm <b>will</b> phía trước.'],
      trap: ['❌ She will has finished → ✅ She will <b>have</b> finished', '❌ By 2030, AI will change → ✅ … AI <b>will have changed</b>', '❌ I will have finish → ✅ I will have <b>finished</b>'],
      sig: 'by + thời gian (by Friday, by 2030), by the time, before, by then, by the end of …',
      ex: [['By June 2027, I will have finished my review plan.', 'Đến tháng 6/2027, mình sẽ hoàn thành kế hoạch ôn tập.'], ['By Friday, our club will have uploaded ten new articles.', 'Đến thứ Sáu, CLB sẽ đăng xong mười bài mới.'], ['Will you have learned 100 words by the end of the year?', 'Đến cuối năm bạn sẽ học xong 100 từ chứ?']],
      q: [['By next month, I ___ the 15-day challenge.', ['will have completed', 'complete', 'am completing'], 0, 'by + mốc tương lai → will have + V3.'], ['By 2030, AI ___ many jobs.', ['will have changed', 'changes', 'changed'], 0, 'By 2030 → tương lai hoàn thành.'], ['She will ___ finished the poster by Friday.', ['have', 'has', 'had'], 0, 'Sau will luôn là have.'], ['By the time you arrive, we ___ the booth.', ['will have set up', 'set up', 'have set up'], 0, 'Xong trước khi bạn đến.'], ['___ you have learned 100 words by December?', ['Will', 'Have', 'Do'], 0, 'Will + S + have + V3?'], ['By tonight, Mầm will have ___ 2 cm.', ['grown', 'grew', 'grow'], 0, 'grow – grew – grown: V3.'], ['I won’t have ___ my essay by 8 p.m.', ['written', 'wrote', 'write'], 0, 'won’t have + V3.'], ['___ the end of this year, our club will have made 5 videos.', ['By', 'Since', 'For'], 0, '“By” là vạch đích của thì này.']] })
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

  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  var PASS = 7;
  function tenseBox() {
    var box = h('div', 'v21-card v21-tense'); box.id = 'v21-tense';
    /* tiến độ: {m: {tên thì: ngày làm nhuyễn}, b: {tên thì: điểm cao nhất}, n: {tên thì: số lần thử}} */
    var st = get('en_tense2', { m: {}, b: {}, n: {} }); ['m', 'b', 'n'].forEach(function (k) { if (!st[k]) st[k] = {}; });
    function curIdx() { var i = TENSES.findIndex(function (x) { return !st.m[x.en]; }); return i < 0 ? TENSES.length : i; }
    var cur = curIdx(); var view = Math.min(cur, TENSES.length - 1);
    var hd = h('div', 'v21-hd'); hd.appendChild(h('span', '', '📘')); var ht = h('div'); hd.appendChild(ht);
    var badge = h('em', 'v21-badge'); hd.appendChild(badge);
    var tog = h('button', 'v21-open', 'Mở ▾'); tog.type = 'button'; hd.appendChild(tog); box.appendChild(hd);
    var body = h('div', 'v21-body'); body.hidden = true; box.appendChild(body);
    function head() {
      var all = cur >= TENSES.length;
      ht.innerHTML = all ? '<b>Thì tiếng Anh: đã nhuyễn cả 12 thì 🏆</b><small>Bấm để ôn lại bất kỳ thì nào.</small>'
        : '<b>Thì đang học: ' + esc(TENSES[cur].en) + '</b><small>' + esc(TENSES[cur].vi) + ' · bài ' + (cur + 1) + '/12 · làm bài kiểm tra đúng ' + PASS + '/8 câu mới mở thì mới. Ví dụ toàn về AI, CLB và web của mình.</small>';
      badge.textContent = all ? '🏆 12/12' : '✅ ' + cur + '/12 thì';
    }
    head();
    tog.addEventListener('click', function () { body.hidden = !body.hidden; tog.textContent = body.hidden ? 'Mở ▾' : 'Đóng ▴'; if (!body.hidden) draw(); });
    function sec(title, html, cls) { return h('div', 'v21-sec' + (cls ? ' ' + cls : ''), '<b>' + title + '</b>' + html); }
    function draw() {
      body.innerHTML = '';
      /* lộ trình 12 thì */
      var road = h('div', 'v21-road');
      TENSES.forEach(function (t, i) {
        var done = !!st.m[t.en], open = i <= cur;
        var c = h('button', 'v21-step' + (done ? ' done' : '') + (i === view ? ' on' : '') + (open ? '' : ' lock'), (done ? '✅ ' : open ? '📖 ' : '🔒 ') + esc(t.vi));
        c.type = 'button'; c.title = open ? t.en : 'Làm nhuyễn thì trước đã nhé!';
        c.addEventListener('click', function () { if (!open) { var m = ML(); if (m) m.tease('Từ từ! Làm nhuyễn thì “' + TENSES[cur].vi + '” trước đã rồi mới mở thì này.'); return; } view = i; draw(); });
        road.appendChild(c);
      });
      body.appendChild(road);
      var tz = TENSES[view];
      body.appendChild(h('div', 'v21-hook', '<small>' + esc(tz.en) + ' · ' + esc(tz.vi) + '</small><b>🔑 ' + esc(tz.hook) + '</b>'));
      body.appendChild(sec('🎯 Dùng khi nào?', '<ul>' + tz.use.map(function (u) { return '<li>' + esc(u[0]) + '<br><i>' + esc(u[1]) + '</i></li>'; }).join('') + '</ul>'));
      body.appendChild(sec('🧩 Chia theo từng ngôi (I, He/She/It…)', '<div class="v21-tw"><table class="v21-tb"><tr><th>Dạng</th><th>Chủ ngữ</th><th>Công thức</th><th>Ví dụ</th></tr>' +
        tz.t.map(function (r) { return '<tr><td>' + esc(r[0]) + '</td><td>' + esc(r[1]) + '</td><td><code>' + esc(r[2]) + '</code></td><td>' + esc(r[3]) + '</td></tr>'; }).join('') + '</table></div>', 'v21-form'));
      body.appendChild(sec('✍️ Quy tắc cần nhớ', '<ul>' + tz.rule.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>'));
      body.appendChild(sec('💡 Mẹo nhớ của Mầm', tz.tip.map(function (x) { return '<p class="v21-tip">' + x + '</p>'; }).join(''), 'v21-tips'));
      body.appendChild(sec('🚫 Lỗi hay sai', '<ul>' + tz.trap.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>', 'v21-trap'));
      body.appendChild(sec('🔎 Dấu hiệu nhận biết', '<p>' + esc(tz.sig) + '</p>'));
      var exs = sec('🌱 Ví dụ ở CLB AI Trường T', '');
      tz.ex.forEach(function (e) { var r = h('div', 'v21-ex'); r.appendChild(spk(e[0])); r.appendChild(h('div', '', '<b>' + esc(e[0]) + '</b><span>' + esc(e[1]) + '</span>')); exs.appendChild(r); });
      body.appendChild(exs);
      var qz = h('div', 'v21-sec v21-quiz'); body.appendChild(qz);
      quizIntro(qz, tz);
    }
    function quizIntro(qz, tz) {
      var done = !!st.m[tz.en], best = st.b[tz.en];
      qz.innerHTML = '<b>🎯 Kiểm tra độ nhuyễn</b><p>8 câu xáo trộn, đúng từ <b>' + PASS + '/8</b> là nhuyễn' + (done ? ' – bạn đã nhuyễn thì này rồi, làm lại để ôn nhé.' : ' → mở luôn thì tiếp theo (không phải chờ đến mai).') + (best != null ? ' Điểm cao nhất: <b>' + best + '/8</b>.' : '') + '</p>';
      var go = h('button', 'v21-btn good', done ? '🔁 Ôn lại bằng bài kiểm tra' : '🚀 Bắt đầu kiểm tra'); go.type = 'button';
      go.addEventListener('click', function () { runQuiz(qz, tz); }); qz.appendChild(go);
    }
    function runQuiz(qz, tz) {
      var qs = shuffle(tz.q), k = 0, ok = 0, wrong = [];
      function one() {
        var q = qs[k]; qz.innerHTML = '';
        qz.appendChild(h('div', 'v21-qbar', '<b>Câu ' + (k + 1) + '/8</b><span>✅ ' + ok + '</span><i style="width:' + (k / 8 * 100) + '%"></i>'));
        qz.appendChild(h('p', 'v21-qt', esc(q[0])));
        var opts = h('div', 'v21-row'), why = h('div', 'v21-why'); var order = shuffle([0, 1, 2]);
        order.forEach(function (j) {
          var b = h('button', 'v21-btn', esc(q[1][j])); b.type = 'button'; b.dataset.j = j;
          b.addEventListener('click', function () {
            if (opts.dataset.done) return; opts.dataset.done = 1; var good = j === q[2]; if (good) ok++; else wrong.push(q);
            b.classList.add(good ? 'ok' : 'bad');
            if (!good) Array.prototype.forEach.call(opts.children, function (x) { if (+x.dataset.j === q[2]) x.classList.add('ok'); });
            why.innerHTML = (good ? '✅ ' : '❌ Đáp án: <b>' + esc(q[1][q[2]]) + '</b> – ') + esc(q[3]);
            var m = ML(); if (m) m.quick(good);
            var nx = h('button', 'v21-btn good', k < 7 ? 'Câu tiếp →' : 'Xem kết quả'); nx.type = 'button';
            var tmr = setTimeout(next, good ? 1600 : 4200);
            nx.addEventListener('click', function () { clearTimeout(tmr); next(); }); why.appendChild(nx);
          });
          opts.appendChild(b);
        });
        qz.appendChild(opts); qz.appendChild(why);
      }
      var moved = false;
      function next() { if (moved) return; moved = true; k++; if (k < 8) { moved = false; one(); } else fin(); }
      function fin() {
        st.n[tz.en] = (st.n[tz.en] || 0) + 1; st.b[tz.en] = Math.max(st.b[tz.en] || 0, ok);
        var pass = ok >= PASS, first = pass && !st.m[tz.en]; if (pass && !st.m[tz.en]) st.m[tz.en] = today();
        put('en_tense2', st); cur = curIdx(); head();
        var m = ML();
        qz.innerHTML = '<b>' + (pass ? '🎉 Nhuyễn rồi! ' : '😤 Chưa nhuyễn! ') + ok + '/8 câu</b>';
        if (pass) { qz.appendChild(h('p', '', first ? 'Thì “' + esc(tz.vi) + '” đã vào túi. ' + (cur < TENSES.length ? 'Thì mới đã mở: <b>' + esc(TENSES[cur].en) + '</b>.' : 'Bạn đã nhuyễn cả 12 thì! 🏆') : 'Ôn lại vẫn chắc tay lắm!')); if (m) m.praise(ok === 8 ? 'Tám trên tám! Thì này thuộc về bạn rồi!' : 'Qua rồi! Nhuyễn thì này rồi đấy.'); }
        else { qz.appendChild(h('p', '', 'Cần đúng ít nhất ' + PASS + '/8. Đọc lại <b>💡 Mẹo nhớ</b> và <b>🚫 Lỗi hay sai</b> ở trên rồi làm lại nhé. Mầm đếm đấy!')); if (m) m.tease(ok <= 4 ? 'Mới ' + ok + ' câu?! Đọc lại mẹo ngay, đừng có đoán mò!' : 'Suýt thôi, ' + ok + ' câu. Chưa nhuyễn thì chưa qua bài đâu nhé!', '😤'); }
        if (wrong.length) qz.appendChild(h('div', 'v21-wl', '<b>Câu sai cần xem lại:</b><ul>' + wrong.map(function (q) { return '<li>' + esc(q[0].replace('___', '[' + q[1][q[2]] + ']')) + ' – <i>' + esc(q[3]) + '</i></li>'; }).join('') + '</ul>'));
        var row = h('div', 'v21-row');
        var again = h('button', 'v21-btn', '🔁 Làm lại'); again.type = 'button'; again.addEventListener('click', function () { runQuiz(qz, tz); }); row.appendChild(again);
        if (pass && cur < TENSES.length) { var nt = h('button', 'v21-btn good', '➡️ Học thì mới: ' + TENSES[cur].vi); nt.type = 'button'; nt.addEventListener('click', function () { view = cur; draw(); box.scrollIntoView({ behavior: 'smooth', block: 'start' }); }); row.appendChild(nt); }
        qz.appendChild(row);
      }
      one();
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
    '.v21-learned{display:flex;flex-wrap:wrap;gap:6px;align-items:center}.v21-chip{border:2px solid #d8ecff;background:#f0f7ff;border-radius:99px;padding:4px 10px;font:inherit;font-size:13px;font-weight:800;cursor:pointer;color:#1f5fb0}',
    '.v21-road{display:flex;flex-wrap:wrap;gap:6px}.v21-step{border:2px solid #e1dbff;background:#fff;border-radius:99px;padding:5px 10px;font:inherit;font-size:12.5px;font-weight:800;color:#2a1f7a;cursor:pointer}.v21-step.done{background:#e3f9ee;border-color:#9fe3c6;color:#0e6b4c}.v21-step.on{outline:3px solid #7b5cff;outline-offset:1px}.v21-step.lock{opacity:.55;cursor:not-allowed}',
    '.v21-hook{background:linear-gradient(135deg,#fff3d6,#ffe1ec);border-radius:14px;padding:10px 12px}.v21-hook small{display:block;color:#7a5a20;font-weight:800}.v21-hook b{font-size:16.5px;color:#2a1f7a}',
    '.v21-sec i{color:#5b6380}.v21-tw{overflow-x:auto}.v21-tb{width:100%;border-collapse:collapse;font-size:13.5px;min-width:520px}.v21-tb th{background:#ece7ff;color:#2a1f7a;text-align:left;padding:6px 8px}.v21-tb td{border-top:1px solid #ece7ff;padding:6px 8px;vertical-align:top;background:#fff}.v21-tb code{display:inline;margin:0;padding:0;background:none;font-size:13.5px}',
    '.v21-tips .v21-tip{background:#fffbe8;border-left:4px solid #ffc83d;border-radius:10px;padding:8px 10px;margin:6px 0;color:#3a3f66}.v21-trap{background:#fff1f3}.v21-trap li{margin:3px 0}',
    '.v21-quiz{background:#eef6ff}.v21-qbar{display:flex;justify-content:space-between;position:relative;padding-bottom:8px;margin-bottom:6px}.v21-qbar i{position:absolute;left:0;bottom:0;height:5px;border-radius:9px;background:linear-gradient(90deg,#1fb488,#7b5cff);transition:width .3s}',
    '.v21-qt{font-weight:900;font-size:16px;color:#2b2f55;margin:6px 0 10px!important}.v21-why{margin-top:10px;display:grid;gap:8px;color:#3a3f66;font-weight:700}.v21-why .v21-btn{justify-self:start}.v21-wl{margin-top:8px;font-size:14px}.v21-wl ul{margin:4px 0;padding-left:20px}'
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
