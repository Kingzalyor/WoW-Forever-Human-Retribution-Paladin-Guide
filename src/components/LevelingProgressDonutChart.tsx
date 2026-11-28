import { PieChart as PieChartIcon } from 'lucide-react';
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';
import type { LevelingDonutSlice, LevelingDonutSummary } from '../utils/overviewLogic';

interface LevelingProgressDonutChartProps {
  data: LevelingDonutSummary;
}

export function LevelingProgressDonutChart({ data }: LevelingProgressDonutChartProps) {
  const completedSlice = data.slices[0];
  const remainingSlice = data.slices[1];

  return (
    <article
      data-testid="leveling-progress-donut-card"
      aria-label="Lv 1 to 5 Progression Donut Chart"
      className="flex h-full flex-col justify-between rounded-xl border border-slate-800 bg-[#111a2e] p-5 sm:p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs font-semibold text-amber-300">
          <PieChartIcon className="h-4 w-4 shrink-0" aria-hidden="true" />
          <h2>Lv 1–5 Progression Ratio</h2>
        </div>
        <span className="font-mono-code text-[11px] tabular-nums text-slate-400 whitespace-nowrap">
          Northshire Valley · {data.total} steps
        </span>
      </div>

      <div className="my-3 flex flex-col items-center gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div
          role="img"
          aria-label={`Lv 1 to 5 step ratio: Completed ${data.completed} of ${data.total} (${completedSlice.percentage}%), Remaining ${data.remaining} of ${data.total} (${remainingSlice.percentage}%)`}
          className="relative h-[168px] w-[168px] shrink-0"
        >
          <ResponsiveContainer width="100%" height={168} minWidth={0}>
            <PieChart>
              <Pie
                data={data.slices}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                innerRadius={52}
                outerRadius={74}
                startAngle={90}
                endAngle={-270}
                paddingAngle={data.completed > 0 && data.remaining > 0 ? 3 : 0}
                stroke="#0b1222"
                strokeWidth={2}
                isAnimationActive={false}
              >
                {data.slices.map((slice) => (
                  <Cell key={slice.key} fill={slice.color} />
                ))}
              </Pie>
              <Tooltip
                content={({ active, payload }) => {
                  if (!active || !payload || payload.length === 0) return null;
                  const slice = payload[0].payload as LevelingDonutSlice;
                  return (
                    <div className="rounded-lg border border-slate-700 bg-[#090e1a] px-2.5 py-1.5 text-xs shadow-lg">
                      <div
                        className="font-semibold"
                        style={{
                          color: slice.key === 'completed' ? '#fcd34d' : '#93c5fd',
                        }}
                      >
                        {slice.name}
                      </div>
                      <div className="font-mono-code mt-0.5 tabular-nums text-slate-200">
                        {slice.value} / {data.total} steps ({slice.percentage}%)
                      </div>
                    </div>
                  );
                }}
              />
            </PieChart>
          </ResponsiveContainer>

          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
            <span
              data-testid="leveling-donut-percentage"
              className="font-mono-code text-2xl font-bold tabular-nums text-amber-300"
            >
              {data.percentage}%
            </span>
            <span className="font-mono-code text-[11px] tabular-nums text-slate-400">
              {data.completed}/{data.total}
            </span>
          </div>
        </div>

        <div className="grid w-full grid-cols-2 gap-3 sm:grid-cols-1">
          {data.slices.map((slice) => (
            <div
              key={slice.key}
              className="flex flex-col gap-1 rounded-lg border border-slate-800/90 bg-[#0c1324] px-3 py-2.5 sm:flex-row sm:items-center sm:justify-between sm:gap-3"
            >
              <div className="flex items-center gap-2">
                <span
                  aria-hidden="true"
                  className="h-2.5 w-2.5 shrink-0 rounded-full"
                  style={{ backgroundColor: slice.color }}
                />
                <span className="text-xs font-medium text-slate-200">
                  {slice.name}
                </span>
              </div>
              <div className="font-mono-code tabular-nums sm:text-right">
                <span
                  className={`text-sm font-bold ${
                    slice.key === 'completed' ? 'text-amber-300' : 'text-blue-300'
                  }`}
                >
                  {slice.value}
                </span>
                <span className="ml-1.5 text-[11px] text-slate-400">
                  ({slice.percentage}%)
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </article>
  );
}
