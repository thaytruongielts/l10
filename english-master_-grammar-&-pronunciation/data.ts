import { LessonSection, Question, QuestionType } from './types';

export const lessons: LessonSection[] = [
  {
    id: 'pronunciation',
    title: '1. Phát âm và Trọng âm',
    points: [
      {
        title: 'Phát âm -s/es',
        content: [
          '/s/: Sau các âm vô thanh /p/, /t/, /k/, /f/, /θ/ ("Thời phong kiến phương tây").',
          '/z/: Sau các âm hữu thanh và nguyên âm (ví dụ: stays, plans).',
          '/ɪz/: Sau các âm /s/, /z/, /ʃ/, /ʒ/, /tʃ/, /dʒ/ (ví dụ: washes, changes).'
        ],
        examples: ['stops /s/', 'plays /z/', 'misses /ɪz/']
      },
      {
        title: "Phát âm 'th'",
        content: [
          'Hữu thanh /ð/: Dùng trong các liên từ và từ chỉ định (the, then, that, though).',
          'Vô thanh /θ/: Dùng trong hầu hết các từ khác (think, thin, thank).'
        ],
        examples: ['mother /ð/', 'birthday /θ/']
      },
      {
        title: 'Trọng âm (2 âm tiết)',
        content: [
          'Nhấn âm 1: Danh từ/Tính từ (ví dụ: simple, mental).',
          'Nhấn âm 2: Động từ (ví dụ: describe, reduce).'
        ],
        examples: []
      },
      {
        title: 'Trọng âm (Đuôi hậu tố)',
        content: [
          'Nhấn âm trước đuôi: -ic, -tion, -ity, -ial, -logy (historical, attraction).',
          'Nhấn âm 3 từ cuối lên: đuôi -y hoặc -ate.'
        ],
        examples: []
      }
    ]
  },
  {
    id: 'grammar',
    title: '2. Ngữ pháp & Từ loại',
    points: [
      {
        title: 'Thì & Dấu hiệu',
        content: ['Nhận biết dấu hiệu thời gian (ví dụ: last month → Quá khứ đơn).'],
        examples: []
      },
      {
        title: 'So sánh',
        content: ['Dùng more/less... than với tính từ dài.'],
        examples: ['more difficult than']
      },
      {
        title: 'Giới từ thời gian',
        content: [
          'At: Dịp lễ (at Christmas, at Tet).',
          'On: Ngày cụ thể (on December 25th, on Christmas Day).'
        ],
        examples: []
      },
      {
        title: 'Gerund (V-ing) & Modal Verbs',
        content: [
          'Sau avoid là V-ing (avoid drinking).',
          'Might: Diễn tả khả năng không chắc chắn (50/50).'
        ],
        examples: []
      }
    ]
  },
  {
    id: 'vocabulary',
    title: '3. Từ vựng và Cụm từ',
    points: [
      {
        title: 'Từ vựng chủ đề',
        content: [
          'Gia đình: extended family (gia đình mở rộng/nhiều thế hệ).',
          'Cụm từ: sports event (sự kiện thể thao), pursue interests (theo đuổi sở thích).'
        ],
        examples: []
      },
      {
        title: 'Phrasal Verbs & Idioms',
        content: [
          'cut down on (cắt giảm)',
          'turn in (đi ngủ/nộp bài)',
          'with butterflies in his stomach (bồn chồn, lo lắng)'
        ],
        examples: []
      }
    ]
  }
];

// Helper to create MCQs quickly
const mcq = (id: number, text: string, options: string[], correctIndex: number, explanation: string, section: string): Question => ({
  id: `q${id}`,
  number: id,
  text,
  type: QuestionType.MCQ,
  options,
  correctAnswer: options[correctIndex],
  explanation,
  section
});

