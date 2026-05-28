// 추천 결과를 카드 그리드로 그리는 컴포넌트 — 결과가 없으면 빈 상태 메시지를 보여준다
import PlaceCard from './PlaceCard';

export default function ResultList({ places }) {
  return (
    <div className="results">
      <div className="results-header">
        <h2>여행 제안</h2>
        {places.length > 0 && <span className="count">{places.length} PLACES</span>}
      </div>

      {places.length === 0 ? (
        <div className="empty">
          <p>
            앗, 딱 맞는 곳을 못 찾았어요.
            <br />
            다른 조합으로 다시 시도해볼까요?
          </p>
        </div>
      ) : (
        <div className="cards">
          {places.map((place, i) => (
            <PlaceCard key={place.name} place={place} index={i} />
          ))}
        </div>
      )}
    </div>
  );
}
