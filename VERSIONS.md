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
- 캐시: 트리·문서·시트·폴더 모아보기를 localStorage에 캐시, 새로고침 버튼을 누를 때만 재조회. 연결 정보 변경 시 캐시 비움.
- 설정 패널: URL·토큰 입력줄을 상단에서 설정 모달 안으로 이동, 평소에는 안 보임.
- 항목별 아이콘: 이름 키워드(완료/보류/소설/PDF/성장노트/작업실 등)별 단색 SVG 매핑.
- 본문 스타일: 제목 확대, 인용 블록 색 배경, 콜아웃 좌측 강조선·여백 다듬기.
- 검수: JS 문법 검사 통과, 헤드리스 크로미엄 스크린샷(문서/설정 모달) 확인.

## v0.4 (2026-12-30 새벽 보관)
- 작업실_변환본 공식 연결, KoPub 웹폰트, 트리 접두사·확장자 숨김, 캐시 후 최신 교체, 소제목 위 간격 조정 상태 보관.

## v0.5 (2026-12-30)
- 시트 조회 템플릿 2종: 일반 표 / 아코디언 표(제목 클릭 시 행 아래 상세 펼침, 기본 접힘, 동시 펼침 가능, 별도 상세 페이지·뒤로가기 없음).
- 기존 All/플롯별 보기 그룹 유지. 표시 열·제목 열·상세 열은 SHEET_TEMPLATE / SHEET_TEMPLATE_OVERRIDES 설정으로 분리(씬리스트·타임라인 전용 설정 포함).
- 기능/디자인 분리: 스타일 식별자 .docBody .sheetView .sheetTabs .sheetTemplateBar .sheetBody .sheetTable .accordionTable .accordionRow .accordionTitle .accordionDetail .groupHead. 폰트·크기·행간·간격·색상은 CSS만으로 조정 가능.
- 원본 Docs/Sheets·폴더 구조·자동 색인 변경 없음.
- 검수: JS 문법 검사, 헤드리스 크로미엄 데모에서 아코디언 동시 펼침 확인.

## v0.6 (2026-12-30)
- 디자인 전면 개편(스타일 전용). `<script>` 블록은 v0.5와 바이트 동일 — JS 로직·Code.gs·sw.js·manifest.json·아이콘·localStorage 키·SHEET_TEMPLATE(_OVERRIDES)·트리 규칙·KoPub 폰트 로딩 무변경. 스타일 식별자(.docBody .sheetView .sheetTabs .sheetTemplateBar .sheetBody .sheetTable .accordionTable .accordionRow .accordionTitle .accordionDetail .groupHead)와 ID/data-* 그대로 유지.
- 팔레트: 다크 본문 #141517·사이드바 #191a1d·패널 #202226·보더 #2b2d32·텍스트 #e6e7ea·보조 #8b909a·포인트 #6ea8fe / 라이트 본문 #fff·사이드바 #f7f7f5·보더 #e5e5e2·포인트 #1a6fc4. CSS 변수 + `html[data-theme=light]` 2모드.
- 사이드바: `작업실` 헤더 + 모드 배지, 새로고침·데모·설정 고스트 아이콘 툴바, 트리 항목 32px·호버·선택 좌측 2px 포인트 라인, `▸/▾` 글자 대신 단색 SVG 셰브론(펼침 상태에 따라 회전, CSS `:has`만 사용).
- 상단 바: 브레드크럼 정돈, 글자 배율·테마(다크/라이트 상태별 해/달 아이콘)·원본 열기 슬림 툴바, 모바일 `목차` 버튼.
- 문서 본문: 제목/문단/리스트 리듬 재조정, 인용구는 뉴트럴 배경 + 좌측 3px 선, 콜아웃은 은은한 배경 + 좌측 3px 강조선, 표는 헤더 배경 + 가로 구분선 위주(노션 스타일)와 가로 스크롤 래퍼 유지.
- 폴더 보기: `모아서 보기` + 항상 모아보기 체크박스(커스텀 체크) 한 줄 툴바, 하위 항목은 구분선 리스트 + 우측 셰브론. 모아보기에서 항목 머리글과 겹치는 시트/문서 첫 h1 숨김.
- 시트 뷰: `.sheetTabs` 하단 보더 탭 바(활성 탭 소프트 필), `.sheetTemplateBar`와 `All/플롯별 보기`는 콤팩트 세그먼트 컨트롤. 아코디언 표는 제목 밑줄 제거 → 셰브론 회전 인디케이터 + 행 호버, 상세는 패널 배경 + 좌측 포인트 라인 + `dt/dd` 2열 그리드. `.groupHead`는 포인트 바 + 개수 배지.
- 설정 모달: 여백·라벨 정돈, 입력 포커스 링, `저장 후 연결`(포인트 채움)·`데모로 돌아가기`(보조) 위계.
- 검증: 헤드리스 Chromium 데모에서 데스크톱(1440)·모바일(390) × 다크/라이트 × 문서/폴더/시트(일반·아코디언 펼침·플롯별)·설정 모달·글자 130% 렌더링 확인, 콘솔 오류 0, 페이지 가로 스크롤 0.

