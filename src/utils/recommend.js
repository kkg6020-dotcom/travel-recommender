// 선택한 카테고리·동행 조건에 맞는 여행지를 점수순으로 추천하는 순수 함수
//
// 동작 규칙:
//   1) 동행이 맞는 곳만 남긴다
//   2) 선택한 카테고리와 겹치는 개수로 점수를 매긴다
//   3) 점수 0인 곳은 제외한다
//   4) 점수 내림차순으로 정렬하되, 동점은 매번 무작위로 섞는다
//   5) 상위 limit개만 반환한다
export function recommend(places, selectedCategories, companion, limit = 5) {
  return places
    .filter((p) => p.companions.includes(companion))
    .map((p) => ({
      ...p,
      score: p.categories.filter((c) => selectedCategories.includes(c)).length,
      jitter: Math.random(),
    }))
    .filter((p) => p.score > 0)
    .sort((a, b) => b.score - a.score || a.jitter - b.jitter)
    .slice(0, limit);
}
