// 칩(둥근 버튼) 목록을 그리는 재사용 컴포넌트 — 다중 선택과 단일 선택을 모두 처리한다
export default function ChipSelector({ items, selected, onSelect, multi, variant }) {
  // 현재 칩이 선택된 상태인지 판단: 다중이면 배열 포함 여부, 단일이면 값 일치
  const isActive = (id) => (multi ? selected.includes(id) : selected === id);

  return (
    <div className="chips">
      {items.map((item) => {
        const active = isActive(item.id);
        // category 외의 variant(companion·duration 등)는 클래스로 붙어 CSS에서 색을 입힌다
        const variantClass = variant && variant !== 'category' ? ` ${variant}` : '';
        const className = `chip${variantClass}${active ? ' active' : ''}`;

        // 카테고리 칩은 선택 시 고유 색으로 채운다 (동행 칩은 CSS에서 일괄 처리)
        const style = variant === 'category' && active ? { background: item.color } : undefined;

        return (
          <button key={item.id} className={className} style={style} onClick={() => onSelect(item.id)}>
            {variant === 'category' && (
              <span className="dot" style={{ background: item.color }} />
            )}
            {item.ko} <span className="en">{item.en}</span>
          </button>
        );
      })}
    </div>
  );
}
