import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ReferenceArea,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

type Row = Record<string, string | number>;

const axis = { fontSize: 11, fill: "var(--muted-foreground)" };
const tip = { borderRadius: 12, border: "1px solid var(--border)", fontSize: 12 };

export function SimpleLine({
  data,
  x,
  lines,
  height = 260,
  domain,
  unit = "",
  band,
  step,
}: {
  data: Row[];
  x: string;
  lines: { key: string; label: string; color?: string }[];
  height?: number;
  domain?: [number | "auto", number | "auto"];
  unit?: string;
  band?: { y1: number; y2: number };
  step?: boolean;
}) {
  return (
    <div style={{ height }} className="w-full">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 8, right: 12, bottom: 0, left: 0 }}>
          <CartesianGrid stroke="var(--border)" strokeDasharray="3 3" vertical={false} />
          <XAxis dataKey={x} tick={axis} tickLine={false} axisLine={{ stroke: "var(--border)" }} />
          <YAxis tick={axis} tickLine={false} axisLine={false} domain={domain ?? ["auto", "auto"]} unit={unit} width={56} />
          <Tooltip contentStyle={tip} />
          {band ? <ReferenceArea y1={band.y1} y2={band.y2} fill="var(--sky)" fillOpacity={0.18} /> : null}
          {lines.map((l, i) => (
            <Line
              key={l.key}
              type={step ? "stepAfter" : "monotone"}
              dataKey={l.key}
              name={l.label}
              stroke={l.color ?? `var(--chart-${i + 1})`}
              strokeWidth={2.5}
              dot={{ r: 3 }}
              isAnimationActive={false}
            />
          ))}
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export function SimpleBar({
  data,
  x,
  bars,
  height = 260,
  unit = "",
  domain,
}: {
  data: Row[];
  x: string;
  bars: { key: string; label: string; color?: string }[];
  height?: number;
  unit?: string;
  domain?: [number | "auto", number | "auto"];
}) {
  return (
    <div style={{ height }} className="w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 8, right: 12, bottom: 0, left: 0 }}>
          <CartesianGrid stroke="var(--border)" strokeDasharray="3 3" vertical={false} />
          <XAxis dataKey={x} tick={axis} tickLine={false} axisLine={{ stroke: "var(--border)" }} />
          <YAxis tick={axis} tickLine={false} axisLine={false} unit={unit} width={56} domain={domain ?? [0, "auto"]} />
          <Tooltip contentStyle={tip} cursor={{ fill: "var(--sky-soft)" }} />
          {bars.map((b, i) => (
            <Bar key={b.key} dataKey={b.key} name={b.label} fill={b.color ?? `var(--chart-${i + 1})`} radius={[6, 6, 0, 0]} isAnimationActive={false} />
          ))}
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
