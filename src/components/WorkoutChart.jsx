import { useState } from 'react'

const WIDTH = 640
const HEIGHT = 220
const LEFT = 48
const TOP = 12
const BOTTOM = 28
const GAP = 2
const PLOT = HEIGHT - TOP - BOTTOM

// 위쪽 모서리만 둥근 막대
function columnPath(x, y, w, h) {
  const r = Math.min(4, h, w / 2)
  return `M${x},${y + h}V${y + r}Q${x},${y} ${x + r},${y}H${x + w - r}Q${x + w},${y} ${x + w},${y + r}V${y + h}Z`
}

// 날짜별 유산소/근력 시간을 쌓은 막대 그래프
export default function WorkoutChart({ days }) {
  const [activeDay, setActiveDay] = useState(null)

  const highest = Math.max(...days.map((d) => d.cardio + d.strength))
  const step = [15, 30, 60, 120, 300].find((s) => highest <= s * 4) ?? 300
  const max = step * 4
  const ticks = [0, 1, 2, 3, 4].map((n) => n * step)
  const y = (minutes) => TOP + PLOT - (minutes / max) * PLOT

  const slot = (WIDTH - LEFT) / days.length
  const barWidth = Math.min(24, slot * 0.6)
  const active = days.find((d) => d.day === activeDay)

  return (
    <figure className="chart">
      <div className="chart-info">
        <span className="legend cardio">유산소</span>
        <span className="legend strength">근력</span>
        <span className="chart-readout" aria-live="polite">
          {active
            ? `${active.day}일: 유산소 ${active.cardio}분, 근력 ${active.strength}분`
            : '막대에 마우스를 올리거나 누르면 값이 보입니다.'}
        </span>
      </div>
      <svg
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        role="img"
        aria-label="날짜별 유산소와 근력 운동 시간(분)"
        onMouseLeave={() => setActiveDay(null)}
      >
        {ticks.map((tick) => (
          <g key={tick}>
            <line className="grid" x1={LEFT} x2={WIDTH} y1={y(tick)} y2={y(tick)} />
            <text x={LEFT - 8} y={y(tick) + 4} textAnchor="end">
              {tick}
            </text>
          </g>
        ))}
        {days.map((d, i) => {
          const center = LEFT + slot * i + slot / 2
          const x = center - barWidth / 2
          const cardioHeight = (d.cardio / max) * PLOT
          const strengthHeight = (d.strength / max) * PLOT
          const gap = d.cardio && d.strength ? GAP : 0
          return (
            <g key={d.day} onMouseEnter={() => setActiveDay(d.day)} onClick={() => setActiveDay(d.day)}>
              <rect
                className={d.day === activeDay ? 'hit hit-active' : 'hit'}
                x={LEFT + slot * i}
                y={TOP}
                width={slot}
                height={PLOT}
              />
              {d.cardio > 0 &&
                (d.strength > 0 ? (
                  <rect className="bar-cardio" x={x} y={y(d.cardio)} width={barWidth} height={cardioHeight} />
                ) : (
                  <path className="bar-cardio" d={columnPath(x, y(d.cardio), barWidth, cardioHeight)} />
                ))}
              {d.strength > 0 && (
                <path
                  className="bar-strength"
                  d={columnPath(x, y(d.cardio + d.strength), barWidth, Math.max(1, strengthHeight - gap))}
                />
              )}
              {(d.day === 1 || d.day % 5 === 0) && (
                <text x={center} y={HEIGHT - 6} textAnchor="middle">
                  {d.day}
                </text>
              )}
            </g>
          )
        })}
      </svg>
      <figcaption>가로: 일, 세로: 분</figcaption>
    </figure>
  )
}
