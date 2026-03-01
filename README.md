# nosis

`nosis` は backend / frontend を含むモノレポです。

## 構成
- `backend`: Spring Boot 3.3 / Gradle / PostgreSQL / MyBatis(XML) / Spring Security
- `backend`: Spring Boot 3.3 / Gradle / PostgreSQL / MyBatis(XML) / Spring Security / Actuator
- `frontend`: Vite / React / TypeScript / Tailwind / shadcn/ui / TanStack Query

## 前提
- Java 17+
- Docker
- Node.js 20+（推奨）
- npm

## ディレクトリ
- `/Users/hushinuki/Desktop/勉強/nosis/backend`
- `/Users/hushinuki/Desktop/勉強/nosis/frontend`

## クイックスタート
1. backend 起動
```bash
cd /Users/hushinuki/Desktop/勉強/nosis/backend
./gradlew bootRun
```

2. frontend 起動（別ターミナル）
```bash
cd /Users/hushinuki/Desktop/勉強/nosis/frontend
npm install
npm run dev
```

3. ブラウザでアクセス
- frontend: [http://localhost:5173/login](http://localhost:5173/login)
- backend API: [http://localhost:8080/api/me](http://localhost:8080/api/me)

ログイン情報:
- username: `admin`
- password: `password`

## Docker Compose Support（backend）
- Spring Boot の Docker Compose Support を使用
- `backend/compose.yaml` を自動検知して PostgreSQL / Prometheus / Grafana を起動
- `spring.docker.compose.lifecycle-management=start_only` のため、`bootRun` 停止時も DB コンテナは停止しません

## 実行コマンド

### backend
```bash
cd /Users/hushinuki/Desktop/勉強/nosis/backend

# アプリ起動
./gradlew bootRun

# テスト
./gradlew test

# 品質ゲート（format/lint/test/coverage/arch）
./gradlew check

# 自動フォーマット
./gradlew spotlessApply

# 日本語名のダミーユーザーを投入（既定1000件）
./gradlew seedUsers

# 件数変更
./gradlew seedUsers -PseedUserCount=2000

# Actuator health
curl http://localhost:8080/actuator/health

# Prometheus metrics (Basic認証)
curl -u admin:password http://localhost:8080/actuator/prometheus
```

`check` に含まれるもの:
- Spotless (`spotlessCheck`)
- Checkstyle
- Unit/Integration Tests
- JaCoCo Coverage Verification
- ArchUnit Architecture Rules

### frontend
```bash
cd /Users/hushinuki/Desktop/勉強/nosis/frontend

# 開発サーバー
npm run dev

# Lint
npm run lint

# Build
npm run build

# 単体 + 結合(Playwright + MSW)
npm test

# 単体テストのみ
npm run test:unit

# 結合テストのみ
npm run test:integration

# E2E（実backend接続）
npm run test:e2e
```

## 環境変数

### frontend
デフォルトでは backend は `http://localhost:8080` を参照します。変更する場合:
```bash
cd /Users/hushinuki/Desktop/勉強/nosis/frontend
cp .env.example .env
```

`.env` 例:
```bash
VITE_API_BASE_URL=http://localhost:18080
```

## API 動作確認（backend）
```bash
curl -u admin:password http://localhost:8080/api/me
curl -u admin:password "http://localhost:8080/api/users?page=0&size=2&name=ali"
```

## 監視UI
- Prometheus: [http://localhost:9090](http://localhost:9090)
- Grafana: [http://localhost:3000](http://localhost:3000)（`admin` / `admin`）

## 補足
- backend 詳細: `/Users/hushinuki/Desktop/勉強/nosis/backend/README.md`
- frontend 詳細: `/Users/hushinuki/Desktop/勉強/nosis/frontend/README.md`
