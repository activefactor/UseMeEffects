# 基本設計書

最終更新: 2026-04-20  
バージョン: 1.0

---

## 1. システム構成

### 技術選定

| 項目 | 採用技術 | 理由 |
|---|---|---|
| マークアップ | HTML5 | 標準仕様、サーバー不要 |
| スタイル | CSS3 (カスタムプロパティ活用) | ビルド不要、メンテナンス容易 |
| スクリプト | Vanilla JavaScript (ES6+) | 依存なし、軽量 |
| パッケージ管理 | なし（CDN利用） | サーバー不要で動作 |
| ホスティング想定 | GitHub Pages / Netlify | 静的サイトとして公開 |

---

## 2. ディレクトリ構成

```
web-site-effect-gallery/
├── index.html                    # トップページ
├── README.md
├── docs/                         # ドキュメント類
│   ├── DESIGN.md
│   ├── requirements.md
│   ├── basic-design.md
│   ├── build-policy.md
│   ├── security-policy.md
│   ├── build-steps.md
│   └── dev-log.md
├── src/
│   ├── assets/
│   │   ├── css/
│   │   │   ├── base.css          # リセット・共通スタイル
│   │   │   ├── layout.css        # レイアウト
│   │   │   └── components.css    # 共通コンポーネント
│   │   ├── js/
│   │   │   └── main.js           # 共通スクリプト
│   │   └── images/
│   └── components/               # 再利用パーツHTML断片
└── gallery/
    ├── header/
    │   ├── index.html            # ヘッダーギャラリー一覧
    │   ├── 01-sticky-fade/
    │   │   └── index.html        # 個別サンプルページ
    │   ├── 02-glass-morphism/
    │   └── 03-split-header/
    ├── button/
    │   ├── index.html
    │   ├── 01-neon-glow/
    │   ├── 02-magnetic/
    │   └── 03-liquid-fill/
    ├── footer/
    │   ├── index.html
    │   ├── 01-wave-footer/
    │   ├── 02-grid-links/
    │   └── 03-minimal-dark/
    ├── scroll/
    │   ├── index.html
    │   ├── 01-fade-in-view/
    │   ├── 02-parallax/
    │   └── 03-progress-bar/
    ├── loading/
    │   ├── index.html
    │   ├── 01-dot-pulse/
    │   ├── 02-morphing-shape/
    │   └── 03-progress-screen/
    ├── background/
    │   ├── index.html
    │   ├── 01-particle-network/
    │   ├── 02-gradient-animation/
    │   └── 03-noise-texture/
    └── video/
        ├── index.html
        ├── 01-hero-video-bg/
        ├── 02-video-card/
        └── 03-video-overlay/
```

---

## 3. ページ設計

### 3.1 トップページ (index.html)

**セクション構成:**
1. `<header>` — サイトナビゲーション
2. `<section class="hero">` — コンセプトコピー + CTAボタン
3. `<section class="categories">` — カテゴリカード一覧（7カテゴリ）
4. `<footer>` — フッター

### 3.2 カテゴリギャラリーページ (gallery/{category}/index.html)

**セクション構成:**
1. サイトヘッダー（共通）
2. ページタイトル + カテゴリ説明
3. エフェクトカードグリッド
4. フッター（共通）

### 3.3 個別サンプルページ (gallery/{category}/{id}/index.html)

**セクション構成:**
1. サイトヘッダー
2. タイトル + タグ + 説明
3. プレビューエリア（iframe または inline）
4. コードブロック（HTML / CSS / JS）＋コピーボタン
5. 使用ライブラリ情報 + CDNリンク + 免責事項
6. 設置方法ステップ
7. フッター

---

## 4. 共通CSSアーキテクチャ

```css
/* CSS カスタムプロパティ（デザイントークン） */
:root {
  --color-bg: #0f0f0f;
  --color-surface: #1a1a1a;
  --color-accent: #7c3aed;
  --color-accent-2: #06b6d4;
  --color-text: #f0f0f0;
  --color-text-muted: #888;
  --border-radius-card: 12px;
  --border-radius-btn: 8px;
}
```

---

## 5. エフェクトカードデータ構造

各ギャラリーページが管理するカードデータ（JSオブジェクト）:

```javascript
const effects = [
  {
    id: "01-sticky-fade",
    title: "Sticky Fade Header",
    tags: ["CSS", "Scroll", "Transition"],
    description: "スクロールで透明になるスティッキーヘッダー",
    preview: "./01-sticky-fade/", // iframeで読み込むURL
    libraries: [] // 使用ライブラリなし
  }
];
```

---

## 6. ライブラリ利用方針

各サンプルページで使用ライブラリを表示する共通テンプレート:

```html
<div class="library-notice">
  <h3>使用ライブラリ</h3>
  <table>
    <tr>
      <th>ライブラリ名</th>
      <th>ライセンス</th>
      <th>CDN</th>
    </tr>
    <!-- 動的に挿入 -->
  </table>
  <p class="disclaimer">
    ⚠️ 外部ライブラリおよびCDNリンクのご利用は、利用者の自己責任でお願いします。
    各ライブラリの利用規約・ライセンスを必ずご確認ください。
  </p>
</div>
```

---

## 7. 追加設計履歴

| 日付 | 内容 |
|---|---|
| 2026-04-20 | 初版作成 |