## v0.7 (2026-12-30)
- 뒤로가기 키 지원: 폴더·문서·시트·모아보기 이동을 앱 내부 탐색 스택 + `history.pushState`로 기록하고 `popstate`에서 이전 화면을 되돌림. 시작 화면(기록 없음)에서는 뒤로가기를 막지 않아 앱 종료/이전 페이지로 자연스럽게 빠져나감.
- 모바일 목차 드로어·설정 모달은 열릴 때 오버레이 히스토리 항목을 올려, 뒤로가기가 페이지 이동 대신 먼저 드로어/모달을 닫음(설정이 드로어 위에 있으면 설정 → 드로어 순서). 닫기 버튼·배경 클릭으로 닫아도 히스토리 항목이 정리됨.
- 상단 바 `#backBtn`(목차 옆, 단색 SVG 화살표): 이전 탐색 기록이 있으면 `history.back()`, 기록이 없으면 현재 위치의 상위 폴더로 이동. 둘 다 없을 때만 숨김.
- 시작 화면: 실연결 트리 로드 시 `AI 공통 작업실` 폴더(이름 앞 `#`·숫자 접두사 무시)가 있으면 그 폴더를 첫 화면으로 바로 열고, 없으면 기존처럼 "문서를 선택하세요" fallback. 데모 모드는 기존 기획서 샘플 유지.
- 목차 트리 동기화: 본문 이동·내부 링크·뒤로/앞으로·초기 진입 어디서 와도 해당 항목 상위 폴더 자동 펼침(`.kids`), `.sel` 하이라이트, 화면 안으로 `scrollIntoView({block:'nearest'})`. 모바일 목차를 열 때도 활성 항목이 보이도록 스크롤.
- 수정: 캐시 없는 문서/시트를 처음 열 때 `else if` 잘못 결합으로 본문이 표시되지 않던 v0.5~v0.6 버그 수정(처음 열어도 바로 표시).
- 무변경: v0.6 팔레트·레이아웃 CSS(아이콘 마스크 변수·`#backBtn::before` 1줄 추가뿐), `Code.gs`, `sw.js`, `manifest.json`, 아이콘, localStorage 키(`dwv_*`, `collectFolders`), `SHEET_TEMPLATE(_OVERRIDES)`, 트리 규칙.
- 검증: 헤드리스 Chromium(데스크톱 1440·모바일 390) 모의 API 포함 78항목 통과 — 폴더→하위 폴더→문서→뒤로, 내부 링크, 시트, 모아보기→뒤로→앞으로, 드로어/설정 뒤로 닫기, 드로어 항목 이동, 긴 목차 자동 스크롤, 리로드·캐시 경로, 시작 화면 뒤로가기 시 앱 이탈, 콘솔 오류 0, 가로 스크롤 0.

