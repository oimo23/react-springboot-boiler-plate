# frontend (nosis)

Vite + React + TypeScript で作成した最小ログイン画面です。

## セットアップ
```bash
npm install
```

## 開発サーバー
```bash
npm run dev
```

## バックエンド接続先
デフォルトは `http://localhost:8080` です。
必要に応じて `.env` を作成して変更します。

```bash
cp .env.example .env
```

`.env`:
```bash
VITE_API_BASE_URL=http://localhost:18080
```

## ログイン情報
- username: `admin`
- password: `password`
