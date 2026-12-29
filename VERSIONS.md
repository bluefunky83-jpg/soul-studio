# 버전 기록

수정 절차: 수정 전 현재 버전을 versions/ 아래에 보관 확인, 버전 올리기, 새 폴더 보관, 이전본 덮어쓰기 금지.

## v0.1 (2026-12-29)
- 최초 시안. index.html 데모 모드(샘플 트리/문서/표), 연결 설정에서 Apps Script URL 저장.
- Code.gs doGet action=tree/doc/sheet/seed, 작업실_시안 루트만 접근, 시드 자동 생성.
- 다크/라이트 토글, 글자 크기 100~130%, 모바일 드로어, 단색 SVG 아이콘.
- 미검증: 실제 Apps Script 배포·실데이터 연결(사용자 계정 필요), 토리 검수 대기.

## v0.2 (2026-12-29)
- 토리 검수 반영: VIEWER_TOKEN 필수 인증(32자 이상), ROOT_ID 검증, doGet seed 제거, 토큰 입력칸(password).
- 새로고침 시 현재 문서/시트/폴더 재로딩(캐시 버스터), 데모 전환 시 저장 URL 유지, 연결 전환 시 본문 초기화.
- 모바일 브레드크럼 2줄, 시트 가로 스크롤 래퍼, 표 셀 이스케이프, 콜아웃 멀티라인·note/tip 아이콘, 칼각 radius, 원본 URL https 검증.
- 신규: 시트 All/플롯별 보기 그룹 뷰, 폴더 모아보기(action=folder), 문서 내 링크 내부 이동.
- 미검증: 실제 Apps Script 배포·실데이터 연결(사용자 계정 필요).

## v0.3 (2026-12-29)
- 앱 표시 이름을 `AI작업방`으로 변경: `<title>`, 좌측 상단 제목, 기본 브레드크럼, README·Code.gs 머리말.
- 저장소·URL `/soul-studio/`와 localStorage 키(`dwv_api`, `dwv_token`, `dwv_theme`, `dwv_fs`) 유지 — 기존 연결 설정 재입력 불필요.