## v0.8 (2026-12-30)
- 상단 바(`#top`) 재배치: 왼쪽은 `목차`(`#menuBtn`, 모바일)뿐, 오른쪽(`#topRight`, `margin-left:auto`)에 아이콘 전용 `뒤로`(`#backBtn`)·`홈`(`#homeBtn`, 새 단색 SVG 집)·`새로고침`(`#refreshBtn`, 사이드바에서 이동) → `원본 열기`(`#openOrig`, 구 `#origBtn`) → `설정`(`#cfgBtn`, 구 `#setBtn`, 톱니+텍스트). 글자 크기·테마 버튼은 상단 바에서 빠져 설정 모달로 이동.
- 홈(`#homeBtn`): 시작 화면인 `AI 공통 작업실` 폴더로 이동(데모에서는 기본 문서 `기획서 샘플`로). 문서→홈→뒤로가기 시 원래 문서로 돌아오도록 일반 탐색 기록으로 쌓음.
- 사이드바(`#side`): `#sideHead`는 `작업실` 제목+`#modeLabel`만 남김(새로고침·데모·설정 버튼 제거, 데모 전환은 설정 모달의 `데모로 돌아가기`). 그 아래 콤팩트 세그먼트 탭 `[전체]`(`#tabAll`) / `[최근 24시간]`(`#tabRecent`) 추가.
- `[최근 24시간]`: 현재 트리 데이터에서 24시간 내 생성·수정(`modifiedTime`/`updatedAt`/`lastUpdated`/`modifiedAt`/`createdTime`, 없으면 무시)된 문서·시트만 최신 수정 순으로 표시. 문서 제목·상위 폴더 경로·상대 시각(`N분 전`/`N시간 전`, title에 전체 일시) 표시, 클릭 시 바로 이동(모바일은 드로어 닫힘), 선택 하이라이트는 전체 탭과 동기화. 이름·경로에 `수정프롬프트`가 들어간 폴더는 그 하위 전체 제외. 구버전 `Code.gs`(타임스탬프 없음)로 연결됐으면 목록 상단에 "최근 24시간 목록을 보려면 Apps Script(`Code.gs`) 업데이트가 필요합니다" 안내. 데모 샘플 2건(캐릭터 시트 샘플 25분 전, 기획서 샘플 2시간 전)에 `modifiedTime` 추가.
- 설정 모달(`#cfgModal`, 구 `#settings`): `화면 설정` 섹션 추가 — 글자 크기 4단 세그먼트(`#fontBtn`, 100/110/120/130%, `dwv_fs` 유지), 테마 전환(`#themeBtn`, 해/달 아이콘, `dwv_theme` 유지). 기존 연결 설정(URL·토큰·`저장 후 연결`·`데모로 돌아가기`·`닫기`=`#closeCfg`) 그대로. 닫기 버튼명 `#closeSettings`→`#closeCfg`.
- 목차 동기화 보강: 선택한 항목이 폴더면 그 폴더 자신의 `.kids`까지 펼쳐(`▾`) 직계 하위 항목이 바로 보이게 함(초기 진입·홈 이동 때 `AI 공통 작업실`의 `##사용자 지침`·`01_AI사내미디어`·`02_소설리메이크` 등이 바로 노출).
- 폴더 뷰: 상단 `[모아서 보기]` 버튼 + `[ ] 이 폴더는 항상 모아서 보기` 체크박스(및 모아보기의 `목록으로` 버튼)를 없애고, **단일 `모아서 보기` 토글 스위치**(`#collectToggle`, `role=switch`, 34×20 단색 트랙)로 통합. 폴더 제목 `h1`과 같은 줄 우측 끝(`.folderBar`, `flex-wrap`으로 모바일 줄바꿈 허용)에 배치. OFF→ON 시 `collectFolders[id]=1` 저장 후 바로 모아보기 렌더(`loadCollect`), ON→OFF 시 `collectFolders`에서 제거 후 하위 목록으로 복귀(이전 목록 항목 있으면 `history.back()`). `collectFolders` 키·자동 모아보기(재진입) 동작 유지. 데모 모드에서도 로컬 샘플(`demoFolderItems`)로 모아보기 토글이 동작.
- `Code.gs`: `buildTree_` 파일 노드에 `modifiedTime: f.getLastUpdated().toISOString()` 추가(1줄). `index.html`은 타임스탬프 필드가 없어도 오류 없이 동작.
- 무변경: `localStorage` 키(`dwv_api`, `dwv_token`, `dwv_theme`, `dwv_fs`, `dwv_cache_*`, `collectFolders`), `SHEET_TEMPLATE(_OVERRIDES)`, v0.7 뒤로가기(`popstate`)·오버레이 히스토리·캐시/새로고침·모아보기, `sw.js`, `manifest.json`, 아이콘. 컬러 이모지 없음·단색 SVG·`word-break: keep-all` 유지.
- 검증: 헤드리스 Chromium(데스크톱 1440·모바일 390) 모의 API·구 API·데모·실서버 라이브에서 상단 바 한 줄 정렬·가로 스크롤 0, 홈·뒤로·새로고침, 설정 모달(글자·테마·데모), 최근 24시간 탭(필터·제외·정렬·클릭 이동·구버전 안내), 목차 폴더 자체 펼침, v0.7 회귀 항목 통과.

