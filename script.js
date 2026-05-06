'use strict';

/* ===== クイズ問題データ ===== */
const questions = [
  {
    question: '世界で最も面積の広い国はどこですか？',
    choices: ['カナダ', 'アメリカ', 'ロシア', '中国'],
    correctIndex: 2,
    explanation: 'ロシアの面積は約1,710万km²で、世界第1位です。日本の約45倍にあたります。'
  },
  {
    question: '元素記号「Au」は何の元素ですか？',
    choices: ['銀', '鉄', 'アルミニウム', '金'],
    correctIndex: 3,
    explanation: '「Au」はラテン語の「Aurum（アウルム）」に由来する金の元素記号です。'
  },
  {
    question: '光が1秒間に進む距離はおよそ何kmですか？',
    choices: ['約10万km', '約20万km', '約30万km', '約40万km'],
    correctIndex: 2,
    explanation: '光速は真空中でおよそ秒速約30万km（正確には299,792km）です。'
  },
  {
    question: '人体の器官の中で、最も大きいものはどれですか？',
    choices: ['肝臓', '肺', '心臓', '皮膚'],
    correctIndex: 3,
    explanation: '皮膚は体表面積が約1.6〜1.8m²あり、体重の約16%を占める最大の器官です。'
  },
  {
    question: '日本で一番深い湖はどれですか？',
    choices: ['琵琶湖', '田沢湖', '支笏湖', '十和田湖'],
    correctIndex: 1,
    explanation: '田沢湖（秋田県）は最大深度423.4mで、日本一深い湖です。透明度も高いことで知られています。'
  },
  {
    question: '太陽系で最も大きい惑星はどれですか？',
    choices: ['土星', '木星', '天王星', '海王星'],
    correctIndex: 1,
    explanation: '木星は直径が地球の約11倍、質量は地球の約318倍で、太陽系最大の惑星です。'
  },
  {
    question: '日本の国鳥はなんですか？',
    choices: ['タンチョウ', 'ライチョウ', 'ウグイス', 'キジ'],
    correctIndex: 3,
    explanation: 'キジは1947年に日本の国鳥に定められました。オスは鮮やかな羽色が特徴で、お札や切手にも使われています。'
  },
  {
    question: '「モナ・リザ」を描いた芸術家は誰ですか？',
    choices: ['ミケランジェロ', 'ラファエロ', 'レオナルド・ダ・ヴィンチ', 'フェルメール'],
    correctIndex: 2,
    explanation: 'レオナルド・ダ・ヴィンチが16世紀初頭に描いた作品で、現在はパリのルーヴル美術館に所蔵されています。'
  },
  {
    question: '水の化学式はどれですか？',
    choices: ['CO₂', 'NaCl', 'H₂O₂', 'H₂O'],
    correctIndex: 3,
    explanation: 'H₂Oは水素（H）2原子と酸素（O）1原子が結合した物質です。H₂O₂は過酸化水素で、消毒液などに使われます。'
  },
  {
    question: '東京オリンピック2020が実際に開催された年はいつですか？',
    choices: ['2019年', '2020年', '2021年', '2022年'],
    correctIndex: 2,
    explanation: '新型コロナウイルスの影響で1年延期され、2021年7月〜8月に開催されました。名称は「東京2020」のままでした。'
  }
];

/* ===== アプリの状態 ===== */
const state = {
  currentIndex: 0,
  score: 0,
  answered: false
};

/* ===== DOM参照 ===== */
const startScreen   = document.getElementById('start-screen');
const quizScreen    = document.getElementById('quiz-screen');
const resultScreen  = document.getElementById('result-screen');

const startBtn      = document.getElementById('start-btn');
const nextBtn       = document.getElementById('next-btn');
const retryBtn      = document.getElementById('retry-btn');

const progressText  = document.getElementById('progress-text');
const progressBar   = document.getElementById('progress-bar');
const questionText  = document.getElementById('question-text');
const choicesEl     = document.getElementById('choices');
const feedbackEl    = document.getElementById('feedback');
const feedbackIcon  = document.getElementById('feedback-icon');
const feedbackMsg   = document.getElementById('feedback-message');

const resultIcon    = document.getElementById('result-icon');
const resultScore   = document.getElementById('result-score');
const resultMessage = document.getElementById('result-message');

