/**
 * S03/S07 주간 누적 근무시간 바 — track(연한 회색) 위에 mint 색 fill.
 * overFromPercent(주 40h 지점)를 넘긴 부분은 노랑(accent)으로 칠한다.
 */
export function MobileProgressBar({ percent, overFromPercent = 100 }: { percent: number; overFromPercent?: number }) {
  const clamped = Math.min(100, Math.max(0, percent));
  const base = Math.min(clamped, overFromPercent);
  const over = clamped - base;
  return (
    <div className="flex h-1 w-full overflow-hidden rounded-full bg-[var(--mobile-color-track-bg)]">
      <div className={`h-1 bg-[var(--mobile-color-mint)] ${over > 0 ? "rounded-l-full" : "rounded-full"}`} style={{ width: `${base}%` }} />
      {over > 0 && <div className="h-1 rounded-r-full bg-[var(--mobile-color-accent)]" style={{ width: `${over}%` }} />}
    </div>
  );
}