## v0.8.1 (2026-12-30)
- 상단 바(`#top`)의 풀 경로 브레드크럼(`#crumb`) 제거 — 상단 바는 `목차`(모바일)·우측 아이콘 버튼만 남아 한 줄 유지.
- 본문/폴더/시트 최상단·제목(`h1`) 바로 윗줄에 `.metaRow` 추가. 왼쪽은 루트(최상위 root 폴더)와 현재 자신을 제외한 중간 폴더 경로(`폴더A / 폴더B`)를 `text-overflow:ellipsis` 한 줄로 표시하고 각 폴더 이름은 클릭 시 해당 폴더로 이동(`data-goto-id`, `#inner` 클릭 위임). 화살표 없음. 중간 폴더가 없으면(예: `AI 공통 작업실`) 왼쪽은 빈 자리만 유지.
- `모아서 보기` 토글(`#collectToggle`)은 폴더 뷰(일반 목록·모아보기)에서만 `.metaRow` 오른쪽에 고정 표시, 문서/시트 뷰에서는 토글 없이 경로만 표시. 제목 `h1`이 여러 줄로 길어져도 토글은 `.metaRow` 안에서 우측 상단 고정(같은 줄 밀림 없음).
- 토글은 스위치만 표시(보이는 `모아서 보기` 텍스트 제거, `aria-label="모아서 보기"`·`title="모아서 보기"`·`role="switch"` 유지). 터치 영역 44×30.
- 무변경: v0.8 상단 바 버튼(`#backBtn`·`#homeBtn`·`#refreshBtn`·`#openOrig`·`#cfgBtn`), 최근 24시간 탭, 설정 모달(글자 크기·테마), `AI 공통 작업실` 시작 화면, 뒤로가기 `popstate`·오버레이 히스토리, `collectFolders` 저장·자동 모아보기, `Code.gs`, `sw.js`, `manifest.json`, 아이콘, localStorage 키.
- 검증: 헤드리스 Chromium(데스크톱 1440·모바일 390) 데모·모의 API 99항목 통과 — 상단 바 한 줄·`#crumb` 없음, 중간 폴더 경로(링크 ID·구분자`/`), 클릭 이동·뒤로가기, 긴 제목 2~3줄에서도 토글 `.metaRow` 고정·우측 정렬, 긴 경로 `ellipsis`(데스크톱 852px/669px·모바일 852px/307px), 문서/시트 토글 없음, 루트 폴더 왼쪽 빈 자리, 페이지 가로 스크롤 0, 콘솔 오류 0.

## v0.8.2 (2026-12-30)
- 표시용 이름 함수 `cleanName()` 추가: 이름 맨 앞의 `#` 연속 기호(`^#+\s*`)와 숫자+밑줄 접두사(`^\d+_\s*`)를 빈 문자열이 될 때까지 반복 제거하고 `.md`/`.txt` 확장자를 숨김(예: `##사용자 지침`→`사용자 지침`, `01_AI사내미디어(구 선수노트미디어)`→`AI사내미디어(구 선수노트미디어)`, `02_소설리메이크_시나리오 작업노트`→`소설리메이크_시나리오 작업노트`, `90_보류된 프로젝트`→`보류된 프로젝트`, `#01_연쇄`→`연쇄`). 접두사 제거 후 빈 문자열이면 원본 이름을 그대로 반환. `01 기본 응답 및 협업`처럼 밑줄 없는 숫자+공백 제목은 훼손하지 않음. 원본 `name`·트리/목록 데이터·정렬 순서는 그대로.
- 적용 범위: 왼쪽 사이드바 트리(항목 이름·title), `최근 24시간` 탭(문서명·상위 폴더 경로), 본문 폴더 목록 카드, 폴더/시트 상단 제목 `h1`, 본문 상단 `.metaRow` 경로 링크(text/title/aria-label), 모아서 보기 각 항목 소제목, 문서 첫 `h1`(문서 제목), `document.title`(`이름 · AI작업방`), `AI 공통 작업실` 시작 폴더 탐색, 시트 템플릿 제목 매칭. 시트 탭 이름 등 시트 내부 데이터는 원본 유지.
- 사이드바 트리 디자인: `.kids`의 `border-left` 세로 가이드 선과 `.item.sel::before` 파란 세로 강조선을 모두 삭제 — 윈도우 탐색기처럼 세로 선 없이 16px 일정 간격 들여쓰기와 연한 선택 배경(`--sel`)·굵은 이름·포인트색 아이콘만 사용. `.item` 왼쪽 패딩 1.5px로 화살표/아이콘 위치를 정돈.
- 무변경: `Code.gs`, `sw.js`, `manifest.json`, 아이콘, localStorage 키(`dwv_*`, `collectFolders`), `SHEET_TEMPLATE(_OVERRIDES)`, `history`/뒤로가기·오버레이·모아보기 로직, 컬러 이모지 없음·단색 SVG.
- 검증: 헤드리스 Chromium(데스크톱 1440·모바일 390) 모의 API로 82항목 통과 — `cleanName` 단위 케이스 13, 트리·폴더 목록 정렬 순서 유지와 접두사 숨김, 폴더/문서/시트 `h1`·`.metaRow` 경로·모아서 보기·최근 24시간 탭(이름·경로·시간순), `document.title`, 트리 세로 선 0·단계별 16px 들여쓰기·선택 강조선 0(배경만), 가로 스크롤 0, 콘솔 오류 0.

