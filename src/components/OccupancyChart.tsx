
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts'

import type { OccupancyHistory } from '../types/warehouse'

interface OccupancyChartProps {
  history: OccupancyHistory[]
}

function OccupancyChart({ history }: OccupancyChartProps) {
  const chartData = [...history]
    .sort((a, b) => a.date.localeCompare(b.date))
    .map((item) => ({
      ...item,
      date: new Date(`${item.date}T00:00:00`).toLocaleDateString(
        'en-IN',
        { day: 'numeric', month: 'short' }
      ),
    }))

  return (
    <section className="rounded-2xl bg-white p-5 shadow-sm sm:p-7">
      <div className="mb-6">
        <h3 className="text-xl font-bold text-slate-800">
          7-Day Warehouse Occupancy
        </h3>
        <p className="mt-1 text-sm text-slate-500">
          Daily occupied and free storage locations.
        </p>
      </div>

      {history.length === 0 ? (
        <p className="py-8 text-center text-slate-500">
          No occupancy history available.
        </p>
      ) : (
        <div className="h-80 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={chartData}
              margin={{ top: 10, right: 10, left: 0, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" vertical={false} />

              <XAxis dataKey="date" />

              <YAxis
                allowDecimals={false}
                domain={[0, 24]}
              />

              <Tooltip />
              <Legend />

              <Bar
                dataKey="occupied_count"
                name="Occupied"
                fill="#EF4444"
                radius={[5, 5, 0, 0]}
              />

              <Bar
                dataKey="free_count"
                name="Free"
                fill="#22C55E"
                radius={[5, 5, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
    </section>
  )
}

export default OccupancyChart
