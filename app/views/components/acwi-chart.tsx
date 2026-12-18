import { niceTicks } from "../../lib/nice-ticks.ts";
import type { Chart } from "../../schemas/chart.ts";

/** クライアントのツールチップに渡すデータ。[日付, ドル建て, 円建て, JPY/USD] */
export type AcwiChartPoint = [string, number, number, number];

export type AcwiChartData = {
  maxLeft: number;
  maxRight: number;
  points: AcwiChartPoint[];
};

export const series = [
  { key: "priceUsd", label: "ドル建て", color: "var(--chart-1)" },
  { key: "priceJpy", label: "円建て", color: "var(--chart-2)" },
  { key: "jpyPerUsd", label: "JPY/USD", color: "var(--chart-3)" },
] as const;

// SVG の座標系。preserveAspectRatio="none" で描画領域いっぱいに引き伸ばす
const SIZE = 1000;

const round = (value: number) => Math.round(value * 100) / 100;

type AcwiChartProps = {
  chart: Chart;
};

export function AcwiChart({ chart }: AcwiChartProps) {
  // priceJpyの初年度評価額をpriceUsdと揃える
  const points: AcwiChartPoint[] = chart.map((data) => [
    data.date,
    round(data.priceUsd),
    round((data.priceJpy * chart[0].priceUsd) / chart[0].priceJpy),
    round(data.jpyPerUsd),
  ]);

  const leftTicks = niceTicks(Math.max(...points.flatMap(([, usd, jpy]) => [usd, jpy])));
  const rightTicks = niceTicks(Math.max(...points.map(([, , , rate]) => rate)));
  const maxLeft = leftTicks[leftTicks.length - 1];
  const maxRight = rightTicks[rightTicks.length - 1];

  const x = (i: number) => (i / (points.length - 1)) * SIZE;
  const yLeft = (v: number) => SIZE - (v / maxLeft) * SIZE;
  const yRight = (v: number) => SIZE - (v / maxRight) * SIZE;

  const linePath = (y: (v: number) => number, col: 1 | 2 | 3) =>
    points.map((p, i) => `${i === 0 ? "M" : "L"}${round(x(i))},${round(y(p[col]))}`).join("");
  const areaPath = (col: 1 | 2) => `${linePath(yLeft, col)}L${SIZE},${SIZE}L0,${SIZE}Z`;

  // 5年ごとの1月を目盛りにする
  const xTicks = points
    .map(([date], i) => ({
      year: date.slice(0, 4),
      month: date.slice(5, 7),
      i,
    }))
    .filter(({ year, month }) => month === "01" && Number(year) % 5 === 0);

  const data: AcwiChartData = { maxLeft, maxRight, points };

  return (
    <div class="acwi-chart" data-acwi-chart={JSON.stringify(data)}>
      <div class="plot" data-plot>
        <svg
          viewBox={`0 0 ${SIZE} ${SIZE}`}
          preserveAspectRatio="none"
          role="img"
          aria-label="MSCI ACWI のドル建て・円建て価格とドル円レートの推移"
        >
          {leftTicks.map((tick) => (
            <line
              x1={0}
              x2={SIZE}
              y1={yLeft(tick)}
              y2={yLeft(tick)}
              stroke="var(--border)"
              vector-effect="non-scaling-stroke"
            />
          ))}
          <path
            d={areaPath(1)}
            fill={series[0].color}
            fill-opacity={0.2}
            stroke={series[0].color}
            vector-effect="non-scaling-stroke"
          />
          <path
            d={areaPath(2)}
            fill={series[1].color}
            fill-opacity={0.6}
            stroke={series[1].color}
            vector-effect="non-scaling-stroke"
          />
          <path
            d={linePath(yRight, 3)}
            fill="none"
            stroke={series[2].color}
            stroke-width={2}
            vector-effect="non-scaling-stroke"
          />
        </svg>

        {leftTicks.map((tick) => (
          <span class="left-tick" style={{ top: `${(yLeft(tick) / SIZE) * 100}%` }}>
            {tick}
          </span>
        ))}
        {rightTicks.map((tick) => (
          <span class="right-tick" style={{ top: `${(yRight(tick) / SIZE) * 100}%` }}>
            {tick}
          </span>
        ))}
        {xTicks.map(({ year, i }) => (
          <span
            class="x-tick"
            // スマホでは10年ごとに間引く
            data-minor={Number(year) % 10 !== 0 ? "" : undefined}
            style={{ left: `${(x(i) / SIZE) * 100}%` }}
          >
            {year}
          </span>
        ))}

        {/* ホバー時の表示。app/client/acwi-chart.ts が操作する */}
        <div class="cursor" data-cursor hidden />
        {series.map(({ color }) => (
          <div class="dot" style={{ backgroundColor: color }} data-dot hidden />
        ))}
        <div class="tooltip" data-tooltip hidden>
          <div class="date" data-tooltip-date />
          {series.map(({ label, color }) => (
            <div class="row">
              <span class="swatch" style={{ backgroundColor: color }} />
              <span class="label">{label}</span>
              <span class="value" data-tooltip-value />
            </div>
          ))}
        </div>
      </div>

      <ul class="legend">
        {series.map(({ label, color }) => (
          <li>
            <span style={{ backgroundColor: color }} />
            {label}
          </li>
        ))}
      </ul>
    </div>
  );
}