## v0.9 (2026-12-30)
- 폴더 화면 보기 전환 버튼 `#viewModeBtn` 추가: `.metaRow` 오른쪽 `#collectToggle` 스위치 바로 왼쪽(`.metaCtl` 묶음, 간격 2px)에 30×30px 슬림 단색 아이콘 버튼. 목록 보기(list)에선 그리드(2×2 사각형) 아이콘·`title`/`aria-label`="큰 아이콘 보기로 전환", 큰 아이콘(그리드) 보기에선 리스트(가로 3줄) 아이콘·"목록 보기로 전환". 아이콘은 CSS 마스크(`--i-grid`·`--i-list`) 단색 SVG.
- 노출 범위: 일반 폴더 목록 뷰에서만 표시. `모아서 보기` 토글이 켜진 모아보기(`on=true`)와 문서·시트 뷰(`showToggle=false`)에서는 버튼·컨트롤 묶음 없이 기존처럼 `.metaRow` 경로만 표시. 모아보기 OFF로 돌아오면 선택해 둔 보기 방식으로 복귀.
- 보기 방식 저장: `localStorage` 키 `dwv_folder_view`(`list` 기본 | `grid`), `setFolderView()`로 저장. 새로고침·다른 폴더 이동·뒤로/홈 이동 후에도 유지. 버튼 클릭 시 현재 폴더를 즉시 다시 렌더(히스토리 미추가).
- 큰 아이콘(그리드) 보기 `.folderGrid` + `.gridCard`(버튼): 데스크톱은 `repeat(auto-fill, minmax(136px, 1fr))`·간격 12px(1440px·720px 본문에서 4열), 모바일(≤760px)은 3열 `minmax(0,1fr)`·간격 10px. 카드는 세로 중앙 정렬, 호버/터치 시 `--hover` 배경·`--line2` 테두리, 아이콘 `--accent` 강조, 클릭 시 즉시 이동.
- 큰 아이콘(48px 데스크톱 / 44px 모바일, `viewBox 0 0 48 48`, `currentColor` 단색 SVG, 컬러 이모지·`<img>` 없음): `GRID_ICONS.folderFull`(하위 항목 있는 폴더 — 폴더 안쪽에 접힌 문서가 끼어 있는 탐색기 느낌), `folderEmpty`(빈 폴더), `doc`(문서), `md`(M 표시 문서), `sheet`(표 격자 시트). `gridIconFor(node)`가 타입·`children.length`로 선택.
- 이름 `.gridName`: 아이콘 아래 중앙 정렬(`text-align:center`), `cleanName` 적용, `-webkit-line-clamp:3`로 최대 3줄 말줄임(긴 이름 자연 줄바꿈·잘림·겹침 없음), `title`에 전체 이름.
- 무변경: `Code.gs`, `sw.js`, `manifest.json`, 아이콘, 기존 `localStorage` 키(`dwv_api`, `dwv_token`, `dwv_theme`, `dwv_fs`, `dwv_cache_*`, `collectFolders`), `SHEET_TEMPLATE(_OVERRIDES)`, v0.8.2 `cleanName`·세로 선 없는 트리, 상단 바, 최근 24시간 탭, 설정 모달, 뒤로가기 `popstate`·오버레이 히스토리.
- 검증: Playwright 헤드리스 Chromium(데스크톱 1440·모바일 390 × 다크/라이트, 모의 API + 데모 모드) 87항목 통과 — 전환 버튼 위치·30×30·아이콘/라벨 스왑, 목록↔그리드 토글, `dwv_folder_view` 저장·리로드·폴더 이동 유지, 모아보기 ON 시 버튼 숨김·OFF 복귀, 문서/시트 숨김, 그리드 4열(데스크톱)/3열(모바일)·간격 12/10px, 폴더(하위 있음/빈 폴더)·문서·시트·md 아이콘 구분·48/44px, 긴 이름 2~3줄 말줄임·오버플로 없음, 호버 강조, 가로 스크롤 0, 콘솔 오류 0.

