/** 주 소정근로 40시간 — 이걸 넘긴 시간부터 '초과'로 노랑 표시(홈 주간 누적, 통계 주별 막대 공통). */
export const WEEKLY_OVERTIME_THRESHOLD_HOURS = 40;

/** 주간 근무시간 중 40h 초과분을 "Xh Ym"으로. 초과가 없으면 null. */
export function formatWeeklyOvertime(hours: number): string | null {
  const overMinutes = Math.round((hours - WEEKLY_OVERTIME_THRESHOLD_HOURS) * 60);
  if (overMinutes <= 0) return null;
  return `${Math.floor(overMinutes / 60)}h ${overMinutes % 60}m`;
}
