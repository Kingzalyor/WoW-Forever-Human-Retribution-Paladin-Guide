import {
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart as RechartsRadarChart,
  ResponsiveContainer,
  Tooltip,
} from 'recharts';
import type { PhaseRadarDatum } from '../utils/prepLogic';

interface RadarChartProps {
  data: PhaseRadarDatum[];
}

export function RadarChart({ data }: RadarChartProps) {
  const ariaSummary = data
    .map((d) => `${d.phase} (${d.label}): ${d.percentage}% (${d.completed}/${d.total})`)
    .join(', ');

  return (
    <section
      data-testid="phase-radar-card"
      aria-label="Phase Completion Distribution Radar Chart"
      className="flex h-full flex-col justify-between rounded-xl border border-slate-800 bg-[#111a2e] p-4"
    >
      <div className="flex items-baseline justify-between gap-2">
        <h2 className="text-xs font-semibold text-slate-300">
          Phase Completion Distribution
        </h2>
        <span className="font-mono-code text-[11px] tabular-nums text-blue-300">
          0–100%
        </span>
      </div>

      <div
        role="img"
        aria-label={`Preparation progress radar across four phases: ${ariaSummary}`}
        className="my-1 h-[190px] w-full min-w-0"
      >
        <ResponsiveContainer width="100%" height={190} minWidth={0}>
          <RechartsRadarChart cx="50%" cy="52%" outerRadius="68%" data={data}>
            <PolarGrid stroke="#334155" strokeOpacity={0.8} />
            <PolarAngleAxis
              dataKey="phase"
              tick={{ fill: '#cbd5e1', fontSize: 11, fontWeight: 600 }}
            />
            <PolarRadiusAxis
              angle={45}
              domain={[0, 100]}
              tickCount={5}
              tick={false}
              axisLine={false}
            />
            <Radar
              name="Completion"
              dataKey="percentage"
              stroke="#fbbf24"
              strokeWidth={2}
              fill="#2563eb"
              fillOpacity={0.45}
              dot={{ r: 3.5, fill: '#fbbf24', stroke: '#090e1a', strokeWidth: 1 }}
              activeDot={{ r: 5, fill: '#fcd34d', stroke: '#090e1a', strokeWidth: 1.5 }}
              isAnimationActive={false}
            />
            <Tooltip
              content={({ active, payload }) => {
                if (!active || !payload || payload.length === 0) return null;
                const item = payload[0].payload as PhaseRadarDatum;
                return (
                  <div className="rounded-lg border border-slate-700 bg-[#090e1a] px-2.5 py-1.5 text-xs shadow-lg">
                    <div className="font-semibold text-amber-300">
                      {item.phase} · {item.label}
                    </div>
                    <div className="font-mono-code mt-0.5 tabular-nums text-slate-200">
                      {item.completed}/{item.total} ({item.percentage}%)
                    </div>
                  </div>
                );
              }}
            />
          </RechartsRadarChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-4 gap-1.5 border-t border-slate-800/80 pt-2.5 text-center">
        {data.map((d) => (
          <div key={d.phase} className="space-y-0.5">
            <div className="text-[11px] font-medium text-slate-400">
              {d.phase}
            </div>
            <div className="font-mono-code text-xs font-semibold tabular-nums text-amber-300">
              {d.percentage}%
            </div>
            <div className="font-mono-code text-[10px] tabular-nums text-slate-400">
              {d.completed}/{d.total}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
