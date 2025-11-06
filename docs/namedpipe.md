---
sidebar_position: 3
---

# Named Pipe 인터페이스

Named Pipe는 프로세스 간 통신(IPC)을 위한 고성능 인터페이스입니다.

## 특징

- ⚡ **빠른 응답**: REST API 대비 훨씬 낮은 지연시간
- 🔒 **로컬 통신**: 동일 머신 내에서만 통신 (보안성 향상)
- 📦 **대용량 데이터**: 큰 데이터도 효율적으로 전송

## 연결 방법

### Windows

Pipe 이름: `\\.\pipe\AgentControl`

```cpp
#include <windows.h>

HANDLE pipe = CreateFile(
    "\\\\.\\pipe\\AgentControl",
    GENERIC_READ | GENERIC_WRITE,
    0,
    NULL,
    OPEN_EXISTING,
    0,
    NULL
);

if (pipe == INVALID_HANDLE_VALUE) {
    // 연결 실패 처리
}
```

### Linux

Pipe 경로: `/tmp/agent_control`

```cpp
#include <fcntl.h>
#include <unistd.h>

int fd = open("/tmp/agent_control", O_RDWR);
if (fd == -1) {
    // 연결 실패 처리
}
```

## 메시지 프로토콜

모든 메시지는 텍스트 형식으로 콜론(:)으로 구분됩니다.

### 요청 형식

```
COMMAND:PARAM1:PARAM2:...
```

**예제:**
```
PLAY:C:\Videos\sample.mp4:0:100:200
STOP
STATUS
```

### 응답 형식

```
OK:COMMAND
STATUS:STATE
ERROR:MESSAGE
```

**예제:**
```
OK:PLAY
STATUS:PLAYING
ERROR:Invalid PLAY command
```

## 명령어

모든 명령어는 콜론(:)으로 구분된 텍스트 형식을 사용합니다.

### 광고 타입 설정 (PLAY_TYPE)

요청:
```
PLAY_TYPE:main
```

응답:
```
OK:PLAY_TYPE:main
```

**파라미터:**
- `adType`: 광고 타입 (예: main, sub 등)

---

### 재생 시작 (PLAY)

요청:
```
PLAY:C:\Videos\sample.mp4:0:100:200
```

응답:
```
OK:PLAY
```

**파라미터:**
- `videoFile`: 재생할 동영상 파일 경로
- `monitor` (선택): 모니터 번호 (기본값: 0)
- `x` (선택): X 좌표 (기본값: 0)
- `y` (선택): Y 좌표 (기본값: 0)

**예제:**
```
# 기본 재생
PLAY:D:\content\video1.mp4

# 특정 모니터에 재생
PLAY:D:\content\video1.mp4:1

# 특정 위치에 재생
PLAY:D:\content\video1.mp4:0:100:200
```

---

### 재생 중지 (STOP)

요청:
```
STOP
```

응답:
```
OK:STOP
```

---

### 일시정지 (PAUSE)

요청:
```
PAUSE
```

응답:
```
OK:PAUSE
```

---

### 상태 조회 (STATUS)

요청:
```
STATUS
```

응답:
```
STATUS:PLAYING
```

**가능한 응답:**
- `STATUS:PLAYING` - 재생 중
- `STATUS:PAUSED` - 일시정지
- `STATUS:STOPPED` - 정지됨

## 에러 처리

### 에러 응답

모든 에러는 `ERROR:` 접두어와 함께 메시지가 반환됩니다.

```
ERROR:Unknown command
ERROR:Invalid PLAY command
ERROR:Missing ad type
```

### 에러 메시지

| 메시지 | 설명 |
|------|------|
| `ERROR:Unknown command` | 알 수 없는 명령어 |
| `ERROR:Invalid PLAY command` | PLAY 명령어 파라미터 오류 |
| `ERROR:Missing ad type` | PLAY_TYPE에 광고 타입 누락 |

## 예제 코드

다양한 언어로 작성된 예제는 [예제 코드](./examples/namedpipe-examples) 섹션을 참조하세요:

- [C++ 예제](./examples/cpp-example)
- [C# 예제](./examples/csharp-example)
- [Python 예제](./examples/python-example)

## 주의사항

- Named Pipe는 동일 머신 내에서만 사용 가능합니다
- 네트워크를 통한 원격 제어가 필요한 경우 REST API를 사용하세요
- Windows와 Linux에서 Pipe 경로가 다르니 주의하세요
