# セキュリティポリシー

最終更新: 2026-04-20

---

## 1. 基本方針

本プロジェクトは静的サイトであるため、サーバーサイドの脆弱性リスクは低いが、
クライアントサイドのセキュリティリスクに対して適切な対策を講じる。

---

## 2. XSS（クロスサイトスクリプティング）対策

### ルール
- `innerHTML` / `document.write()` に外部データ・URLパラメータを直接代入しない
- 動的にHTMLを生成する場合は `textContent` または `createElement` + `textContent` を使用する
- コードハイライト等でHTML文字列を扱う場合は必ずHTMLエスケープを実施する

### エスケープ関数（必須使用）
```javascript
function escapeHTML(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}
```

---

## 3. 外部リソース（CDN）の安全な利用

### SRI（Subresource Integrity）の適用
外部CDNのスクリプト・スタイルシートにはSRIハッシュを付与する:

```html
<!-- 良い例 -->
<script
  src="https://cdn.example.com/lib.min.js"
  integrity="sha384-XXXXXXXX"
  crossorigin="anonymous">
</script>

<!-- 悪い例（SRIなし） -->
<script src="https://cdn.example.com/lib.min.js"></script>
```

- SRIハッシュが入手できない場合は理由をコメントで明記する
- バージョンを固定して使用する（`@latest` 禁止）

---

## 4. Content Security Policy（CSP）

GitHubPages等でホスティングする場合、`<meta>` タグでCSPを設定する:

```html
<meta http-equiv="Content-Security-Policy"
  content="
    default-src 'self';
    script-src 'self' 'unsafe-inline' https://cdn.jsdelivr.net https://cdnjs.cloudflare.com https://unpkg.com;
    style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://cdn.jsdelivr.net;
    font-src 'self' https://fonts.gstatic.com;
    img-src 'self' data:;
    frame-src 'self';
  ">
```

※ アニメーション系ライブラリは `'unsafe-inline'` が必要なケースがあるため許可しているが、
　可能な限りCSPの制限を維持する方向で設計すること。

---

## 5. iframe サンドボックス

プレビューをiframeで表示する場合は `sandbox` 属性を適切に設定する:

```html
<!-- 最小権限の例 -->
<iframe
  src="./preview/"
  sandbox="allow-scripts allow-same-origin"
  loading="lazy">
</iframe>
```

---

## 6. URLパラメータ・入力値の扱い

- URLのクエリパラメータをDOMに出力する場合は必ずエスケープする
- フォーム入力（将来的な機能拡張時）はサーバーサイドバリデーション必須

---

## 7. セキュリティチェックリスト（新アイテム追加時）

新しいエフェクトページを作成するたびに以下を確認し、開発ログに結果を記録する:

| チェック項目 | 確認方法 |
|---|---|
| innerHTML に外部データ未使用 | コードレビュー |
| 外部スクリプトのSRI付与 | HTMLソース確認 |
| CDNバージョン固定 | URLの確認 |
| iframe sandbox 設定 | 属性確認 |
| CSPメタタグ設定 | HTMLソース確認 |
| HTMLエスケープ処理 | コードレビュー |

---

## 8. 脆弱性発見時の対応

1. 開発ログのバグフィックスログにセキュリティ問題として記録する
2. 影響範囲を特定する
3. 修正コードを実装する
4. 修正後に再チェックリストを実行する
5. 開発ログに修正完了を記録する
