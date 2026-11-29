
import { useState, type FormEvent } from 'react'
import { loadPallet } from '../services/api'
import type { WarehouseLocation } from '../types/warehouse'

interface PalletLoadFormProps {
  accessToken: string
  locations: WarehouseLocation[]
  onSuccess: () => void
}

function PalletLoadForm({
  accessToken,
  locations,
  onSuccess,
}: PalletLoadFormProps) {
  const [palletNumber, setPalletNumber] = useState('')
  const [barcode, setBarcode] = useState('')
  const [productName, setProductName] = useState('')
  const [quantity, setQuantity] = useState('1')
  const [locationCode, setLocationCode] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const availableLocations = locations.filter(
    (location) =>
      !location.is_transfer_point && !location.is_occupied
  )

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError('')
    setSuccess('')

    try {
      setLoading(true)

      await loadPallet(
        {
          pallet_number: palletNumber,
          barcode,
          product_name: productName,
          quantity: Number(quantity),
          location_code: locationCode,
        },
        accessToken
      )

      setSuccess('Pallet loaded successfully!')

      setPalletNumber('')
      setBarcode('')
      setProductName('')
      setQuantity('1')
      setLocationCode('')

      onSuccess()
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Unable to load pallet.'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="rounded-2xl bg-white p-5 shadow-sm sm:p-7">
      <h3 className="text-xl font-bold text-slate-800">
        Load New Pallet
      </h3>

      <p className="mt-1 text-sm text-slate-500">
        Add a pallet to an available warehouse location.
      </p>

      <form onSubmit={handleSubmit} className="mt-6 grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">
            Pallet Number
          </label>
          <input
            value={palletNumber}
            onChange={(event) => setPalletNumber(event.target.value)}
            placeholder="e.g. PALLET-001"
            required
            className="w-full rounded-lg border border-slate-300 px-3 py-2.5 outline-none focus:border-blue-500"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">
            Barcode
          </label>
          <input
            value={barcode}
            onChange={(event) => setBarcode(event.target.value)}
            placeholder="Enter barcode"
            required
            className="w-full rounded-lg border border-slate-300 px-3 py-2.5 outline-none focus:border-blue-500"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">
            Product Name
          </label>
          <input
            value={productName}
            onChange={(event) => setProductName(event.target.value)}
            placeholder="Enter product name"
            required
            className="w-full rounded-lg border border-slate-300 px-3 py-2.5 outline-none focus:border-blue-500"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">
            Quantity
          </label>
          <input
            type="number"
            min="1"
            value={quantity}
            onChange={(event) => setQuantity(event.target.value)}
            required
            className="w-full rounded-lg border border-slate-300 px-3 py-2.5 outline-none focus:border-blue-500"
          />
        </div>

        <div className="sm:col-span-2">
          <label className="mb-2 block text-sm font-medium text-slate-700">
            Warehouse Location
          </label>
          <select
            value={locationCode}
            onChange={(event) => setLocationCode(event.target.value)}
            required
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 outline-none focus:border-blue-500"
          >
            <option value="">Select an available location</option>
            {availableLocations.map((location) => (
              <option key={location.id} value={location.code}>
                {location.code}
              </option>
            ))}
          </select>
        </div>

        {error && (
          <p role="alert" className="sm:col-span-2 rounded-lg bg-red-50 p-3 text-sm text-red-600">
            {error}
          </p>
        )}

        {success && (
          <p role="status" className="sm:col-span-2 rounded-lg bg-green-50 p-3 text-sm text-green-700">
            {success}
          </p>
        )}

        <button
          type="submit"
          disabled={loading || availableLocations.length === 0}
          className="rounded-lg bg-blue-600 px-4 py-3 font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50 sm:col-span-2"
        >
          {loading ? 'Loading Pallet...' : 'Load Pallet'}
        </button>
      </form>
    </section>
  )
}

export default PalletLoadForm
