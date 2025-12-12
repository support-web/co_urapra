const themes = {
  love: {
    calm: {
      title: '優しい波が届くとき',
      summary: '素直な感謝が一番の魔法。小さな気遣いが思いがけない温度を届けます。',
      action: '短いメッセージで「お疲れさま」を送る',
      chips: ['ラッキーアイテム: ハートのチャーム', 'おすすめアクション: 夜の散歩で深呼吸'],
    },
    excited: {
      title: 'ときめきのスパーク',
      summary: 'テンポの速い会話が吉。自分のペースも忘れずに、相手の呼吸を意識して。',
      action: '即レスではなく、深呼吸の一拍を入れる',
      chips: ['ラッキーカラー: サーモンピンク', 'おすすめアクション: 新しいカフェを提案'],
    },
    stuck: {
      title: '停滞をほぐす合図',
      summary: '問いかけを変えると流れも変わる。Yes/Noではなく「どんなふうに？」を試してみて。',
      action: '会話の最初にポジティブな事実を一つ足す',
      chips: ['ラッキーナンバー: 3', 'おすすめアクション: 好きな曲を共有'],
    },
    curious: {
      title: '探求のドアが開く',
      summary: '「もしも」を楽しむ余裕が流れを良くします。想像遊びで心の距離が縮まります。',
      action: '相手の好きな世界観を深掘りする質問をする',
      chips: ['ラッキーアイテム: 香りの良いハンドクリーム', 'おすすめアクション: 新しい趣味を一緒に調べる'],
    },
  },
  work: {
    calm: {
      title: '落ち着きが成果を呼ぶ',
      summary: '余白を作るほど優先度が見える日。足し算より引き算のタスク整理が鍵。',
      action: 'タスクを3つだけ残し、それ以外は翌日に送る',
      chips: ['ラッキーカラー: ネイビー', 'おすすめアクション: 90分の集中ブロックを作る'],
    },
    excited: {
      title: '突破のアイデア',
      summary: 'ひらめきを逃さないスピード感が大切。素案をすぐ共有すると仲間が改善案をくれます。',
      action: '下書きのまま共有してフィードバックをもらう',
      chips: ['ラッキーナンバー: 8', 'おすすめアクション: 朝のブレストを提案'],
    },
    stuck: {
      title: 'ペースリセット',
      summary: '一度止まって「なぜ」を思い出すと道が拓ける。目的を短く書き出してから着手すると◎。',
      action: '目的を一文にまとめてから作業を再開',
      chips: ['ラッキーアイテム: ブルーライトカット眼鏡', 'おすすめアクション: タスクの優先度を色分け'],
    },
    curious: {
      title: '学びがチャンスを連れてくる',
      summary: '新しい情報がスイッチになる日。気になる記事を一つ読んで、すぐメモに落とし込んで。',
      action: '5分で読める記事を1本ピックアップ',
      chips: ['ラッキーカラー: グリーン', 'おすすめアクション: 15分の自己学習タイムを確保'],
    },
  },
  life: {
    calm: {
      title: '整う時間',
      summary: '生活リズムを微調整すると体も心も軽くなります。寝る前のルーティンを丁寧に。',
      action: 'スマホを手放して温かいハーブティーを飲む',
      chips: ['ラッキーアイテム: コットン素材の寝具', 'おすすめアクション: 寝る前ストレッチ5分'],
    },
    excited: {
      title: '気分転換が幸運を呼ぶ',
      summary: 'インスピレーションが降りやすい日。散歩や新しい景色が次のヒントを運んできます。',
      action: '近所の行ったことのない道を歩く',
      chips: ['ラッキーアイテム: ポラロイド写真', 'おすすめアクション: 香りの違うキャンドルを試す'],
    },
    stuck: {
      title: '流れを整えるリセット',
      summary: 'ルーティンの順番を変えてみると新しいリズムが生まれます。小さな模様替えも吉。',
      action: 'デスク上のアイテムを3つ片付ける',
      chips: ['ラッキーカラー: セージ', 'おすすめアクション: 部屋に植物を迎える'],
    },
    curious: {
      title: '新発見の兆し',
      summary: '学びたい欲が高まる日。ワークショップやオンライン講座の情報をチェックしてみて。',
      action: '気になる講座を1つブックマーク',
      chips: ['ラッキーナンバー: 1', 'おすすめアクション: 読書メモをつける'],
    },
  },
  money: {
    calm: {
      title: '計画が味方する',
      summary: '支出の見直しに最適。固定費の見直しで未来の安心が増えます。',
      action: 'サブスクを1つ整理してみる',
      chips: ['ラッキーカラー: ゴールド', 'おすすめアクション: 週次の家計レビュー'],
    },
    excited: {
      title: '流れを活かす日',
      summary: '前向きな投資に追い風。リスクを分散しながら小さく試すと良い結果に。',
      action: '少額の積み立てを設定する',
      chips: ['ラッキーナンバー: 6', 'おすすめアクション: 目標額をメモする'],
    },
    stuck: {
      title: '足元を整えるチャンス',
      summary: '焦りは不要。数字を見える化するだけで安心感が生まれます。',
      action: '残高と入出金を3分でチェック',
      chips: ['ラッキーアイテム: シンプルな財布', 'おすすめアクション: 支払い日をカレンダーに統一'],
    },
    curious: {
      title: '学びが資産に',
      summary: '新しい知識が未来の安心につながります。投資と貯蓄のバランスを短く学んでみて。',
      action: 'ポッドキャストで金融トピックを1本聴く',
      chips: ['ラッキーアイテム: ノート', 'おすすめアクション: 目標別に口座を分ける'],
    },
  },
};

const themeButtons = document.querySelectorAll('#theme-options .pill');
const moodButtons = document.querySelectorAll('#mood-options .pill');
const drawButton = document.getElementById('draw-btn');
const titleEl = document.getElementById('result-title');
const tagEl = document.getElementById('result-tag');
const summaryEl = document.getElementById('result-summary');
const actionEl = document.getElementById('action-point');
const chipsEl = document.getElementById('result-chips');

function setActive(buttons, target) {
  buttons.forEach((btn) => btn.classList.toggle('active', btn === target));
}

function updateResult() {
  const theme = document.querySelector('#theme-options .pill.active')?.dataset.value;
  const mood = document.querySelector('#mood-options .pill.active')?.dataset.value;
  if (!theme || !mood) return;

  const data = themes[theme][mood];
  titleEl.textContent = data.title;
  tagEl.textContent = `${document.querySelector(`#theme-options .pill.active`).textContent} / ${document.querySelector(`#mood-options .pill.active`).textContent}`;
  summaryEl.textContent = data.summary;
  actionEl.textContent = `今日試す: ${data.action}`;

  chipsEl.innerHTML = '';
  data.chips.forEach((chip) => {
    const span = document.createElement('span');
    span.className = 'chip';
    span.textContent = chip;
    chipsEl.appendChild(span);
  });
}

themeButtons.forEach((btn) =>
  btn.addEventListener('click', () => {
    setActive(themeButtons, btn);
    updateResult();
  })
);

moodButtons.forEach((btn) =>
  btn.addEventListener('click', () => {
    setActive(moodButtons, btn);
    updateResult();
  })
);

drawButton?.addEventListener('click', () => {
  drawButton.textContent = 'カードをシャッフル中...';
  drawButton.disabled = true;
  setTimeout(() => {
    updateResult();
    drawButton.textContent = '今日のカードを引く';
    drawButton.disabled = false;
  }, 650);
});

updateResult();
