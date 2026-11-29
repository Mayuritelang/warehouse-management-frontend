
import type { WarehouseLocation } from '../types/warehouse'

interface WarehouseGridProps {
  locations: WarehouseLocation[]
  onUnload: (palletId: number) => void
}

function WarehouseGrid({ locations, onUnload }: WarehouseGridProps) {
  return (
    <section className="rounded-2xl bg-white p-5 shadow-sm sm:p-7">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-xl font-bold text-slate-800">
            Warehouse Grid
          </h3>
          <p className="mt-1 text-sm text-slate-500">
            5 rows × 5 columns
          </p>
        </div>

        <div className="flex flex-wrap gap-4 text-sm">
          <span className="flex items-center gap-2">
            <span className="h-3 w-3 rounded bg-green-500" />
            Free
          </span>
          <span className="flex items-center gap-2">
            <span className="h-3 w-3 rounded bg-red-500" />
            Occupied
          </span>
          <span className="flex items-center gap-2">
            <span className="h-3 w-3 rounded bg-blue-500" />
            Transfer
          </span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
        {locations.map((location) => (
          <div
            key={location.id}
            className={`min-h-32 rounded-xl border-2 p-3 ${
              location.is_transfer_point
                ? 'border-blue-300 bg-blue-50'
                : location.is_occupied
                  ? 'border-red-200 bg-red-50'
                  : 'border-green-200 bg-green-50'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="font-bold text-slate-800">
                {location.code}
              </span>

              <span
                className={`h-3 w-3 rounded-full ${
                  location.is_transfer_point
                    ? 'bg-blue-500'
                    : location.is_occupied
                      ? 'bg-red-500'
                      : 'bg-green-500'
                }`}
              />
            </div>

            <p className="mt-3 text-xs font-semibold text-slate-600">
              {location.is_transfer_point
                ? 'Transfer Point'
                : location.is_occupied
                  ? 'Occupied'
                  : 'Free'}
            </p>

            {location.pallet && (
              <div className="mt-2 text-xs text-slate-600">
                <p className="font-semibold">
                  {location.pallet.pallet_number}
                </p>
                <p>{location.pallet.product_name}</p>
                <p>Qty: {location.pallet.quantity}</p>

                <button
                  type="button"
                  onClick={() => onUnload(location.pallet!.id)}
                  className="mt-3 w-full rounded-lg bg-red-600 px-3 py-2 text-xs font-semibold text-white hover:bg-red-700"
                >
                  Unload Pallet
                </button>
              </div>
            )}
          </div>
        ))}
      </div>

      {locations.length === 0 && (
        <p className="py-5 text-center text-slate-500">
          No warehouse locations found.
        </p>
      )}
    </section>
  )
}

export default WarehouseGrid
