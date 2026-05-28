# 오늘은 어디로 — 국내 여행지 추천

카테고리와 동행을 고르면 어울리는 국내 여행지 3~5곳을 추천하는 웹앱.

## 실행 방법

```bash
npm install      # 처음 한 번만: 의존성 설치
npm run dev      # 개발 서버 실행 → 터미널에 뜨는 http://localhost:5173 열기
```

빌드(배포용 파일 만들기):

```bash
npm run build    # dist/ 폴더에 결과물 생성
npm run preview  # 빌드 결과물 미리보기
```

## 폴더 구조

```
src/
├── main.jsx              앱 진입점 (#root에 마운트)
├── App.jsx               전체 상태와 화면 흐름 관리
├── index.css            모든 스타일 (CSS 변수 + 컴포넌트 스타일)
├── data/                데이터 (화면과 분리)
│   ├── categories.js    카테고리 9개 (색·아이콘 포함)
│   ├── companions.js    동행 4종
│   └── places.js        여행지 70곳
├── components/          화면 조각
│   ├── ChipSelector.jsx 카테고리·동행 칩 선택 UI
│   ├── PlaceCard.jsx    여행지 카드 한 장
│   └── ResultList.jsx   추천 결과 목록
└── utils/
    └── recommend.js     추천 로직 (순수 함수)
```

## 핵심 설계

- **데이터와 화면 분리**: 여행지를 추가하려면 `src/data/places.js`만 수정하면 된다.
- **추천 로직 분리**: 추천 규칙은 `src/utils/recommend.js`에 모여 있어 화면을 건드리지 않고 바꿀 수 있다.
- **컴포넌트 분리**: 카드 디자인을 바꾸려면 `PlaceCard.jsx`만 보면 된다.

## 다음 단계 — Git 시작하기

이 프로젝트를 버전 관리하려면 폴더에서 아래를 실행한다. (`.gitignore`는 이미 준비됨)

```bash
git init
git add .
git commit -m "feat: 국내 여행지 추천 앱 초기 버전"
```

GitHub에 올리려면 빈 저장소를 만든 뒤:

```bash
git remote add origin <저장소 주소>
git branch -M main
git push -u origin main
```
