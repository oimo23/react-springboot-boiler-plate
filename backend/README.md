# backend (nosis)

Spring Boot 3.3 + Docker Compose Support + PostgreSQL + MyBatis(XML) + Spring Security + Flyway。

## 要件
- Java 17+
- Docker

## 起動
```bash
./gradlew bootRun
```

Spring Boot が `compose.yaml` を検知し、PostgreSQL を自動起動して接続します。

`application.yml` は `start_only` のため、アプリ停止時に DB コンテナは停止しません。

## DB マイグレーション
- Flyway を使用
- 初期マイグレーション: `src/main/resources/db/migration/V1__init_schema_and_seed.sql`
- 起動時に自動適用されます

## 動作確認
認証情報:
- username: `admin`
- password: `password`

```bash
curl -u admin:password http://localhost:8080/api/me
```

## CORS
フロント開発用に `http://localhost:5173` を許可しています。
