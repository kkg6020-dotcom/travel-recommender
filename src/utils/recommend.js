// 선택한 카테고리·동행·기간 조건에 맞는 여행지를 점수순으로 추천하는 순수 함수
//
// 동작 규칙:
//   1) 동행이 맞는 곳만 남긴다
//   2) 기간을 골랐다면, 소요시간으로 분류한 기간이 일치하는 곳만 남긴다 (안 골랐으면 건너뜀)
//   3) 선택한 카테고리와 겹치는 개수로 점수를 매긴다
//   4) 점수 0인 곳은 제외한다
//   5) 점수 내림차순으로 정렬하되, 동점은 매번 무작위로 섞는다
//   6) 상위 limit개만 반환한다
import { classifyDuration } from '../data/durations';

export function recommend(places, selectedCategories, companion, duration, limit = 5) {
  return places
    .filter((p) => p.companions.includes(companion))
    .filter((p) => !duration || classifyDuration(p.hours) === duration)
    .map((p) => ({
      ...p,
      score: p.categories.filter((c) => selectedCategories.includes(c)).length,
      jitter: Math.random(),
    }))
    .filter((p) => p.score > 0)
    .sort((a, b) => b.score - a.score || a.jitter - b.jitter)
    .slice(0, limit);
}
