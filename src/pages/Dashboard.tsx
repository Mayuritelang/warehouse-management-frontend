
import { useEffect, useState } from 'react'
import type { User, WarehouseLocation, Shuttle, OccupancyHistory, } from '../types/warehouse'
import { getWarehouseLocations, unloadPallet, getShuttles, getOccupancyHistory, } from '../services/api'
import Header from '../components/Header'
import StatCard from '../components/StatCard'
import WarehouseGrid from '../components/WarehouseGrid'
import PalletLoadForm from '../components/PalletLoadForm'
import ShuttleCard from '../components/ShuttleCard'
import OccupancyChart from '../components/OccupancyChart'

interface DashboardProps {
    user: User
    accessToken: string
    onLogout: () => void
}

function Dashboard({ user, accessToken, onLogout }: DashboardProps) {
    const [locations, setLocations] = useState<WarehouseLocation[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')
    const [refreshKey, setRefreshKey] = useState(0)
    const [shuttles, setShuttles] = useState<Shuttle[]>([])
    const [occupancyHistory, setOccupancyHistory] = useState<OccupancyHistory[]>([])

    useEffect(() => {
        const fetchLocations = async () => {
            try {
                setLoading(true)
                setError('')

                const data = await getWarehouseLocations(accessToken)
                setLocations(data)
            } catch (err) {
                setError(
                    err instanceof Error
                        ? err.message
                        : 'Unable to load warehouse data.'
                )
            } finally {
                setLoading(false)
            }
        }

        fetchLocations()
    }, [accessToken, refreshKey])

    useEffect(() => {
        const fetchShuttles = async () => {
            try {
                const data = await getShuttles(accessToken)
                setShuttles(data)
            } catch (err) {
                console.error('Shuttle fetch error:', err)
            }
        }

        fetchShuttles()
    }, [accessToken])

    useEffect(() => {
        if (user.role !== 'ADMIN' && user.role !== 'AUDITOR') {
            return
        }

        const fetchOccupancyHistory = async () => {
            try {
                const data = await getOccupancyHistory(accessToken)
                setOccupancyHistory(data)
            } catch (err) {
                console.error('Occupancy history error:', err)
            }
        }

        fetchOccupancyHistory()
    }, [accessToken, user.role])

    const occupiedCount = locations.filter(
        (location) => location.is_occupied
    ).length

    const totalCount = locations.filter(
        (location) => !location.is_transfer_point
    ).length

    const freeCount = totalCount - occupiedCount

    const canManagePallets =
        user.role === 'ADMIN' || user.role === 'TECHNICIAN'

    const handleLoadSuccess = () => {
        setRefreshKey((previous) => previous + 1)
    }

    const handleUnload = async (palletId: number) => {
        try {
            await unloadPallet(palletId, accessToken)
            setRefreshKey((previous) => previous + 1)
        } catch (err) {
            setError(
                err instanceof Error ? err.message : 'Unable to unload pallet.'
            )
        }
    }

    return (
        <main className="min-h-screen bg-slate-100">
            <Header user={user} onLogout={onLogout} />

            <div className="mx-auto max-w-7xl space-y-8 p-5 sm:p-8">
                <div>
                    <h2 className="text-2xl font-bold text-slate-800">
                        Warehouse Overview
                    </h2>

                    <p className="mt-1 text-slate-500">
                        Monitor your warehouse storage locations.
                    </p>
                </div>

                {loading && (
                    <p className="text-slate-500">
                        Loading warehouse data...
                    </p>
                )}

                {error && (
                    <p role="alert" className="rounded-lg bg-red-50 p-4 text-red-600">
                        {error}
                    </p>
                )}

                {!loading && !error && (
                    <>
                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                            <StatCard
                                title="Total Storage Locations"
                                value={totalCount}
                                color="text-slate-800"
                            />

                            <StatCard
                                title="Occupied Locations"
                                value={occupiedCount}
                                color="text-red-600"
                            />

                            <StatCard
                                title="Free Locations"
                                value={freeCount}
                                color="text-green-600"
                            />
                        </div>

                        <WarehouseGrid
                            locations={locations}
                            onUnload={handleUnload}
                        />

                        <ShuttleCard shuttles={shuttles} />

                        {(user.role === 'ADMIN' || user.role === 'AUDITOR') && (
                            <OccupancyChart history={occupancyHistory} />
                        )}

                        {canManagePallets && (
                            <PalletLoadForm
                                accessToken={accessToken}
                                locations={locations}
                                onSuccess={handleLoadSuccess}
                            />
                        )}
                    </>
                )}
            </div>
        </main>
    )
}

export default Dashboard