## v1.0 (2026-12-30)
- 상단 바(`#top`) 검색(필터) 추가: **데스크톱**은 `#top` 왼쪽 빈 공간에 슬림 인라인 검색창 `#searchInput`(placeholder `검색...`, 높이 30px·13px, `#searchWrap` 최대 420px, 왼쪽 돋보기 `.searchIco`)을 배치하고, **모바일(≤760px)**은 `#topRight` 맨 왼쪽(`목차` 옆)에 30×30 단색 돋보기 아이콘 버튼 `#searchToggleBtn`(`--i-search` 마스크)을 두고 누르면 `#top.search-open`으로 상단 바 둘째 줄(`#searchWrap` order:3, flex-basis 100%)에 슬림 검색 바가 열린다. 모바일 한 줄 레이아웃(목차 + 우측 버튼 5개)은 그대로 유지.
- 검색 동작: 이미 불러온 `currentTree` 메모리만 사용해 서버 통신 없이 타이핑 즉시 필터. `cleanName`과 원본 이름(접두사 `#`·`01_`·확장자 포함) 모두 대소문자 무관 매칭. 입력창 아래 드롭다운 `#searchPanel`에 매칭된 폴더·문서·시트·md를 단색 SVG 아이콘 + `cleanName` + 짧은 상위 경로로 표시하고, 관련도(완전 일치 > 앞글자 일치 > 포함)×최신 수정일순으로 최대 30건(헤더에 총 건수, 30건 초과 시 "상위 30건 표시 (총 N건)"). 항목 클릭 또는 Enter 시 즉시 이동하고 검색을 닫으며, `×` 지우기 버튼 `#searchClear`, `Escape`/바깥 클릭 시 닫힘, ↑↓로 결과 선택. 트리에서 이름 같은 폴더에 가려진 중복 문서는 검색에서도 제외.
- 폰트·선명도: `KoPubDotum` 웹폰트 링크와 `-webkit-font-smoothing: antialiased` 제거. `<head>`에 공식 Pretendard Variable CDN(`pretendard@v1.3.9/dist/web/variable/pretendardvariable.min.css`) 연결, `body` `font-family`를 `"Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, "Apple SD Gothic Neo", "Segoe UI", "Malgun Gothic", sans-serif`로 변경.
- 수정 날짜 표시: 문서·시트 본문은 `.metaRow`(디렉토리 경로) 바로 아래·제목 `h1` 위 한 칸에 `.docMeta` — `수정 YYYY.MM.DD HH:mm`(예: `수정 2026.12.30 10:15`), `--muted` 12.5px, **우측 정렬**(`text-align:right`), `title`에 `YYYY-MM-DD HH:mm`. `modifiedTime`(또는 `updatedAt`/`lastUpdated`/`modifiedAt`/`createdTime`)이 없는 구버전 데이터·데모 항목은 표시하지 않음. 폴더 목록(리스트 뷰)은 각 행 오른쪽 `>` 셰브론 바로 앞에 짧은 날짜 `.cd`(`12.30`, `--muted` 11.5px, `flex-shrink:0`, `title` 전체 일시)을 표시.
- 폴더 정렬 전환 `#sortBtn`: `.metaRow` 오른쪽 `.metaCtl` 안 `#viewModeBtn` 왼쪽에 30×30 단색 SVG 아이콘 버튼. 기본 `name` = `a0a25a9`의 폴더·문서 통합 자연 이름순(`String(name).localeCompare(..., "ko", {numeric:true})` — 숫자 접두사 `00_`·`01_`·`50_` 순서와 가나다를 폴더/문서 구분 없이 함께 정렬, 사이드바 트리 자식 순서와 폴더 목록·큰 아이콘(그리드) 목록 모두 같은 순서) → 클릭 시 `recent`(수정일 내림차순, 날짜 없는 항목은 뒤, 수정일이 같으면 같은 이름순) — 목록·그리드 보기에 모두 적용. `localStorage` `dwv_folder_sort`(`name`|`recent`)에 저장해 새로고침·폴더 이동에도 유지. `title`/`aria-label`/`aria-pressed`로 현재 상태와 전환 방향 안내("이름순 정렬 중 · 최신순으로 전환" ↔ "최신순 정렬 중 · 이름순으로 전환"), `recent`일 때 시계 아이콘(`--i-sort-recent`)과 포인트색. `모아서 보기` ON·문서·시트 뷰에서는 숨김.
- 무변경: `Code.gs`, `sw.js`, `manifest.json`, 아이콘, 기존 `localStorage` 키(`dwv_api`, `dwv_token`, `dwv_theme`, `dwv_fs`, `dwv_cache_*`, `collectFolders`, `dwv_folder_view`), `SHEET_TEMPLATE(_OVERRIDES)`, `cleanName` 규칙, 뒤로가기 `popstate`·오버레이 히스토리·모아서 보기·최근 24시간 탭·설정 모달, 컬러 이모지 없음·단색 SVG·`word-break: keep-all`.
- 동시 작업 충돌 정리(2026-12-30 13:30→13:45): 같은 시각 원격 `main`에 뽀리가 올린 `a0a25a9`(폴더·문서 이름순 정렬 — 숫자 접두사 순서 반영, 사용자 요청)가 v0.9 그리드 보기 코드(`#viewModeBtn`·`.folderGrid`·`dwv_folder_view`)를 함께 삭제해 둔 상태였음. `a0a25a9` 위에 v1.0을 리베이스하며 **그리드 보기는 복원**하고 **`a0a25a9`의 `localeCompare("ko",{numeric:true})` 이름순 정렬은 사이드바 트리와 `name` 모드(목록·그리드)에 그대로 살려** 모두 공존시킴(사용자 지시: `name` = 폴더·문서 통합 숫자/가나다 정렬, `recent` = 수정일 최신순).
- 검증: Playwright 헤드리스 Chromium(데스크톱 1440·모바일 390 × 다크/라이트, 모의 API + 데모 모드) 108항목 통과 — 검색 필터·원본 이름/대소문자 무관 매칭·관련도/최대 30건/총 건수·`×`/Escape/바깥 클릭/Enter·클릭 이동·서버 통신 0, 모바일 돋보기 토글·둘째 줄 검색 바·한 줄 레이아웃 유지, Pretendard Variable 로드·`antialiased` 제거, `.docMeta` 위치(metaRow 아래·h1 위)·우측 정렬·색/크기·시트/데모/날짜 없음 처리, 목록 `.cd` 날짜 위치·크기·flex-shrink·긴 이름 말줄임, `#sortBtn` 위치·30×30·아이콘/라벨/상태·이름순↔최신순 전환·동률 이름순·`dwv_folder_sort` 저장·리로드 유지·그리드 공통·모아보기/문서/시트 숨김, 가로 스크롤 0, 콘솔 오류 0. 대표 스크린샷: `tmp/soul-studio-qa/v10shots/`.