/* ===== 画面切り替え ===== */
function showScreen(screen) {
  [startScreen, quizScreen, resultScreen].forEach(s => s.classList.add('hidden'));
  screen.classList.remove('hidden');
}

/* ===== プログレスバーを更新 ===== */
function updateProgress() {
  const current = state.currentIndex + 1;
  const total = questions.length;
  progressText.textContent = `問題 ${current} / ${total}`;
  progressBar.style.width = `${(current / total) * 100}%`;
}

/* ===== 問題を表示 ===== */
function showQuestion() {
  const q = questions[state.currentIndex];
  state.answered = false;

  updateProgress();
  questionText.textContent = q.question;

  // 選択肢を生成
  choicesEl.innerHTML = '';
  q.choices.forEach((choice, index) => {
    const btn = document.createElement('button');
    btn.className = 'choice-btn';
    btn.textContent = choice;
    btn.addEventListener('click', () => handleAnswer(index));
    choicesEl.appendChild(btn);
  });

  // フィードバックと「次へ」ボタンを非表示にリセット
  feedbackEl.className = 'feedback hidden';
  feedbackEl.classList.remove('correct', 'incorrect');
  nextBtn.classList.add('hidden');
}

/* ===== 回答を処理 ===== */
function handleAnswer(selectedIndex) {
  if (state.answered) return;
  state.answered = true;

  const q = questions[state.currentIndex];
  const isCorrect = selectedIndex === q.correctIndex;
  const choiceBtns = choicesEl.querySelectorAll('.choice-btn');

  if (isCorrect) {
    state.score++;
  }

  // すべてのボタンを無効化し、正解・不正解を色で示す
  choiceBtns.forEach((btn, index) => {
    btn.disabled = true;
    if (index === q.correctIndex) {
      btn.classList.add('correct');
    } else if (index === selectedIndex && !isCorrect) {
      btn.classList.add('incorrect');
    }
  });

  // フィードバックを表示
  feedbackEl.classList.remove('hidden', 'correct', 'incorrect');
  if (isCorrect) {
    feedbackEl.classList.add('correct');
    feedbackIcon.textContent = '○';
    feedbackMsg.textContent = `正解！ ${q.explanation}`;
  } else {
    feedbackEl.classList.add('incorrect');
    feedbackIcon.textContent = '×';
    feedbackMsg.textContent = `不正解。正解は「${q.choices[q.correctIndex]}」です。${q.explanation}`;
  }

  // 次へボタンのラベルを変える（最後の問題は「結果を見る」）
  const isLastQuestion = state.currentIndex === questions.length - 1;
  nextBtn.textContent = isLastQuestion ? '結果を見る' : '次の問題へ';
  nextBtn.classList.remove('hidden');
}

/* ===== 次の問題へ or 結果表示 ===== */
function goNext() {
  state.currentIndex++;

  if (state.currentIndex < questions.length) {
    showQuestion();
  } else {
    showResult();
  }
}

/* ===== 結果画面を表示 ===== */
function showResult() {
  showScreen(resultScreen);

  const total = questions.length;
  const score = state.score;
  const ratio = score / total;

  resultScore.textContent = `${total}問中 ${score}問 正解`;

  // スコアに応じてアイコンとメッセージを変える
  if (ratio === 1) {
    resultIcon.textContent = '🏆';
    resultMessage.textContent = '全問正解！素晴らしい知識の持ち主です！';
  } else if (ratio >= 0.8) {
    resultIcon.textContent = '😄';
    resultMessage.textContent = 'とても優秀です！もう少しで満点でした。';
  } else if (ratio >= 0.6) {
    resultIcon.textContent = '🙂';
    resultMessage.textContent = 'なかなか良い結果です。さらに上を目指しましょう！';
  } else if (ratio >= 0.4) {
    resultIcon.textContent = '😐';
    resultMessage.textContent = 'もう少し頑張りましょう。再挑戦してみてください！';
  } else {
    resultIcon.textContent = '😅';
    resultMessage.textContent = '難しかったですか？もう一度挑戦してみましょう！';
  }
}

/* ===== リセットしてスタート ===== */
function startQuiz() {
  state.currentIndex = 0;
  state.score = 0;
  state.answered = false;

  showScreen(quizScreen);
  showQuestion();
}

/* ===== イベントリスナー ===== */
startBtn.addEventListener('click', startQuiz);
nextBtn.addEventListener('click', goNext);
retryBtn.addEventListener('click', startQuiz);
