const pad = (n) => String(n).padStart(2, '0')

// toISOString()은 UTC 기준이라 한국의 오전 9시 이전에는 어제 날짜가 된다. 그래서 직접 만든다.
export function today() {
  const d = new Date()
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
}

export function formatDate(dateString) {
  const [y, m, d] = dateString.split('-').map(Number)
  const weekday = '일월화수목금토'[new Date(y, m - 1, d).getDay()]
  return `${y}년 ${m}월 ${d}일 (${weekday})`
}

// '2026-12' 형식의 달을 offset개월 옮긴다.
export function shiftMonth(month, offset) {
  const [y, m] = month.split('-').map(Number)
  const d = new Date(y, m - 1 + offset, 1)
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}`
}

export function daysInMonth(month) {
  const [y, m] = month.split('-').map(Number)
  return new Date(y, m, 0).getDate()
}
