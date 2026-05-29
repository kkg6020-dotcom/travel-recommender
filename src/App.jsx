// 앱의 전체 상태(선택·결과)와 화면 흐름을 관리하는 메인 컴포넌트
import { useState, useRef } from 'react';
import { CATEGORIES } from './data/categories';
import { COMPANIONS } from './data/companions';
import { DURATIONS } from './data/durations';
import { PLACES } from './data/places';
import { recommend } from './utils/recommend';
import ChipSelector from './components/ChipSelector';
import ResultList from './components/ResultList';

export default function App() {
  // 사용자가 고른 카테고리(여러 개)·동행(하나)·기간(하나, 선택사항)과 추천 결과
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [companion, setCompanion] = useState(null);
  const [duration, setDuration] = useState(null); // null이면 기간 무관
  const [results, setResults] = useState(null); // null이면 아직 추천 전
  const resultsRef = useRef(null);

  // 기간은 선택사항이라 추천 활성화 조건에 넣지 않는다 (카테고리·동행만 필수)
  const ready = selectedCategories.length > 0 && companion !== null;

  // 카테고리는 토글(있으면 빼고 없으면 더함)
  const toggleCategory = (id) => {
    setSelectedCategories((prev) =>
      prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id]
    );
  };

  // 동행은 단일 선택(같은 걸 다시 누르면 해제)
  const selectCompanion = (id) => {
    setCompanion((prev) => (prev === id ? null : id));
  };

  // 기간도 단일 선택(같은 걸 다시 누르면 해제 = 기간 무관)
  const selectDuration = (id) => {
    setDuration((prev) => (prev === id ? null : id));
  };

  // 추천 버튼: 결과를 계산해 상태에 담고 결과 영역으로 부드럽게 스크롤
  const handleRecommend = () => {
    setResults(recommend(PLACES, selectedCategories, companion, duration));
    setTimeout(() => {
      resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 80);
  };

  return (
    <div className="container">
      <header className="header">
        <div className="label">where to · 어디로 갈까</div>
        <h1>
          오늘은 <span className="pop">어디로</span>
          <br />
          <span className="pop pop2">떠나</span>
          <span className="pop pop3">볼까</span>?
        </h1>
        <p>마음에 드는 키워드와 동행, 기간을 골라주세요. 딱 맞는 국내 여행지를 골라 드릴게요.</p>
      </header>

      <section className="section">
        <div className="section-label">
          <span className="num">1</span>
          <span className="ko">어떤 여행을 원하세요?</span>
        </div>
        <ChipSelector
          items={CATEGORIES}
          selected={selectedCategories}
          onSelect={toggleCategory}
          multi
          variant="category"
        />
      </section>

      <section className="section">
        <div className="section-label">
          <span className="num">2</span>
          <span className="ko">누구와 함께 가나요?</span>
        </div>
        <ChipSelector
          items={COMPANIONS}
          selected={companion}
          onSelect={selectCompanion}
          variant="companion"
        />
      </section>

      <section className="section">
        <div className="section-label">
          <span className="num">3</span>
          <span className="ko">며칠 다녀올까요?</span>
          <span className="optional">선택사항</span>
        </div>
        <ChipSelector
          items={DURATIONS}
          selected={duration}
          onSelect={selectDuration}
          variant="duration"
        />
      </section>

      <div className="cta">
        <button onClick={handleRecommend} disabled={!ready}>
          여행지 추천받기
        </button>
        <span className="hint">
          {ready ? '준비됐어요! 추천을 받아보세요.' : '카테고리와 동행을 모두 골라주세요.'}
        </span>
      </div>

      {/* 추천 결과는 버튼을 한 번 누른 뒤에만 보인다 */}
      <div ref={resultsRef}>{results !== null && <ResultList places={results} />}</div>

      <div className="footer">made with care · React</div>
    </div>
  );
}
