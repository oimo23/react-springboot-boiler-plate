# nosis

Monorepo 構成:
- `backend`: Spring Boot + PostgreSQL + MyBatis(XML) + Spring Security
- `frontend`: Vite + React + TypeScript

## 起動
1. バックエンド
```bash
cd backend
./gradlew bootRun
```

2. フロントエンド
```bash
cd frontend
npm install
npm run dev
```

## ログイン確認
- backend user: `admin` / `password`
- frontend: [http://localhost:5173](http://localhost:5173)

必要に応じてフロント側の API 接続先を変更:
```bash
cd frontend
cp .env.example .env
# VITE_API_BASE_URL を編集
```
