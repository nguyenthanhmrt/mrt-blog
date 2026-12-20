export const CATEGORIES = [
  { id: 'all', label: 'Tất cả' },
  { id: 'meetings', label: 'Họp nhanh' },
  { id: 'email', label: 'Email & Chat' },
  { id: 'social', label: 'Giao tiếp' },
  { id: 'boundaries', label: 'Khéo từ chối' },
  { id: 'tech', label: 'IT & Tech' },
  { id: 'sales', label: 'Sales & Đối tác' },
  { id: 'mgmt', label: 'Quản lý & HR' },
  { id: 'travel', label: 'Công tác & Bay' }
];

export const CATEGORY_MAP = Object.fromEntries(CATEGORIES.map(c => [c.id, c.label]));

export const BUILTIN_PHRASES = [
  // === HỌP NHANH (MEETINGS) ===
  {
    id: 'm1',
    category: 'meetings',
    en: "Let's circle back to this after the call.",
    ipa: "/ˈsɜːrkl bæk/",
    vi: "Để mình quay lại bàn kỹ phần này sau cuộc gọi nhé.",
    keyChunk: "circle back",
    chunkVi: "quay lại trao đổi tiếp sau",
    avoid: "Let's return back to this problem later.",
    tip: "Cực hữu ích khi cuộc họp bị lan man và bạn cần chốt gọn để đúng giờ.",
    scenario: "Cuộc họp sắp hết giờ nhưng một vấn đề nhỏ đang bị bàn quá sâu. Bạn muốn gác lại xử lý sau.",
    distractors: [
      "Let's return back this thing after talking.",
      "Please stop talking about this right now.",
      "We go back to this topic next time."
    ]
  },
  {
    id: 'm2',
    category: 'meetings',
    en: "Just to make sure we're on the same page.",
    ipa: "/ɒn ðə seɪm peɪdʒ/",
    vi: "Mình nhắc lại nhanh để chắc chắn cả hai hiểu thống nhất nhé.",
    keyChunk: "on the same page",
    chunkVi: "hiểu giống nhau, thống nhất quan điểm",
    avoid: "Just to be sure we think the same.",
    tip: "Dùng trước khi tóm tắt lại đầu việc ở cuối buổi họp.",
    scenario: "Trước khi kết thúc buổi họp, bạn muốn chốt lại ngắn gọn để tránh hiểu nhầm giữa các bên.",
    distractors: [
      "Just to check if our minds are equal.",
      "Make sure we read the same paper.",
      "I want to verify you understand me."
    ]
  },
  {
    id: 'm3',
    category: 'meetings',
    en: "Could you walk us through the timeline?",
    ipa: "/wɔːk ʌs θruː/",
    vi: "Bạn đi lướt qua giúp cả nhóm tiến độ dự án được không?",
    keyChunk: "walk us through",
    chunkVi: "giải thích/dẫn dắt từng bước",
    avoid: "Can you explain step by step the timeline?",
    tip: "Tự nhiên hơn 'explain' rất nhiều khi nhờ đồng nghiệp trình bày slide hoặc kế hoạch.",
    scenario: "Bạn muốn nhờ trưởng nhóm trình bày nhanh các mốc thời gian của dự án cho mọi người nắm.",
    distractors: [
      "Can you go with us in the timeline?",
      "Please read out the schedule from start to end.",
      "Tell us all details about the time plan."
    ]
  },
  {
    id: 'm4',
    category: 'meetings',
    en: "Sorry, you're cutting out a bit. Could you repeat that?",
    ipa: "/ˈkʌtɪŋ aʊt/",
    vi: "Xin lỗi, mạng bên bạn hơi bị giật tiếng. Bạn nhắc lại giúp mình nhé?",
    keyChunk: "cutting out",
    chunkVi: "bị đứt tiếng, chập chờn khi gọi online",
    avoid: "Sorry, your voice is broken and disconnected.",
    tip: "Câu cứu nguy mỗi khi họp Zoom/Teams mà mạng chập chờn.",
    scenario: "Đang họp online thì tiếng của đối tác bị ngắt quãng, bạn không nghe rõ câu vừa rồi.",
    distractors: [
      "Sorry, your sound is cut off from the line.",
      "Excuse me, the wifi makes your voice broken.",
      "I cannot listen clearly, talk again please."
    ]
  },
  {
    id: 'm5',
    category: 'meetings',
    en: "Let's take this offline so we don't hold everyone up.",
    ipa: "/teɪk ðɪs ˌɒfˈlaɪn/",
    vi: "Hai mình bàn riêng phần này sau để khỏi làm mất thời gian cả nhóm nhé.",
    keyChunk: "take this offline",
    chunkVi: "bàn riêng ngoài cuộc họp chung",
    avoid: "Let's discuss this secretly outside the meeting.",
    tip: "'Take it offline' không có nghĩa là tắt mạng, mà là tách ra bàn riêng giữa những người liên quan.",
    scenario: "Bạn và một đồng nghiệp đang tranh luận chi tiết kỹ thuật không liên quan đến phần lớn người dự họp.",
    distractors: [
      "Let's close internet and talk later.",
      "We should talk privately because others are bored.",
      "Don't say this here, message me outside."
    ]
  },
  {
    id: 'm6',
    category: 'meetings',
    en: "I'll take the lead on that and update you by Friday.",
    ipa: "/teɪk ðə liːd/",
    vi: "Để mình đứng ra phụ trách phần đó rồi báo lại bạn trước thứ Sáu.",
    keyChunk: "take the lead",
    chunkVi: "chủ động đứng ra phụ trách chính",
    avoid: "I will be the leader to do that job.",
    tip: "Thể hiện sự chủ động và chuyên nghiệp cao khi nhận việc trước sếp.",
    scenario: "Có một đầu việc quan trọng chưa ai nhận, bạn muốn xung phong phụ trách chính và hẹn ngày báo cáo.",
    distractors: [
      "I will become the boss of that task until Friday.",
      "Let me control this work and report on Friday.",
      "I am going to do all of that by myself."
    ]
  },
  {
    id: 'm7',
    category: 'meetings',
    en: "Quick heads-up: I have a hard stop at 4.",
    ipa: "/hɑːrd stɒp/",
    vi: "Báo trước nhẹ là đúng 4 giờ mình phải rời cuộc họp nhé.",
    keyChunk: "hard stop",
    chunkVi: "mốc giờ cố định buộc phải kết thúc",
    avoid: "Notice: I must stop hardly at 4 o'clock.",
    tip: "Nói ngay đầu cuộc họp để mọi người canh giờ, không bị khó xử khi phải rời sớm.",
    scenario: "Bạn có lịch họp khác lúc 4 giờ và muốn báo khéo ngay đầu buổi để mọi người biết trước.",
    distractors: [
      "I have a strict ending time at 4 PM.",
      "Warning: I will quit the call when it is 4.",
      "Please finish before 4 because I am very busy."
    ]
  },

  // === EMAIL & CHAT CÔNG VIỆC (EMAIL) ===
  {
    id: 'e1',
    category: 'email',
    en: "Just looping you in on the latest update.",
    ipa: "/ˈluːpɪŋ juː ɪn/",
    vi: "Mình kéo bạn vào chuỗi tin này để nắm cập nhật mới nhất nhé.",
    keyChunk: "looping you in",
    chunkVi: "CC / thêm ai đó vào luồng trao đổi",
    avoid: "I just add you inside this email circle.",
    tip: "Dùng khi CC sếp hoặc thêm đồng nghiệp vào email/nhóm chat đang chạy.",
    scenario: "Bạn vừa CC thêm một đồng nghiệp vào chuỗi email để họ cập nhật tình hình mới nhất.",
    distractors: [
      "I am putting you into the email group now.",
      "Just circling you inside the new news.",
      "Please read below because I added your mail."
    ]
  },
  {
    id: 'e2',
    category: 'email',
    en: "Just a quick nudge on the proposal I sent over.",
    ipa: "/kwɪk nʌdʒ/",
    vi: "Mình nhắn nhắc nhẹ về bản đề xuất hôm trước mình gửi nhé.",
    keyChunk: "quick nudge",
    chunkVi: "nhắc nhẹ nhàng, không gây áp lực",
    avoid: "I remind you fast about the file I sent.",
    tip: "Nhẹ nhàng và lịch sự hơn nhiều so với 'Gentle reminder' vốn nghe hơi cứng.",
    scenario: "Bạn gửi file đề xuất 2 ngày rồi mà đối tác chưa trả lời, muốn nhắn nhắc lại thật khéo.",
    distractors: [
      "Why haven't you replied to my proposal yet?",
      "This is a fast warning about my document.",
      "I push you slightly to see my sent file."
    ]
  },
  {
    id: 'e3',
    category: 'email',
    en: "No rush on this — whenever you get a chance.",
    ipa: "/noʊ rʌʃ/",
    vi: "Việc này không gấp đâu — lúc nào bạn tiện tay xem cũng được.",
    keyChunk: "No rush",
    chunkVi: "không gấp, cứ thong thả",
    avoid: "Don't hurry on this, do when you have time.",
    tip: "Ghi điểm tinh tế tuyệt đối khi nhờ đồng nghiệp đang bận làm việc không khẩn cấp.",
    scenario: "Bạn gửi một tài liệu tham khảo cho đồng nghiệp và muốn nhấn mạnh họ không cần xem gấp.",
    distractors: [
      "No running needed — do it at free time.",
      "You can be slow with this task.",
      "Don't fast, check it whenever possible."
    ]
  },
  {
    id: 'e4',
    category: 'email',
    en: "Could you sign off on this by end of day?",
    ipa: "/saɪn ɒf ɒn/",
    vi: "Bạn duyệt chốt giúp mình phần này trong hôm nay được không?",
    keyChunk: "sign off on",
    chunkVi: "phê duyệt, chốt chính thức",
    avoid: "Can you sign your name to approve this today?",
    tip: "'End of day' (EOD) là chuẩn giờ hành chính, nghe chuyên nghiệp hơn 'before tonight'.",
    scenario: "Bạn cần sếp phê duyệt bản thiết kế trước khi hết giờ làm việc hôm nay.",
    distractors: [
      "Could you write signature on this before dark?",
      "Please say yes to this work before evening.",
      "Can you finish signing out this file today?"
    ]
  },
  {
    id: 'e5',
    category: 'email',
    en: "Thanks for the quick turnaround on this!",
    ipa: "/ˈtɜːrnəraʊnd/",
    vi: "Cảm ơn bạn đã xử lý và gửi lại cực nhanh nhé!",
    keyChunk: "quick turnaround",
    chunkVi: "tốc độ xử lý & phản hồi nhanh",
    avoid: "Thank you for returning the work so fast!",
    tip: "Câu khen cực kỳ tự nhiên khi đồng nghiệp giao file sớm hoặc sửa gấp cho bạn.",
    scenario: "Đồng nghiệp vừa sửa xong gấp báo cáo chỉ sau 30 phút và gửi lại cho bạn.",
    distractors: [
      "Thanks for turning around very quickly!",
      "Thank you for fast speed back on this!",
      "Appreciated your short time working!"
    ]
  },
  {
    id: 'e6',
    category: 'email',
    en: "Let me double-check and get back to you shortly.",
    ipa: "/ˈdʌbl tʃek/",
    vi: "Để mình kiểm tra lại kỹ rồi phản hồi bạn ngay nhé.",
    keyChunk: "get back to you",
    chunkVi: "liên hệ / trả lời lại sau",
    avoid: "Let me check two times and reply you soon.",
    tip: "Cực tiện để phản hồi ngay trên Slack/Zalo công việc, giúp người hỏi yên tâm là bạn đã nhận tin.",
    scenario: "Khách hàng hỏi một con số bạn chưa nhớ chính xác, bạn muốn báo họ chờ vài phút để kiểm tra lại.",
    distractors: [
      "Wait me to check twice and return you fast.",
      "Let me see again and answer you in short time.",
      "I will look back the data and tell you shortly."
    ]
  },
  {
    id: 'e7',
    category: 'email',
    en: "I've attached the deck for your reference.",
    ipa: "/fɔːr jʊr ˈrefrəns/",
    vi: "Mình có đính kèm bộ slide để bạn tiện tham khảo nhé.",
    keyChunk: "for your reference",
    chunkVi: "để bạn tiện tham khảo",
    avoid: "I send together the slides for you to look.",
    tip: "Trong môi trường công sở quốc tế, 'deck' được dùng phổ biến thay cho 'PowerPoint slides'.",
    scenario: "Bạn gửi email đính kèm file thuyết trình để đối tác xem qua trước buổi gặp.",
    distractors: [
      "I put the slide file inside for your looking.",
      "Attached is the presentation for you referencing.",
      "Here is the paper deck so you can see."
    ]
  },

  // === GIAO TIẾP & CÀ PHÊ (SOCIAL) ===
  {
    id: 's1',
    category: 'social',
    en: "It's been one of those weeks, hasn't it?",
    ipa: "/wʌn əv ðoʊz wiːks/",
    vi: "Tuần này quay cuồng thật sự, đúng không?",
    keyChunk: "one of those weeks",
    chunkVi: "một tuần cực kỳ bận rộn/xoay như chong chóng",
    avoid: "This week is very tired and busy, right?",
    tip: "Câu mở lời đồng cảm cực tự nhiên khi gặp đồng nghiệp hay đối tác chiều thứ Năm, thứ Sáu.",
    scenario: "Chiều thứ Sáu gặp đối tác ở sảnh cà phê, cả hai đều trải qua một tuần làm việc căng thẳng.",
    distractors: [
      "This week has so many works, isn't it?",
      "We are having a very hard working week.",
      "It is a busy week like other busy weeks."
    ]
  },
  {
    id: 's2',
    category: 'social',
    en: "How's your week shaping up so far?",
    ipa: "/ˈʃeɪpɪŋ ʌp/",
    vi: "Tuần này của bạn tới giờ diễn ra sao rồi?",
    keyChunk: "shaping up",
    chunkVi: "đang tiến triển / diễn ra như thế nào",
    avoid: "How is your week looking until now?",
    tip: "Thay thế hoàn hảo cho câu 'How are you?' quá nhàm chán khi hỏi thăm giữa tuần.",
    scenario: "Gặp đồng nghiệp nước ngoài vào sáng thứ Tư, bạn muốn hỏi thăm công việc tuần này một cách tự nhiên.",
    distractors: [
      "How does your week make shape right now?",
      "Are you fine with your week until today?",
      "What is happening to your week so far?"
    ]
  },
  {
    id: 's3',
    category: 'social',
    en: "Let's grab a quick coffee when you're free.",
    ipa: "/ɡræb ə kwɪk ˈkɒfi/",
    vi: "Hôm nào rảnh rỗi hai mình đi làm ly cà phê nhanh nhé.",
    keyChunk: "grab a quick coffee",
    chunkVi: "đi uống cà phê nhanh",
    avoid: "Let's go drink a fast coffee when you have free time.",
    tip: "Động từ 'grab' tạo cảm giác nhẹ nhàng, không câu nệ — phù hợp với lịch trình bận rộn.",
    scenario: "Bạn muốn rủ một người bạn cùng ngành gặp uống cà phê khoảng 20 phút lúc nào tiện.",
    distractors: [
      "Let's catch a short coffee when you are empty.",
      "We should go to cafe quickly on your free day.",
      "Want to take a fast cup of coffee later?"
    ]
  },
  {
    id: 's4',
    category: 'social',
    en: "Sorry I'm running a few minutes behind.",
    ipa: "/ˈrʌnɪŋ bɪˈhaɪnd/",
    vi: "Xin lỗi nhé, mình đang bị trễ mất vài phút.",
    keyChunk: "running behind",
    chunkVi: "bị trễ lịch trình",
    avoid: "Sorry I am going late a little minutes.",
    tip: "Nghe chuyên nghiệp và bớt nặng nề hơn câu 'I am late'.",
    scenario: "Bạn bị kẹt xe trên đường tới quán hẹn đối tác và nhắn báo sẽ tới muộn khoảng 5 phút.",
    distractors: [
      "Sorry I walk behind the time a few minutes.",
      "I am late for our meeting because of slow road.",
      "Excuse me, I run slowly than the schedule."
    ]
  },
  {
    id: 's5',
    category: 'social',
    en: "I'm glad we finally got to catch up.",
    ipa: "/kætʃ ʌp/",
    vi: "Mừng quá cuối cùng hai mình cũng có dịp ngồi hàn huyên lại.",
    keyChunk: "catch up",
    chunkVi: "gặp lại hỏi thăm, cập nhật tình hình nhau",
    avoid: "I'm happy we can finally meet and update news.",
    tip: "Dùng cuối buổi cà phê hoặc gọi điện với đồng nghiệp cũ, bạn bè lâu ngày chưa gặp.",
    scenario: "Kết thúc buổi ăn trưa với một đồng nghiệp cũ sau nửa năm chưa gặp lại.",
    distractors: [
      "I am happy we finally caught together.",
      "Good that we met to update each other's life.",
      "I feel glad to see your news today."
    ]
  },
  {
    id: 's6',
    category: 'social',
    en: "I'll let you get back to your day.",
    ipa: "/ɡet bæk tuː jʊr deɪ/",
    vi: "Thôi mình không làm phiền nữa, để bạn quay lại công việc nhé.",
    keyChunk: "get back to your day",
    chunkVi: "quay lại tiếp tục công việc trong ngày",
    avoid: "I stop talking so you can continue working.",
    tip: "Câu kết thúc cuộc trò chuyện cực kỳ lịch thiệp và tôn trọng thời gian của người đối diện.",
    scenario: "Trò chuyện bên lề xong, bạn muốn khéo léo kết thúc để cả hai quay lại làm việc.",
    distractors: [
      "I leave you now to do your daily works.",
      "Let's end our talk and go back to desk.",
      "I allow you to return to your busy day."
    ]
  },
  {
    id: 's7',
    category: 'social',
    en: "Sounds like a plan — see you then!",
    ipa: "/saʊndz laɪk ə plæn/",
    vi: "Chốt vậy nhé — hẹn gặp bạn lúc đó!",
    keyChunk: "Sounds like a plan",
    chunkVi: "nghe hợp lý đấy, chốt kèo nhé",
    avoid: "That hears like a good plan, see you!",
    tip: "Câu chốt lịch gặp hoặc đề xuất ngắn gọn, tràn đầy năng lượng tích cực.",
    scenario: "Đồng nghiệp đề xuất 12 giờ trưa đi ăn ở quán gần công ty, bạn hoàn toàn đồng ý.",
    distractors: [
      "It listens like a plan — meet you later!",
      "Okay I confirm your plan — goodbye!",
      "That is a very planned idea — see you!"
    ]
  },

  // === KHÉO TỪ CHỐI & GIỮ RANH GIỚI (BOUNDARIES) ===
  {
    id: 'b1',
    category: 'boundaries',
    en: "I'm at full capacity right now, so I'll have to pass.",
    ipa: "/æt fʊl kəˈpæsəti/",
    vi: "Hiện tại mình đang kín lịch hết công suất rồi, đành xin khất lần này nhé.",
    keyChunk: "at full capacity",
    chunkVi: "đang kín việc hết công suất",
    avoid: "My work is full 100%, so I refuse it.",
    tip: "Từ chối nhận thêm việc dựa trên tải công việc thực tế thay vì cảm tính.",
    scenario: "Một nhóm khác nhờ bạn hỗ trợ thêm dự án phụ nhưng bạn đang quá tải công việc chính.",
    distractors: [
      "I am full of work now so I must say no.",
      "My schedule has no more space, please ask others.",
      "I am too tired and busy to accept this."
    ]
  },
  {
    id: 'b2',
    category: 'boundaries',
    en: "Can we push this to tomorrow afternoon?",
    ipa: "/pʊʃ ðɪs tuː/",
    vi: "Mình dời việc này sang chiều mai được không?",
    keyChunk: "push this to",
    chunkVi: "dời lịch sang một mốc sau",
    avoid: "Can we move slowly this meeting to tomorrow?",
    tip: "Ngắn gọn, trực diện và đưa ra luôn mốc thời gian thay thế cụ thể.",
    scenario: "Hôm nay phát sinh việc gấp, bạn muốn xin dời buổi trao đổi sang chiều mai.",
    distractors: [
      "Can we delay this event into tomorrow afternoon?",
      "Let's throw this meeting to next day afternoon.",
      "Could we change the time to tomorrow because I'm busy?"
    ]
  },
  {
    id: 'b3',
    category: 'boundaries',
    en: "I'd love to help, but my plate is pretty full this week.",
    ipa: "/maɪ pleɪt ɪz ˈprɪti fʊl/",
    vi: "Mình rất muốn phụ bạn, nhưng tuần này đầu việc của mình kín quá rồi.",
    keyChunk: "my plate is pretty full",
    chunkVi: "đang ngập đầu trong công việc",
    avoid: "I want to help, but my dish has many tasks.",
    tip: "Mở đầu bằng thiện chí ('I'd love to help') giúp lời từ chối êm tai hơn rất nhiều.",
    scenario: "Đồng nghiệp thân nhờ bạn rà soát giúp một báo cáo dài nhưng tuần này bạn không thể xoay xở kịp.",
    distractors: [
      "I like to help, but my table is full of work.",
      "Sorry I cannot help because I have too much job.",
      "I would help you if I was not so busy."
    ]
  },
  {
    id: 'b4',
    category: 'boundaries',
    en: "Which one should I prioritize first?",
    ipa: "/praɪˈɒrətaɪz/",
    vi: "Trong các việc này mình nên ưu tiên xử lý cái nào trước ạ?",
    keyChunk: "prioritize first",
    chunkVi: "đặt làm ưu tiên hàng đầu",
    avoid: "Which work is more important to do number one?",
    tip: "Khi sếp giao thêm việc gấp, câu này giúp bạn không bị ôm đồm mà vẫn giữ thái độ hợp tác.",
    scenario: "Sếp vừa giao thêm một việc gấp trong khi bạn đang làm báo cáo quan trọng khác. Bạn muốn hỏi thứ tự ưu tiên.",
    distractors: [
      "Which task should I make number one?",
      "Tell me which job I must finish before the other.",
      "I cannot do both, choose one for me please."
    ]
  },
  {
    id: 'b5',
    category: 'boundaries',
    en: "Let me check my calendar and confirm shortly.",
    ipa: "/tʃek maɪ ˈkælɪndər/",
    vi: "Để mình xem lại lịch rồi báo chốt với bạn ngay nhé.",
    keyChunk: "check my calendar",
    chunkVi: "kiểm tra lại lịch trình",
    avoid: "Let me see my schedule book and tell you.",
    tip: "Giúp bạn có thêm thời gian suy nghĩ trước khi đồng ý nhận lời hẹn hay đầu việc mới.",
    scenario: "Ai đó mời bạn tham gia một buổi họp đột xuất vào ngày mai, bạn cần kiểm tra lại lịch trước khi nhận lời.",
    distractors: [
      "Wait me look at my timetable and reply.",
      "Let me inspect my agenda and say yes soon.",
      "I need to check if my day is empty first."
    ]
  },
  {
    id: 'b6',
    category: 'boundaries',
    en: "I'm stepping away for an hour, but I'll reply once I'm back.",
    ipa: "/ˈstepɪŋ əˈweɪ/",
    vi: "Mình rời máy khoảng một tiếng nhé, quay lại mình nhắn ngay.",
    keyChunk: "stepping away",
    chunkVi: "tạm rời máy / tạm vắng mặt một lát",
    avoid: "I am going far from my laptop for one hour.",
    tip: "Đặt trạng thái hoặc nhắn nhóm chat khi đi ăn trưa/đi gặp khách để đồng nghiệp chủ động.",
    scenario: "Bạn chuẩn bị đi ra ngoài 1 tiếng và muốn báo nhanh cho nhóm chat biết để họ khỏi chờ phản hồi ngay.",
    distractors: [
      "I walk out of my desk for one hour now.",
      "I am leaving the computer, wait me back.",
      "Going offline one hour, don't text me yet."
    ]
  },
  {
    id: 'b7',
    category: 'boundaries',
    en: "That's a bit outside my scope, but I can point you to the right person.",
    ipa: "/ˌaʊtˈsaɪd maɪ skoʊp/",
    vi: "Phần này hơi nằm ngoài mảng của mình, nhưng để mình chỉ đúng người hỗ trợ bạn nhé.",
    keyChunk: "outside my scope",
    chunkVi: "nằm ngoài phạm vi phụ trách",
    avoid: "That is not my responsibility, ask someone else.",
    tip: "Từ chối việc trái chuyên môn một cách cực kỳ chuyên nghiệp bằng cách đưa ra hướng giải quyết.",
    scenario: "Một phòng ban khác gửi yêu cầu không thuộc trách nhiệm của bạn, bạn muốn từ chối lịch sự và giới thiệu đúng đầu mối.",
    distractors: [
      "That work is not my job, please find another person.",
      "It is out of my area, so I cannot touch it.",
      "This is wrong department, go ask the right team."
    ]
  },

  // === IT & TECH ===
  {
    id: 't1',
    category: 'tech',
    en: "I'm blocked on the API spec until backend signs off.",
    ipa: "/blɒkt ɒn ði ˌeɪpiːˈaɪ spek/",
    vi: "Mình đang bị vướng ở tài liệu API, chờ bên backend chốt đã.",
    keyChunk: "blocked on",
    chunkVi: "đang bị kẹt/chặn tiến độ ở khâu nào",
    avoid: "I am stopped because backend did not finish API.",
    tip: "Câu kinh điển trong buổi Daily Stand-up giúp báo rõ điểm nghẽn mà không đổ lỗi.",
    scenario: "Trong buổi họp stand-up sáng, bạn muốn báo mình chưa làm tiếp được vì đang chờ team backend chốt API.",
    distractors: [
      "I cannot work because backend is very slow.",
      "My coding is locked by the API paper.",
      "I stop working until backend gives me API."
    ]
  },
  {
    id: 't2',
    category: 'tech',
    en: "We should ship a hotfix first and refactor later.",
    ipa: "/ʃɪp ə ˈhɒtfɪks/",
    vi: "Mình nên đẩy bản vá lỗi gấp trước rồi tối ưu code sau.",
    keyChunk: "ship a hotfix",
    chunkVi: "phát hành bản vá khẩn cấp",
    avoid: "We should send a hot repair first and rewrite later.",
    tip: "Dùng khi sự cố production cần xử lý ngay thay vì tranh luận kiến trúc dài dòng.",
    scenario: "Hệ thống đang có lỗi ảnh hưởng khách hàng, bạn đề xuất vá lỗi ngay rồi dọn lại mã nguồn sau.",
    distractors: [
      "Let's transport a warm fix now and clean code later.",
      "We must send quick repair before making new code.",
      "Please fix fast and rebuild everything tomorrow."
    ]
  },
  {
    id: 't3',
    category: 'tech',
    en: "Can we reproduce this edge case on staging?",
    ipa: "/ˌriːprəˈduːs ðɪs edʒ keɪs/",
    vi: "Mình có tái hiện lại được lỗi hiếm gặp này trên môi trường staging không?",
    keyChunk: "reproduce this edge case",
    chunkVi: "tái hiện lại tình huống biên/hiếm gặp",
    avoid: "Can we make this corner error happen again on test server?",
    tip: "Hai từ 'reproduce' và 'edge case' cực kỳ chuẩn khi làm việc với QA/Dev nước ngoài.",
    scenario: "Khách báo một lỗi khá hiếm gặp, bạn hỏi QA xem có tạo lại được lỗi đó trên bản thử nghiệm không.",
    distractors: [
      "Can we copy this side bug on testing place?",
      "Let's create the rare problem again on staging.",
      "Could we replay the border issue in test?"
    ]
  },
  {
    id: 't4',
    category: 'tech',
    en: "Let's roll this out gradually to ten percent of users.",
    ipa: "/roʊl ðɪs aʊt ˈɡrædʒuəli/",
    vi: "Mình triển khai dần tính năng này cho 10% người dùng trước nhé.",
    keyChunk: "roll this out gradually",
    chunkVi: "triển khai từng bước/cuốn chiếu",
    avoid: "Let's open this feature slowly for 10% people.",
    tip: "'Roll out' là cụm chuẩn cho việc phát hành tính năng/sản phẩm mới.",
    scenario: "Chuẩn bị ra mắt tính năng lớn, bạn đề xuất mở thử cho 10% người dùng trước để giảm rủi ro.",
    distractors: [
      "Let's push this outside slowly to ten percent users.",
      "We should publish little by little to small people.",
      "Open this update carefully for 10% customers."
    ]
  },
  {
    id: 't5',
    category: 'tech',
    en: "There's a clear trade-off between speed and maintainability.",
    ipa: "/ˈtreɪd ɒf/",
    vi: "Có sự đánh đổi rõ ràng giữa tốc độ ra hàng và khả năng bảo trì về sau.",
    keyChunk: "clear trade-off",
    chunkVi: "sự đánh đổi rõ ràng giữa hai yếu tố",
    avoid: "We must exchange between fast speed and easy fixing.",
    tip: "Dùng khi giải thích quyết định kỹ thuật cho PM hoặc sếp không chuyên sâu code.",
    scenario: "PM thúc đẩy ra tính năng thật nhanh, bạn muốn giải thích rằng làm gấp sẽ khó bảo trì về sau.",
    distractors: [
      "There is a hard swap between quickness and keeping code.",
      "If we go fast, we lose the fixing ability later.",
      "Speed and maintenance are fighting each other clearly."
    ]
  },

  // === SALES & ĐỐI TÁC ===
  {
    id: 'sl1',
    category: 'sales',
    en: "What's the biggest pain point your team is facing right now?",
    ipa: "/ˈpeɪn pɔɪnt/",
    vi: "Điểm nghẽn lớn nhất mà đội ngũ bên bạn đang gặp phải hiện tại là gì?",
    keyChunk: "biggest pain point",
    chunkVi: "vấn đề nhức nhối/điểm đau lớn nhất của khách",
    avoid: "What is the hardest trouble your team hurts right now?",
    tip: "Câu hỏi mở chuẩn B2B Sales giúp khai thác đúng nhu cầu thật của khách hàng.",
    scenario: "Đầu buổi trao đổi với khách hàng tiềm năng, bạn muốn hỏi vấn đề khó khăn nhất họ cần giải quyết.",
    distractors: [
      "What is the most painful problem in your company?",
      "Tell me the biggest trouble making your team sad.",
      "Which bad thing is hurting your business now?"
    ]
  },
  {
    id: 'sl2',
    category: 'sales',
    en: "I can give you a ballpark figure before we finalize the quote.",
    ipa: "/ˈbɔːlpɑːrk ˈfɪɡjər/",
    vi: "Mình có thể báo con số ước lượng khoảng trước khi chốt báo giá chính thức.",
    keyChunk: "ballpark figure",
    chunkVi: "con số ước chừng, khoảng giá sơ bộ",
    avoid: "I can tell you a rough guess price before official paper.",
    tip: "'Ballpark figure' nghe cực kỳ chuyên nghiệp khi khách hỏi giá sớm trong buổi đầu.",
    scenario: "Khách hỏi gấp chi phí dự kiến ngay trong cuộc gọi đầu tiên, bạn muốn đưa ra mức giá áng chừng trước.",
    distractors: [
      "I can give you a playground number before real price.",
      "Let me guess an approximate money before the quote.",
      "Here is a random cost before we sign contract."
    ]
  },
  {
    id: 'sl3',
    category: 'sales',
    en: "Who else needs to be involved in the final sign-off?",
    ipa: "/ɪnˈvɒlvd ɪn ðə ˈfaɪnl saɪn ɒf/",
    vi: "Còn ai khác bên bạn cần tham gia vào bước duyệt chốt cuối cùng không?",
    keyChunk: "final sign-off",
    chunkVi: "phê duyệt chốt cuối cùng",
    avoid: "Who is the real boss that decides to buy this?",
    tip: "Cách hỏi cực kỳ lịch sự để xác định người ra quyết định (decision maker) mà không làm khách tự ái.",
    scenario: "Bạn muốn biết ngoài người đang trao đổi thì còn lãnh đạo nào bên khách hàng cần duyệt hợp đồng không.",
    distractors: [
      "Are you the boss or must you ask another manager?",
      "Who else has power to sign the final paper?",
      "Tell me all bosses who will check this deal."
    ]
  },
  {
    id: 'sl4',
    category: 'sales',
    en: "Let me tailor a quick demo around your exact workflow.",
    ipa: "/ˈteɪlər ə kwɪk ˈdemoʊ/",
    vi: "Để mình thiết kế riêng một bản demo ngắn sát đúng quy trình bên bạn nhé.",
    keyChunk: "tailor a quick demo",
    chunkVi: "tùy chỉnh bản demo riêng cho phù hợp",
    avoid: "Let me edit a fast show matching your working way.",
    tip: "Động từ 'tailor' tạo cảm giác dịch vụ được đo ni đóng giày cho riêng khách hàng.",
    scenario: "Sau khi nghe quy trình của khách, bạn muốn đề xuất chuẩn bị buổi demo ngắn sát với bài toán thực tế của họ.",
    distractors: [
      "Let me sew a fast demo for your work style.",
      "I will change the demo to fit your daily jobs.",
      "Wait me prepare a custom presentation of your steps."
    ]
  },
  {
    id: 'sl5',
    category: 'sales',
    en: "Would next Tuesday work to review the terms together?",
    ipa: "/rɪˈvjuː ðə tɜːrmz/",
    vi: "Thứ Ba tuần sau mình cùng rà lại các điều khoản hợp đồng có tiện không bạn?",
    keyChunk: "review the terms",
    chunkVi: "rà soát các điều khoản",
    avoid: "Is next Tuesday okay to check the contract rules?",
    tip: "Luôn đề xuất một mốc thời gian cụ thể ('next Tuesday') giúp tỷ lệ chốt lịch cao hơn hẳn.",
    scenario: "Bạn vừa gửi bản dự thảo hợp đồng và muốn chốt lịch cụ thể thứ Ba tuần sau để cùng khách xem lại.",
    distractors: [
      "Can next Tuesday happen for checking contract conditions?",
      "Let's meet Tuesday next week to read the rules.",
      "Are you free on Tuesday to verify the agreement?"
    ]
  },

  // === QUẢN LÝ & HR ===
  {
    id: 'hr1',
    category: 'mgmt',
    en: "How's your bandwidth looking for next sprint?",
    ipa: "/ˈbændwɪdθ/",
    vi: "Quỹ thời gian và sức tải của bạn cho đợt chạy việc tới thế nào?",
    keyChunk: "your bandwidth",
    chunkVi: "khả năng/quỹ thời gian tiếp nhận thêm việc",
    avoid: "How much free energy and time do you have next week?",
    tip: "Cách hỏi tinh tế của quản lý để kiểm tra nhân sự có bị quá tải không trước khi giao thêm việc.",
    scenario: "Trước khi phân bổ thêm đầu việc cho tuần tới, bạn muốn hỏi khéo xem nhân viên có còn đủ thời gian không.",
    distractors: [
      "How wide is your internet time for next sprint?",
      "Are you busy or free in the next working period?",
      "Do you have enough power to take more tasks?"
    ]
  },
  {
    id: 'hr2',
    category: 'mgmt',
    en: "Let's align on expectations before kicking off the project.",
    ipa: "/əˈlaɪn ɒn ˌekspekˈteɪʃnz/",
    vi: "Mình thống nhất rõ kỳ vọng của nhau trước khi khởi động dự án nhé.",
    keyChunk: "align on expectations",
    chunkVi: "thống nhất kỳ vọng hai bên",
    avoid: "Let's make straight what we hope before starting.",
    tip: "Tránh 80% xung đột công việc về sau bằng câu này ngay buổi kickoff.",
    scenario: "Trước khi bắt đầu một dự án mới, bạn muốn hai bên làm rõ mục tiêu và kết quả mong đợi ngay từ đầu.",
    distractors: [
      "Let's line up our hopes before opening the project.",
      "We must agree on what we want before starting.",
      "Make sure our targets stay in one straight line."
    ]
  },
  {
    id: 'hr3',
    category: 'mgmt',
    en: "I really appreciate the ownership you took on this release.",
    ipa: "/ˈoʊnərʃɪp/",
    vi: "Mình rất đánh giá cao tinh thần chủ động chịu trách nhiệm của bạn ở đợt ra mắt này.",
    keyChunk: "the ownership you took",
    chunkVi: "tinh thần làm chủ/chịu trách nhiệm đến cùng",
    avoid: "I like that you owned the work very well this time.",
    tip: "Lời khen cụ thể về 'ownership' trong buổi 1-on-1 có sức động viên mạnh hơn nhiều so với 'Good job'.",
    scenario: "Nhân viên vừa chủ động xử lý trọn vẹn một đợt ra mắt khó, bạn muốn khen ngợi cụ thể trong buổi 1-on-1.",
    distractors: [
      "Thank you for being the owner of this launch.",
      "I appreciate your responsibility buying on this release.",
      "Good job because you controlled everything yourself."
    ]
  },
  {
    id: 'hr4',
    category: 'mgmt',
    en: "What can I do to unblock you this week?",
    ipa: "/ʌnˈblɒk juː/",
    vi: "Tuần này mình có thể hỗ trợ tháo gỡ vướng mắc gì cho bạn không?",
    keyChunk: "unblock you",
    chunkVi: "gỡ nút thắt/hỗ trợ vượt điểm nghẽn",
    avoid: "How can I open the road for your stuck work?",
    tip: "Câu hỏi vàng của sếp hiện đại trong buổi họp 1-on-1 định kỳ.",
    scenario: "Trong buổi trao đổi riêng hàng tuần với nhân viên, bạn muốn hỏi xem họ cần mình hỗ trợ gỡ vướng gì không.",
    distractors: [
      "How can I remove blocks from your desk this week?",
      "Tell me what stops you so I fix it now.",
      "Do you have any stuck things for me to unlock?"
    ]
  },
  {
    id: 'hr5',
    category: 'mgmt',
    en: "Could you share a bit more context behind that decision?",
    ipa: "/ˈkɒntekst bɪˈhaɪnd/",
    vi: "Bạn chia sẻ thêm một chút bối cảnh đằng sau quyết định đó được không?",
    keyChunk: "context behind",
    chunkVi: "bối cảnh/lý do đằng sau",
    avoid: "Why did you make that strange decision?",
    tip: "Hỏi nhẹ nhàng, mang tính xây dựng thay vì hỏi 'Why...?' dễ gây cảm giác bị chất vấn.",
    scenario: "Bạn chưa đồng tình ngay với một đề xuất của đồng nghiệp và muốn nghe lý do đằng sau một cách tôn trọng.",
    distractors: [
      "Why do you think that decision is right?",
      "Give me the background story of your choice now.",
      "Explain why you decided like that please."
    ]
  },

  // === CÔNG TÁC & DU LỊCH ===
  {
    id: 'tr1',
    category: 'travel',
    en: "Could I request a late check-out if availability allows?",
    ipa: "/leɪt ˈtʃek aʊt/",
    vi: "Mình xin trả phòng muộn một chút nếu khách sạn còn phòng trống được không?",
    keyChunk: "late check-out",
    chunkVi: "trả phòng muộn",
    avoid: "Can I leave the room late if you have empty rooms?",
    tip: "Thêm 'if availability allows' khiến lễ tân khách sạn luôn thiện cảm và dễ hỗ trợ miễn phí.",
    scenario: "Chuyến bay công tác về vào buổi tối, bạn muốn hỏi lễ tân khách sạn xin trả phòng muộn hơn giờ quy định.",
    distractors: [
      "Could I check outside lately if possible?",
      "Please let me stay longer after morning check-out.",
      "I want to exit my hotel room late today."
    ]
  },
  {
    id: 'tr2',
    category: 'travel',
    en: "Could I get an itemized receipt for my expense report?",
    ipa: "/ˈaɪtəmaɪzd rɪˈsiːt/",
    vi: "Cho mình xin hóa đơn chi tiết từng mục để về thanh toán công tác phí nhé?",
    keyChunk: "itemized receipt",
    chunkVi: "hóa đơn kê chi tiết từng khoản",
    avoid: "Can you give me a detailed paper bill for my company?",
    tip: "Đi công tác nước ngoài cực cần câu này vì kế toán thường không duyệt hóa đơn chỉ ghi tổng tiền.",
    scenario: "Ăn tối tiếp khách hoặc thanh toán khách sạn khi đi công tác, bạn cần hóa đơn ghi rõ từng món để nộp kế toán.",
    distractors: [
      "Give me a list bill for my company money back.",
      "I need a full paper showing all prices I paid.",
      "Could you print a business invoice with items?"
    ]
  },
  {
    id: 'tr3',
    category: 'travel',
    en: "I have a tight connection — is there a faster lane?",
    ipa: "/taɪt kəˈnekʃn/",
    vi: "Mình có chuyến nối rất sát giờ — ở đây có làn ưu tiên nào nhanh hơn không?",
    keyChunk: "tight connection",
    chunkVi: "chuyến bay nối chuyến rất gấp/sát giờ",
    avoid: "My next airplane is very near time — any quick line?",
    tip: "Nói rõ với nhân viên an ninh sân bay hoặc tiếp viên để được hỗ trợ đi làn ưu tiên.",
    scenario: "Chuyến bay đầu bị trễ khiến bạn chỉ còn 35 phút để nối sang chuyến tiếp theo tại sân bay quốc tế.",
    distractors: [
      "My linking flight is very narrow — where is fast road?",
      "I am almost late for next plane, let me cut line.",
      "I have a short transfer — can I go quickly?"
    ]
  },
  {
    id: 'tr4',
    category: 'travel',
    en: "Do you have a quiet spot with reliable Wi-Fi for a quick call?",
    ipa: "/rɪˈlaɪəbl ˈwaɪfaɪ/",
    vi: "Ở đây có góc nào yên tĩnh, Wi-Fi ổn định để mình gọi cuộc họp nhanh không?",
    keyChunk: "reliable Wi-Fi",
    chunkVi: "mạng Wi-Fi ổn định, đáng tin cậy",
    avoid: "Do you have a silent corner with strong internet for calling?",
    tip: "Dùng ở khách sạn, lounge sân bay hoặc quán cà phê khi phải mở laptop họp gấp.",
    scenario: "Đang đi công tác thì có cuộc gọi đột xuất từ sếp, bạn hỏi lễ tân tìm chỗ ngồi yên tĩnh có mạng tốt.",
    distractors: [
      "Where is a no-noise seat with trustworthy internet?",
      "Can you show me quiet place to make internet phone?",
      "Is there a silent chair with good wifi signal?"
    ]
  },
  {
    id: 'tr5',
    category: 'travel',
    en: "Would you mind recommending a good local spot for dinner?",
    ipa: "/ˈloʊkl spɒt/",
    vi: "Bạn gợi ý giúp mình một quán ăn địa phương ngon cho bữa tối được không?",
    keyChunk: "good local spot",
    chunkVi: "quán ngon chuẩn dân bản địa",
    avoid: "Can you introduce a delicious native restaurant for dinner?",
    tip: "Cách hỏi thân thiện giúp bạn nhận được gợi ý quán xịn thay vì quán chuyên bán cho khách du lịch.",
    scenario: "Xong việc sớm ở thành phố mới, bạn muốn nhờ đồng nghiệp bản địa hoặc lễ tân chỉ một quán ăn tối ngon.",
    distractors: [
      "Please suggest a famous area restaurant tonight.",
      "Do you mind telling me a tasty citizen dinner place?",
      "Where do local people eat good food near here?"
    ]
  }
];