## v1.0.1 (2026-12-30)
- 폴더 항목에도 마지막 수정 날짜 표시(사용자 추가 요청): `Code.gs`는 무변경 — `index.html`에서 트리를 읽은 뒤 `computeLatestMods(tree)`가 각 폴더 노드의 `_latestMod`를 계산(폴더 자체 수정시각 `modifiedTime`/`updatedAt`/`lastUpdated`/`modifiedAt`, 없으면 `createdTime`도 함께 비교 + 하위 모든 문서·시트·폴더의 `_latestMod` 중 가장 최신 값). 새 트리·캐시된 트리·캐시 후 백그라운드 갱신·데모 트리 경로 모두에서 계산.
- `nodeModTs(n)`가 `_latestMod`를 우선 사용 → ① 폴더 목록(리스트 뷰) 오른쪽 `>` 앞 `.cd` 짧은 날짜(`12.30`, `title`은 전체 일시), ② 폴더 뷰(목록·큰 아이콘·모아서 보기) `.metaRow` 바로 아래·`h1` 위 `.docMeta`(`수정 YYYY.MM.DD HH:mm`, 우측 정렬), ③ `최신순(recent)` 정렬에 모두 동일하게 반영(폴더가 하위 최신 문서 시각으로 문서들과 함께 최신순 정렬). 수정시각이 하나도 없는 빈 폴더·날짜 없는 문서는 미표시(최신순에선 맨 뒤).
- 검증: Playwright 헤드리스 Chromium 로컬 114항목 통과 — 폴더 목록 날짜 = 하위 최신 문서(예: `AI사내미디어` 5분 전, `소설리메이크_시나리오 작업노트` 8분 전), 폴더 뷰 `.docMeta`(예: `설정` 8분 전) 우측 정렬·위치, 빈 폴더 미표시, recent 정렬에서 폴더가 하위 최신 시각으로 섞임, 리로드(캐시) 경로·데모 트리 포함, 가로 스크롤 0·콘솔 오류 0. 스크린샷: `tmp/soul-studio-qa/v10shots/`, `v10shots_live/`.

