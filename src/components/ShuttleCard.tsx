
import type { Shuttle } from '../types/warehouse'

interface ShuttleCardProps {
  shuttles: Shuttle[]
}

function ShuttleCard({ shuttles }: ShuttleCardProps) {
  return (
    <section className="rounded-2xl bg-white p-5 shadow-sm sm:p-7">
      <div className="mb-5">
        <h3 className="text-xl font-bold text-slate-800">
          Shuttle Status
        </h3>
        <p className="mt-1 text-sm text-slate-500">
          Monitor shuttle availability and battery levels.
        </p>
      </div>

      {shuttles.length === 0 ? (
        <p className="text-sm text-slate-500">
          No shuttles available.
        </p>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {shuttles.map((shuttle) => (
            <div
              key={shuttle.id}
              className="rounded-xl border border-slate-200 p-5"
            >
              <div className="flex items-center justify-between">
                <h4 className="font-bold text-slate-800">
                  {shuttle.identifier}
                </h4>

                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${
                    shuttle.status === 'IDLE'
                      ? 'bg-green-100 text-green-700'
                      : shuttle.status === 'MOVING'
                        ? 'bg-blue-100 text-blue-700'
                        : 'bg-red-100 text-red-700'
                  }`}
                >
                  {shuttle.status}
                </span>
              </div>

              <div className="mt-5">
                <div className="mb-2 flex justify-between text-sm">
                  <span className="text-slate-500">
                    Battery Level
                  </span>
                  <span className="font-semibold text-slate-800">
                    {shuttle.battery_percentage}%
                  </span>
                </div>

                <div className="h-3 overflow-hidden rounded-full bg-slate-200">
                  <div
                    className={`h-full rounded-full ${
                      shuttle.battery_percentage <= 20
                        ? 'bg-red-500'
                        : shuttle.battery_percentage <= 50
                          ? 'bg-yellow-500'
                          : 'bg-green-500'
                    }`}
                    style={{
                      width: `${shuttle.battery_percentage}%`,
                    }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  )
}

export default ShuttleCard
