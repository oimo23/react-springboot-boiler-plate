# backend (nosis)

Spring Boot 3.3 + Docker Compose Support + PostgreSQL + MyBatis(XML) + Spring Security + Flyway + Actuator + Prometheus/Grafana。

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

## ダミーデータ投入（Flyway外）
Japanese Faker を使ったユーザー大量投入は Flyway ではなく Seeder タスクで実行します。

```bash
# 既定: 1000件、prefix=seed_user_、既存seedを削除して再投入
./gradlew seedUsers

# 件数変更
./gradlew seedUsers -PseedUserCount=2000

# 追加投入（既存seedは消さない）
./gradlew seedUsers -PseedResetExisting=false
```

主なパラメータ:
- `-PseedUserCount=1000`
- `-PseedUsernamePrefix=seed_user_`
- `-PseedResetExisting=true|false`
- `-PseedDefaultPassword=password`

## 動作確認
認証情報:
- username: `admin`
- password: `password`

```bash
curl -u admin:password http://localhost:8080/api/me
```

## CORS
フロント開発用に `http://localhost:5173` を許可しています。

## 可観測性（Actuator + Monitoring）
- Actuator endpoint:
  - `GET /actuator/health`（認証不要）
  - `GET /actuator/info`（認証不要）
  - `GET /actuator/prometheus`（Basic認証あり）
- Docker Composeで以下を利用可能:
  - Prometheus: `http://localhost:9090`
  - Grafana: `http://localhost:3000`（`admin` / `admin`）

Prometheus は `backend/monitoring/prometheus/prometheus.yml` で backend の
`/actuator/prometheus` を scrape します。
