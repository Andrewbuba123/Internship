const CHART_WIDTH = 600;
const CHART_HEIGHT = 200;
const CHART_PADDING = 12;
const DONUT_RADIUS = 40;
const DONUT_CIRCUMFERENCE = 2 * Math.PI * DONUT_RADIUS;

function getMaxValue(values) {
  return Math.max(1, ...values);
}

function getYPosition(value, maxValue) {
  const usableHeight = CHART_HEIGHT - CHART_PADDING * 2;
  return CHART_HEIGHT - CHART_PADDING - (value / maxValue) * usableHeight;
}

function getXPosition(index, count) {
  const usableWidth = CHART_WIDTH - CHART_PADDING * 2;
  const step = count > 1 ? usableWidth / (count - 1) : 0;
  return CHART_PADDING + index * step;
}

export function LineChart({ labels, series, ariaLabel, gridLines = false }) {
  const maxValue = getMaxValue(series.flatMap((line) => line.values));
  const pointCount = series[0]?.values.length ?? 0;

  return (
    <div className="dashboard-chart">
      <svg
        viewBox={`0 0 ${CHART_WIDTH} ${CHART_HEIGHT}`}
        role="img"
        aria-label={ariaLabel}
        className="dashboard-chart__svg"
        preserveAspectRatio="none"
      >
        {gridLines &&
          Array.from({ length: pointCount }, (_, index) => (
            <line
              key={index}
              className="dashboard-chart__grid"
              x1={getXPosition(index, pointCount)}
              x2={getXPosition(index, pointCount)}
              y1={0}
              y2={CHART_HEIGHT}
            />
          ))}
        {series.map((line) => (
          <polyline
            key={line.label}
            className={`dashboard-chart__line${line.dashed ? " dashboard-chart__line--dashed" : ""}`}
            style={{ stroke: line.color }}
            points={line.values
              .map((value, index) =>
                `${getXPosition(index, line.values.length)},${getYPosition(value, maxValue)}`,
              )
              .join(" ")}
          />
        ))}
      </svg>
      <div className="dashboard-chart__labels">
        {labels.filter(Boolean).map((label, index) => (
          <span key={`${label}-${index}`}>{label}</span>
        ))}
      </div>
    </div>
  );
}

export function BarChart({ bars, ariaLabel }) {
  const maxValue = getMaxValue(bars.map((bar) => bar.value));
  const barWidth = CHART_WIDTH / bars.length;

  return (
    <div className="dashboard-chart">
      <svg
        viewBox={`0 0 ${CHART_WIDTH} ${CHART_HEIGHT}`}
        role="img"
        aria-label={ariaLabel}
        className="dashboard-chart__svg"
        preserveAspectRatio="none"
      >
        {bars.map((bar, index) => {
          const top = getYPosition(bar.value, maxValue);
          return (
            <rect
              key={bar.label}
              className="dashboard-chart__bar"
              x={index * barWidth + barWidth * 0.25}
              y={top}
              width={barWidth * 0.5}
              height={CHART_HEIGHT - CHART_PADDING - top}
            />
          );
        })}
      </svg>
      <div className="dashboard-chart__labels">
        {bars.map((bar) => (
          <span key={bar.label}>{bar.label}</span>
        ))}
      </div>
    </div>
  );
}

export function DonutChart({ percent, segments }) {
  let offset = 0;

  return (
    <div className="dashboard-donut">
      <svg viewBox="0 0 100 100" className="dashboard-donut__svg" role="img" aria-label={`${percent}% of studies have a phase`}>
        <circle cx="50" cy="50" r={DONUT_RADIUS} className="dashboard-donut__track" />
        {segments.map((segment, index) => {
          const length = (segment.percent / 100) * DONUT_CIRCUMFERENCE;
          const currentOffset = offset;
          offset += length;
          return (
            <circle
              key={segment.label}
              cx="50"
              cy="50"
              r={DONUT_RADIUS}
              className={`dashboard-donut__segment dashboard-donut__segment--${index + 1}`}
              strokeDasharray={`${length} ${DONUT_CIRCUMFERENCE}`}
              strokeDashoffset={-currentOffset}
            />
          );
        })}
      </svg>
      <span className="dashboard-donut__value">{percent}%</span>
    </div>
  );
}
