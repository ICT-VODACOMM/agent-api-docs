---
sidebar_position: 4
---

# 개정 내역

V+AD Agent API의 모든 변경 사항을 기록합니다.

## v1.0.0 (2025-01-15)

### 🎉 최초 릴리스

첫 번째 공식 릴리스입니다.

### ✨ 추가

- REST API 인터페이스 제공
  - `POST /api/play` - 재생 시작
  - `POST /api/stop` - 재생 중지
  - `POST /api/pause` - 일시정지
  - `GET /api/status` - 상태 조회

- Named Pipe 인터페이스 제공
  - Windows: `\\.\pipe\AgentControl`
  - Linux: `/tmp/agent_control`
  - JSON 기반 메시지 프로토콜

- 기본 플레이리스트 관리
  - 순차 재생
  - 반복 재생

---

## 버전 정책

버전 번호는 [Semantic Versioning 2.0.0](https://semver.org/)을 따릅니다:

- **Major** (1.x.x): 하위 호환성이 깨지는 변경
- **Minor** (x.1.x): 하위 호환성을 유지하는 기능 추가
- **Patch** (x.x.1): 버그 수정

## 지원 정책

- 최신 버전(v1.x.x): 전체 지원
- 이전 Major 버전: 보안 패치만 제공 (6개월)
- 그 이전 버전: 지원 종료
