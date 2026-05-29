// 여행 기간 선택지 — 대전 기준 소요시간(hours)으로 자동 분류한다
// maxHours: 이 기간에 어울리는 최대 소요시간 (carFree=차로 못 가는 곳 포함 여부)
export const DURATIONS = [
  { id: 'day',   ko: '당일치기',  en: 'day trip',  desc: '대전에서 가까운 곳' },
  { id: 'one',   ko: '1박 2일',   en: '1 night',   desc: '중간 거리' },
  { id: 'long',  ko: '2박 이상',  en: '2+ nights', desc: '멀거나 섬' },
];

// 소요시간(hours)을 기간 id로 분류한다. null(차로 못 가는 섬)은 항상 'long'.
export function classifyDuration(hours) {
  if (hours === null) return 'long';
  if (hours <= 2) return 'day';
  if (hours <= 3) return 'one';
  return 'long';
}
