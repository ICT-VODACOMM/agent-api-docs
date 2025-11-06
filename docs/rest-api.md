---
sidebar_position: 2
---

# REST API

V+AD Agent는 HTTP 기반의 REST API를 제공하여 웹 기반 애플리케이션에서 쉽게 제어할 수 있습니다.

## 기본 정보

- **Base URL**: `http://localhost:8080/api`
- **Content-Type**: `application/json`
- **인증**: 현재 버전은 인증 불필요

## API 엔드포인트

자세한 API 스펙은 [OpenAPI 문서](/api)를 참조하세요.

### 주요 API

- `POST /api/play` - 재생 시작
- `POST /api/stop` - 재생 중지
- `POST /api/pause` - 일시정지
- `GET /api/status` - 현재 상태 조회
- `GET /api/playlist` - 플레이리스트 조회
- `POST /api/playlist` - 플레이리스트 설정

## 빠른 시작

### 재생 시작

```bash
curl -X POST http://localhost:8080/api/play
```

응답:
```json
{
  "status": "success",
  "state": "playing"
}
```

### 상태 조회

```bash
curl -X GET http://localhost:8080/api/status
```

응답:
```json
{
  "state": "playing",
  "currentContent": "video1.mp4",
  "duration": 120,
  "position": 45
}
```

## 에러 처리

### 에러 응답 형식

```json
{
  "status": "error",
  "code": "INVALID_REQUEST",
  "message": "잘못된 요청입니다"
}
```

### 에러 코드

| 코드 | 설명 |
|------|------|
| `INVALID_REQUEST` | 잘못된 요청 |
| `NOT_FOUND` | 리소스를 찾을 수 없음 |
| `INTERNAL_ERROR` | 내부 서버 오류 |
| `PLAYBACK_ERROR` | 재생 오류 |

## 다음 단계

- [OpenAPI 상세 문서](/api) - 전체 API 스펙 확인
- [예제 코드](./examples/rest-api-examples) - 언어별 샘플 코드