export const questions: Question[] = [
  // I. Pronunciation & Stress
  mcq(1, "Chọn từ có phần gạch chân phát âm khác: A. watches, B. finishes, C. lives, D. goes", ["A", "B", "C", "D"], 2, "Phát âm -s là /z/ (sau âm hữu thanh /v/). Các câu còn lại là /ɪz/.", "I. Phát âm và Trọng âm"),
  mcq(2, "Chọn từ có phần gạch chân phát âm khác: A. placed, B. decided, C. stopped, D. asked", ["A", "B", "C", "D"], 1, "Phát âm -ed là /ɪd/ (sau âm /t/, /d/). Các câu còn lại là /t/.", "I. Phát âm và Trọng âm"),
  mcq(3, "Chọn từ có phần gạch chân phát âm khác: A. though, B. think, C. thin, D. thousand", ["A", "B", "C", "D"], 0, "Phát âm /ð/ (liên từ, hữu thanh). Các câu còn lại là /θ/ (vô thanh).", "I. Phát âm và Trọng âm"),
  mcq(4, "Chọn từ có phần gạch chân phát âm khác: A. animal, B. ancient, C. careful, D. carnival", ["A", "B", "C", "D"], 1, "Âm /eɪ/ (A dài). Các câu còn lại là âm /æ/.", "I. Phát âm và Trọng âm"),
  mcq(5, "Chọn từ có phần gạch chân phát âm khác: A. excellent, B. describe, C. mental, D. complete", ["A", "B", "C", "D"], 0, "Âm /e/. Các câu còn lại là âm /ɪ/ hoặc âm đôi.", "I. Phát âm và Trọng âm"),
  mcq(6, "Chọn từ có trọng âm chính khác: A. happen, B. destroy, C. believe, D. avoid", ["A", "B", "C", "D"], 0, "happen (Âm 1). Các câu còn lại nhấn âm 2.", "I. Phát âm và Trọng âm"),
  mcq(7, "Chọn từ có trọng âm chính khác: A. dangerous, B. poisonous, C. excellent, D. essential", ["A", "B", "C", "D"], 3, "essential (Âm 2 - Đuôi -ial). Các câu còn lại nhấn âm 1.", "I. Phát âm và Trọng âm"),
  mcq(8, "Chọn từ có trọng âm chính khác: A. generous, B. enormous, C. continuous, D. victorious", ["A", "B", "C", "D"], 0, "generous (Âm 1). Các câu còn lại nhấn âm 2.", "I. Phát âm và Trọng âm"),
  mcq(9, "Chọn từ có trọng âm chính khác: A. communicate, B. apologize, C. responsible, D. compulsory", ["A", "B", "C", "D"], 3, "compulsory (Âm 2). Các câu còn lại nhấn âm 3.", "I. Phát âm và Trọng âm"),
  mcq(10, "Chọn từ có trọng âm chính khác: A. historic, B. dramatic, C. economic, D. specific", ["A", "B", "C", "D"], 2, "economic (Âm 3). Các câu còn lại nhấn âm 2 (trước đuôi -ic).", "I. Phát âm và Trọng âm"),

  // II. Grammar & Vocabulary
  mcq(11, "We often use our tablets to look up information and to _________ on social media.", ["interact", "interaction", "interactive", "actively"], 0, "Cần động từ song song với look up và to -> interact.", "II. Ngữ pháp và Từ vựng"),
  mcq(12, "The government aims to _________ air pollution in central areas of the city.", ["increase", "rise", "minimize", "maximize"], 2, "minimize (giảm thiểu) phù hợp nghĩa.", "II. Ngữ pháp và Từ vựng"),
  mcq(13, "John has difficulty _________ new English words.", ["remember", "to remember", "remembering", "remembered"], 2, "difficulty + V-ing.", "II. Ngữ pháp và Từ vựng"),
  mcq(14, "Although she failed the first test, she managed to get _________ grades in the final exam.", ["helpful", "good", "possible", "optional"], 1, "good grades (điểm số tốt).", "II. Ngữ pháp và Từ vựng"),
  mcq(15, "If you want to improve your health, you should try to _________ on fast food.", ["put down", "cut down", "take down", "turn down"], 1, "cut down on (cắt giảm).", "II. Ngữ pháp và Từ vựng"),
  mcq(16, "It is _________ for students to wear uniforms when they are at school.", ["necessary", "possible", "popular", "helpful"], 0, "necessary (cần thiết/bắt buộc).", "II. Ngữ pháp và Từ vựng"),
  mcq(17, "My parents usually go to work early, _________ they often miss the traffic jam.", ["but", "so", "or", "because"], 1, "so (vì vậy) - chỉ kết quả.", "II. Ngữ pháp và Từ vựng"),
  mcq(18, "I don't know the exact date of the party, but it _________ be on Saturday.", ["must", "will", "might", "should"], 2, "might (có lẽ) - khả năng không chắc chắn.", "II. Ngữ pháp và Từ vựng"),
  mcq(19, "We were all surprised by her _________ and careless attitude towards safety.", ["careless", "carefully", "carelessness", "careful"], 2, "Cần danh từ song song với attitude -> carelessness.", "II. Ngữ pháp và Từ vựng"),
  mcq(20, "This is the _________ museum in the capital city, attracting millions of tourists annually.", ["historic", "historical", "pre-historic", "unhistoric"], 1, "historical museum (viện bảo tàng lịch sử).", "II. Ngữ pháp và Từ vựng"),
  mcq(21, "Vietnam is much _________ than Norway in terms of population.", ["large", "larger", "the largest", "as large"], 1, "So sánh hơn -> larger than.", "II. Ngữ pháp và Từ vựng"),
  mcq(22, "My younger sister loves to _________ her interest in drawing and painting.", ["follow", "promise", "pursue", "replace"], 2, "pursue interests (theo đuổi sở thích).", "II. Ngữ pháp và Từ vựng"),
  mcq(23, "_________ is a terrible thing for a family to experience.", ["Waste", "Wasteful", "Wasted", "Wastefully"], 0, "Cần danh từ làm chủ ngữ -> Waste (sự lãng phí).", "II. Ngữ pháp và Từ vựng"),
  mcq(24, "We had a long day, so we decided to _________ right after dinner.", ["turn up", "turn down", "turn in", "turn off"], 2, "turn in (đi ngủ).", "II. Ngữ pháp và Từ vựng"),
  mcq(25, "Many people believe that eating seafood is _________ to their health.", ["harmful", "harm", "harmless", "health"], 0, "harmful to (có hại cho).", "II. Ngữ pháp và Từ vựng"),
  mcq(26, "Children often feel nervous and _________ before a performance.", ["calm", "happy", "patiently", "anxious"], 3, "anxious (lo lắng) = nervous.", "II. Ngữ pháp và Từ vựng"),
  mcq(27, "My grandmother lives in an _________ family with three generations.", ["nuclear", "extended", "simple", "single"], 1, "extended family (gia đình nhiều thế hệ).", "II. Ngữ pháp và Từ vựng"),
  mcq(28, "The event was cancelled _________ the bad weather.", ["because", "although", "so", "because of"], 3, "because of + Noun phrase.", "II. Ngữ pháp và Từ vựng"),
  mcq(29, "The film was so _________ that I couldn't stop watching it.", ["boring", "interested", "exciting", "bored"], 2, "exciting (dùng cho vật).", "II. Ngữ pháp và Từ vựng"),
  mcq(30, "They always take _________ advice from their teachers before making a decision.", ["good", "best", "the better", "better"], 0, "take good advice.", "II. Ngữ pháp và Từ vựng"),

  // III. Synonyms & Antonyms
  mcq(31, "ĐỒNG NGHĨA: The old buildings in the town are being replaced with modern skyscrapers.", ["renovated", "substituted", "destroyed", "located"], 1, "replaced ~ substituted.", "III. Từ đồng nghĩa & Trái nghĩa"),
  mcq(32, "ĐỒNG NGHĨA: His anxiety about the presentation was obvious to everyone.", ["nervousness", "safety", "health", "happiness"], 0, "anxiety ~ nervousness.", "III. Từ đồng nghĩa & Trái nghĩa"),
  mcq(33, "ĐỒNG NGHĨA: The doctor advised her to reduce her salt intake.", ["add", "increase", "raise", "decrease"], 3, "reduce ~ decrease.", "III. Từ đồng nghĩa & Trái nghĩa"),
  mcq(34, "ĐỒNG NGHĨA: Being a designer, she has to be very creative to come up with new ideas.", ["inventive", "simple", "friendly", "usual"], 0, "creative ~ inventive.", "III. Từ đồng nghĩa & Trái nghĩa"),
  mcq(35, "ĐỒNG NGHĨA: The company aims to make its products more accessible to people with disabilities.", ["costly", "available", "expensive", "remote"], 1, "accessible ~ available.", "III. Từ đồng nghĩa & Trái nghĩa"),
  mcq(36, "TRÁI NGHĨA: Although the trip was costly, they still enjoyed every moment of it.", ["harmless", "cheap", "difficult", "dangerous"], 1, "costly >< cheap.", "III. Từ đồng nghĩa & Trái nghĩa"),
  mcq(37, "TRÁI NGHĨA: They tried to minimize the negative effects of the economic crisis.", ["reduce", "maximize", "decrease", "shrink"], 1, "minimize >< maximize.", "III. Từ đồng nghĩa & Trái nghĩa"),
  mcq(38, "TRÁI NGHĨA: People who are wasteful of natural resources should be fined.", ["economical", "harmless", "harmful", "careful"], 0, "wasteful >< economical.", "III. Từ đồng nghĩa & Trái nghĩa"),
  mcq(39, "TRÁI NGHĨA: Despite all the difficulties, the team finished the project courageously.", ["bravely", "boldly", "fearlessly", "timidly"], 3, "courageously >< timidly.", "III. Từ đồng nghĩa & Trái nghĩa"),
  mcq(40, "TRÁI NGHĨA: The teacher gave the student an identical copy of the test.", ["unique", "similar", "same", "duplicate"], 0, "identical >< unique.", "III. Từ đồng nghĩa & Trái nghĩa"),

  // IV. Error Identification (Adapted to MCQ for UI)
  mcq(41, "Tìm lỗi sai: He decided (A) to turn up (B) early at (C) the meeting last week (D).", ["decided", "to turn up", "at", "last week"], 1, "turn up -> turn in (trong ngữ cảnh khác) hoặc ở đây lỗi là nghĩa? Giải thích gốc: turn up -> turn in (đi ngủ/nộp bài).", "IV. Tìm lỗi sai"),
  mcq(42, "Tìm lỗi sai: The air in the city is much more dirty (A) than (B) it (C) was ten years ago (D).", ["more dirty", "than", "it", "ten years ago"], 0, "more dirty -> dirtier (dirty là tính từ ngắn 2 âm tiết tận cùng y).", "IV. Tìm lỗi sai"),
  mcq(43, "Tìm lỗi sai: The historic (A) library is full of (B) ancient texts (C) and documents (D).", ["historic", "full of", "ancient texts", "documents"], 0, "historic -> historical (thuộc về lịch sử).", "IV. Tìm lỗi sai"),
  mcq(44, "Tìm lỗi sai: You should avoid (A) eat (B) too much processed (C) food if (D) you want to stay healthy.", ["avoid", "eat", "processed", "if"], 1, "eat -> eating (avoid + V-ing).", "IV. Tìm lỗi sai"),
  mcq(45, "Tìm lỗi sai: My mother always felt nervously (A) before (B) a big party (C) at our (D) house.", ["nervously", "before", "a big party", "at our"], 0, "nervously -> nervous (feel + adj).", "IV. Tìm lỗi sai"),

  // V. Fill in the blank (Input type)
  {
    id: 'q46',
    number: 46,
    text: "The ancient civilization left behind many valuable _________ for archaeologists to study.",
    type: QuestionType.INPUT,
    correctAnswer: "artifacts",
    explanation: "artifacts (đồ tạo tác).",
    section: "V. Điền từ thích hợp"
  },
  {
    id: 'q47',
    number: 47,
    text: "The meeting was long, but everyone remained _________ and waited for the final decision.",
    type: QuestionType.INPUT,
    correctAnswer: "patient",
    explanation: "patient (kiên nhẫn).",
    section: "V. Điền từ thích hợp"
  },
  {
    id: 'q48',
    number: 48,
    text: "It's important to have a good _________ between work and personal life.",
    type: QuestionType.INPUT,
    correctAnswer: "balance",
    explanation: "balance (sự cân bằng).",
    section: "V. Điền từ thích hợp"
  },
  {
    id: 'q49',
    number: 49,
    text: "They spent their holiday _________ the historic landmarks in Rome.",
    type: QuestionType.INPUT,
    correctAnswer: "visiting",
    explanation: "visiting/exploring (tham quan/khám phá).",
    section: "V. Điền từ thích hợp"
  },
  {
    id: 'q50',
    number: 50,
    text: "The company provides _________ training programs for its new employees.",
    type: QuestionType.INPUT,
    correctAnswer: "compulsory",
    explanation: "compulsory (bắt buộc).",
    section: "V. Điền từ thích hợp"
  }
];