## v1.0.2 (2026-12-30)
- 사고 복구·병합: 같은 날 14:04 뽀리가 `1030c10`·`2d41e19`를 올리며 옛 v0.8.2 베이스 `index.html`을 덮어써 v0.9~v1.0.1 기능(상단 검색·Pretendard Variable 폰트·큰 아이콘(그리드) 보기·이름순/최신순 정렬 전환·문서/폴더 수정 날짜 표시·폴더 `_latestMod` 계산)이 모두 사라졌던 것을 `9d8e7ed`(v1.0.1) 기준으로 되살림. `index.html`은 v1.0.1 그대로 위에 뽀리 두 커밋의 '표지 문서' 로직만 다시 얹음. KoPubDotum 폰트 링크·`-webkit-font-smoothing`은 v1.0처럼 되돌림(적용 안 함).
- 병합한 표지 문서 로직(원 커밋 `1030c10`·`2d41e19`):
  - 사이드바 트리(`renderTree`): 자식 문서의 표시 이름이 부모 폴더 이름과 같으면(예: `02_소설리메이크_시나리오 작업노트` 폴더 안의 같은 이름 `.md` 표지 문서) 트리에서 숨김.
  - 폴더 목록(`showFolder`): 같은 규칙으로 폴더 자신과 이름이 같은 표지 문서를 목록·큰 아이콘(그리드) 보기 모두에서 숨김(문서·시트·폴더와 같은 정렬·수정 날짜 표시는 그대로).
  - 폴더 열기(`openNode`): 폴더 안 표지 문서도 폴더 본문으로 표시 — 부모 폴더 안 형제 문서(`node._parent.children`, 기존 v0.8.2 규칙)가 없으면 폴더 안 자식 문서(`node.children`)에서 표시 이름이 같은 문서를 찾아 `#folderBody`에 본문 렌더(첫 제목 줄·링크 줄 제거, `metaRow`·`.docMeta`·`h1`은 폴더 기준 유지).
  - 표시 이름 비교는 `cleanName` 기준으로 통일: `##03_설정`처럼 `#`와 숫자 접두사가 겹친 표지 문서도 `03_설정` 폴더의 표지로 인식(기존 한 번만 지우던 정규식 보완). 형제 폴더와 이름 같은 문서 숨김(v0.8.2)도 같은 기준 적용.
  - 검색(`searchNodeList`): v1.0의 "트리에서 가려진 중복 문서는 검색에서도 제외" 원칙에 맞춰, 부모 폴더와 이름 같은 표지 문서도 검색 결과에서 제외.
  - 보기 전환·정렬 전환(`#viewModeBtn`·`#sortBtn`): `showFolder` 직접 재렌더 대신 `openNode(..., {noHistory:true})`로 다시 열어 표지 문서 본문이 토글 뒤에도 유지(히스토리 추가 없음).
- 무변경: `Code.gs`, `sw.js`, `manifest.json`, 아이콘, `localStorage` 키, v1.0.1의 나머지 기능·디자인(CSS·Pretendard·검색·정렬·날짜).
- 히스토리: `origin/main`(`2d41e19`) 위에 일반 커밋으로 얹어 fast-forward 푸시(force push 없음).
- 검증: Playwright 헤드리스 Chromium — ① v1.0/v1.0.1 회귀 114항목 전부 통과(검색·Pretendard 로드·큰 아이콘 보기·이름순/최신순·문서/폴더 수정 날짜·모바일·데모), ② 표지 문서 전용 44항목 전부 통과(트리 숨김 3종 `.md`·`##`·같은 이름, 폴더 목록·그리드 숨김, 폴더 본문 표시, 그리드/정렬 전환 후에도 유지, 뒤로가기 시 복원, 검색 제외, 데스크톱 1440·모바일 390 가로 스크롤 0·콘솔 오류 0). 스크립트: `tmp/soul-studio-qa/v102_regress.py`, `v102_cover.py`, 스크린샷 `tmp/soul-studio-qa/v102shots/`. 라이브 배포본(`https://bluefunky83-jpg.github.io/soul-studio/`) 재검증은 별도 보고.
