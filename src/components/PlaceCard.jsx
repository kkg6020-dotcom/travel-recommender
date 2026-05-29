// 여행지 한 곳을 카드로 그리는 컴포넌트 — 그라데이션 썸네일, 설명, 태그, 소요시간, 지도 링크
import { CATEGORIES } from '../data/categories';

// 소요시간(시간 단위 소수)을 "2시간 30분" 같은 한국어 표기로 바꾼다
function formatHours(h) {
  const hour = Math.floor(h);
  const min = Math.round((h - hour) * 60);
  if (hour === 0) return `${min}분`;
  if (min === 0) return `${hour}시간`;
  return `${hour}시간 ${min}분`;
}

export default function PlaceCard({ place, index }) {
  // 이 장소가 가진 카테고리들의 전체 정보(색·아이콘)를 찾아둔다
  const catObjs = place.categories
    .map((id) => CATEGORIES.find((c) => c.id === id))
    .filter(Boolean);

  // 썸네일 그라데이션: 첫 두 카테고리 색을 섞는다 (하나뿐이면 같은 색)
  const c1 = catObjs[0].color;
  const c2 = (catObjs[1] || catObjs[0]).color;
  const icon = catObjs[0].icon;

  // 소요시간 라벨: 차로 가는 곳은 "🚗 대전에서 약 N", 못 가는 섬은 transport 표기
  const travelLabel =
    place.hours === null ? place.transport : `🚗 대전에서 약 ${formatHours(place.hours)}`;

  // 네이버 지도 장소명 검색 링크
  const mapUrl = `https://map.naver.com/p/search/${encodeURIComponent(place.name)}`;

  // 카드 등장 애니메이션을 순서대로 지연시킨다
  const cardStyle = {
    animationDelay: `${index * 80}ms`,
    '--card-grad': `linear-gradient(135deg, ${c1}, ${c2})`,
  };

  return (
    <div className="card" style={cardStyle}>
      <div className="thumb">
        <span className="icon">{icon}</span>
      </div>
      <div className="body">
        <div className="region">{place.region}</div>
        <h3>{place.name}</h3>
        <div className="travel">{travelLabel}</div>
        <p>{place.desc}</p>
        <div className="tags">
          {catObjs.map((c) => (
            <span key={c.id} className="tag" style={{ background: c.color }}>
              {c.ko}
            </span>
          ))}
        </div>
        <a className="map-link" href={mapUrl} target="_blank" rel="noopener noreferrer">
          <span className="pin">📍</span>네이버 지도에서 보기
        </a>
      </div>
    </div>
  );
}
