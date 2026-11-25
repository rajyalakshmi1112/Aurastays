import { useState, useMemo } from 'react';
import {
  Search,
  ArrowUpDown,
  LogIn,
  Receipt,
  Eye,
  Crown,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { ReservationRecord, ReservationFilter } from '../types';

interface ReservationsTableProps {
  reservations: ReservationRecord[];
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onCheckIn: (id: string) => void;
  onOpenFolio: (res: ReservationRecord) => void;
  onPostCharge: (res: ReservationRecord) => void;
  isLoading?: boolean;
}

export const ReservationsTable: React.FC<ReservationsTableProps> = ({
  reservations,
  searchQuery,
  onSearchChange,
  onCheckIn,
  onOpenFolio,
  onPostCharge,
  isLoading = false,
}) => {
  const [filter, setFilter] = useState<ReservationFilter>('all');
  const [sortField, setSortField] = useState<'guestName' | 'roomNumber' | 'checkInDate' | 'folioBalance'>('checkInDate');
  const [sortAsc, setSortAsc] = useState<boolean>(true);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const pageSize = 5;

  const handleSort = (field: typeof sortField) => {
    if (sortField === field) {
      setSortAsc(!sortAsc);
    } else {
      setSortField(field);
      setSortAsc(true);
    }
  };

  const filteredData = useMemo(() => {
    return reservations
      .filter((res) => {
        // Tab Filter
        if (filter === 'CHECKED_IN' && res.status !== 'CHECKED_IN') return false;
        if (filter === 'CONFIRMED' && res.status !== 'CONFIRMED') return false;
        if (filter === 'DUE_OUT' && (res.status !== 'CHECKED_IN' || res.checkOutDate !== '2026-11-17')) return false;
        if (filter === 'VIP' && !res.isVip) return false;

        // Search Filter
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase();
          const matchName = res.guestName.toLowerCase().includes(q);
          const matchRoom = res.roomNumber.toLowerCase().includes(q);
          const matchRef = res.bookingReference.toLowerCase().includes(q);
          const matchEmail = res.guestEmail.toLowerCase().includes(q);
          if (!matchName && !matchRoom && !matchRef && !matchEmail) return false;
        }

        return true;
      })
      .sort((a, b) => {
        let valA = a[sortField];
        let valB = b[sortField];
        if (typeof valA === 'string') {
          return sortAsc ? valA.localeCompare(valB as string) : (valB as string).localeCompare(valA);
        }
        return sortAsc ? (valA as number) - (valB as number) : (valB as number) - (valA as number);
      });
  }, [reservations, filter, searchQuery, sortField, sortAsc]);

  const totalPages = Math.ceil(filteredData.length / pageSize) || 1;
  const paginatedData = filteredData.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  const toggleSelectAll = () => {
    if (selectedIds.length === paginatedData.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(paginatedData.map((d) => d.id));
    }
  };

  const toggleSelectOne = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  return (
    <div className="bg-slate-900 rounded-2xl border border-slate-800 shadow-xs overflow-hidden">
      {/* Header & Filter Bar */}
      <div className="p-5 border-b border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-base font-bold text-white tracking-tight">
              Front Desk Guest Folios & Arrivals
            </h3>
            <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 border border-slate-700">
              {filteredData.length} records
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-0.5">
            Manage in-house guests, pending arrivals, room folios, and rapid check-in
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-1.5 p-1 bg-slate-950/80 rounded-xl border border-slate-800 overflow-x-auto">
          {(
            [
              { key: 'all', label: 'All' },
              { key: 'CHECKED_IN', label: 'In-House' },
              { key: 'CONFIRMED', label: 'Due In' },
              { key: 'DUE_OUT', label: 'Due Out' },
              { key: 'VIP', label: 'VIP Guests' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.key}
              onClick={() => {
                setFilter(tab.key);
                setCurrentPage(1);
              }}
              className={`px-3 py-1 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
                filter === tab.key
                  ? 'bg-slate-800 text-emerald-400 shadow-xs border border-slate-700'
                  : 'text-slate-400 hover:text-slate-100'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Table Content */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50/75 dark:bg-slate-950/60 border-b border-slate-200/80 dark:border-slate-800 text-[11px] font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
              <th className="py-3 px-4 w-10">
                <input
                  type="checkbox"
                  checked={paginatedData.length > 0 && selectedIds.length === paginatedData.length}
                  onChange={toggleSelectAll}
                  className="rounded border-slate-300 dark:border-slate-700 text-emerald-600 focus:ring-emerald-500/20 bg-white dark:bg-slate-800"
                />
              </th>
              <th className="py-3 px-4 cursor-pointer select-none" onClick={() => handleSort('guestName')}>
                <div className="flex items-center gap-1.5">
                  <span>Guest & Booking</span>
                  <ArrowUpDown className="w-3 h-3 text-slate-400" />
                </div>
              </th>
              <th className="py-3 px-4 cursor-pointer select-none" onClick={() => handleSort('roomNumber')}>
                <div className="flex items-center gap-1.5">
                  <span>Room & Suite</span>
                  <ArrowUpDown className="w-3 h-3 text-slate-400" />
                </div>
              </th>
              <th className="py-3 px-4 cursor-pointer select-none" onClick={() => handleSort('checkInDate')}>
                <div className="flex items-center gap-1.5">
                  <span>Dates (Stay)</span>
                  <ArrowUpDown className="w-3 h-3 text-slate-400" />
                </div>
              </th>
              <th className="py-3 px-4">Status</th>
              <th className="py-3 px-4 cursor-pointer select-none" onClick={() => handleSort('folioBalance')}>
                <div className="flex items-center gap-1.5">
                  <span>Folio Balance</span>
                  <ArrowUpDown className="w-3 h-3 text-slate-400" />
                </div>
              </th>
              <th className="py-3 px-4 text-right">Actions</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
            {isLoading ? (
              // Loading Skeleton
              Array.from({ length: 5 }).map((_, i) => (
                <tr key={i} className="animate-pulse">
                  <td className="py-4 px-4"><div className="w-4 h-4 bg-slate-200 dark:bg-slate-800 rounded"></div></td>
                  <td className="py-4 px-4"><div className="w-32 h-4 bg-slate-200 dark:bg-slate-800 rounded mb-1"></div><div className="w-20 h-3 bg-slate-100 dark:bg-slate-850 rounded"></div></td>
                  <td className="py-4 px-4"><div className="w-16 h-4 bg-slate-200 dark:bg-slate-800 rounded mb-1"></div><div className="w-24 h-3 bg-slate-100 dark:bg-slate-850 rounded"></div></td>
                  <td className="py-4 px-4"><div className="w-28 h-4 bg-slate-200 dark:bg-slate-800 rounded"></div></td>
                  <td className="py-4 px-4"><div className="w-20 h-5 bg-slate-200 dark:bg-slate-800 rounded-full"></div></td>
                  <td className="py-4 px-4"><div className="w-16 h-4 bg-slate-200 dark:bg-slate-800 rounded"></div></td>
                  <td className="py-4 px-4 text-right"><div className="w-14 h-6 bg-slate-200 dark:bg-slate-800 rounded ml-auto"></div></td>
                </tr>
              ))
            ) : paginatedData.length === 0 ? (
              // Empty State
              <tr>
                <td colSpan={7} className="py-12 text-center">
                  <div className="max-w-xs mx-auto flex flex-col items-center">
                    <div className="w-12 h-12 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-400 dark:text-slate-500 mb-3">
                      <Search className="w-6 h-6" />
                    </div>
                    <div className="text-sm font-bold text-slate-800 dark:text-white">
                      {reservations.length === 0 ? 'No Reservations Yet' : 'No Matching Reservations'}
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                      {reservations.length === 0
                        ? 'All dummy data has been cleared. Start fresh by clicking New Booking in the top bar.'
                        : `No guests match your active search "${searchQuery}" or selected filter.`}
                    </p>
                    {reservations.length > 0 && (
                      <button
                        onClick={() => {
                          onSearchChange('');
                          setFilter('all');
                        }}
                        className="mt-3 text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:text-emerald-800 dark:hover:text-emerald-300 underline"
                      >
                        Clear search & filters
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ) : (
              paginatedData.map((res) => {
                const isSelected = selectedIds.includes(res.id);

                return (
                  <tr
                    key={res.id}
                    className={`hover:bg-slate-50/80 dark:hover:bg-slate-800/50 transition-colors ${
                      isSelected ? 'bg-emerald-50/40 dark:bg-emerald-950/30' : ''
                    }`}
                  >
                    <td className="py-3.5 px-4">
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={() => toggleSelectOne(res.id)}
                        className="rounded border-slate-300 dark:border-slate-700 text-emerald-600 focus:ring-emerald-500/20 bg-white dark:bg-slate-800"
                      />
                    </td>

                    {/* Guest Name & Reference */}
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-2">
                        <div className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                          {res.guestName}
                          {res.isVip && (
                            <span className="inline-flex items-center gap-0.5 px-1.5 py-0.2 rounded text-[10px] font-bold bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-400 border border-amber-200 dark:border-amber-800">
                              <Crown className="w-3 h-3 text-amber-600 dark:text-amber-400" />
                              VIP
                            </span>
                          )}
                        </div>
                      </div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 flex items-center gap-2 font-mono">
                        <span>{res.bookingReference}</span>
                        {res.memberTier && (
                          <span className="text-emerald-700 dark:text-emerald-400 font-sans font-semibold">
                            • {res.memberTier} Member
                          </span>
                        )}
                      </div>
                    </td>

                    {/* Room & Suite */}
                    <td className="py-3.5 px-4">
                      <span className="inline-flex items-center px-2 py-0.5 font-bold rounded-md bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-200/60 dark:border-slate-700 text-xs font-mono">
                        Room {res.roomNumber}
                      </span>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 truncate max-w-[160px]">
                        {res.roomType}
                      </div>
                    </td>

                    {/* Dates */}
                    <td className="py-3.5 px-4">
                      <div className="font-medium text-slate-800 dark:text-slate-200">
                        {res.checkInDate} → {res.checkOutDate}
                      </div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                        {res.specialRequests || 'Standard guest package'}
                      </div>
                    </td>

                    {/* Status Badge */}
                    <td className="py-3.5 px-4">
                      {res.status === 'CHECKED_IN' && (
                        <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-semibold bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 mr-1.5"></span>
                          In-House
                        </span>
                      )}
                      {res.status === 'CONFIRMED' && (
                        <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-semibold bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-400 border border-blue-200 dark:border-blue-800">
                          <span className="w-1.5 h-1.5 rounded-full bg-blue-600 mr-1.5"></span>
                          Confirmed
                        </span>
                      )}
                      {res.status === 'CHECKED_OUT' && (
                        <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-semibold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700">
                          Checked Out
                        </span>
                      )}
                    </td>

                    {/* Folio Balance */}
                    <td className="py-3.5 px-4">
                      <div className="font-bold text-slate-900 dark:text-white">
                        ${res.folioBalance.toFixed(2)}
                      </div>
                      <div className="text-[10px] text-slate-500 dark:text-slate-400">
                        Total: ${res.totalAmount.toFixed(2)}
                      </div>
                    </td>

                    {/* Action Buttons */}
                    <td className="py-3.5 px-4 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        {res.status === 'CONFIRMED' ? (
                          <button
                            onClick={() => onCheckIn(res.id)}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-emerald-600 hover:bg-emerald-700 text-white shadow-2xs transition-all"
                          >
                            <LogIn className="w-3.5 h-3.5" />
                            <span>Check In</span>
                          </button>
                        ) : (
                          <>
                            <button
                              onClick={() => onPostCharge(res)}
                              className="p-1.5 rounded-lg text-slate-600 dark:text-slate-400 hover:text-emerald-700 dark:hover:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-950/60 border border-slate-200 dark:border-slate-700 transition-colors"
                              title="Post Charge to Room Folio"
                            >
                              <Receipt className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => onOpenFolio(res)}
                              className="p-1.5 rounded-lg text-slate-600 dark:text-slate-400 hover:text-blue-700 dark:hover:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-950/60 border border-slate-200 dark:border-slate-700 transition-colors"
                              title="View Folio Statement"
                            >
                              <Eye className="w-3.5 h-3.5" />
                            </button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination Bar */}
      <div className="p-4 border-t border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/50 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500 dark:text-slate-400">
        <div>
          Showing <span className="font-semibold text-slate-800 dark:text-slate-200">{Math.min(filteredData.length, (currentPage - 1) * pageSize + 1)}</span> to{' '}
          <span className="font-semibold text-slate-800 dark:text-slate-200">{Math.min(filteredData.length, currentPage * pageSize)}</span> of{' '}
          <span className="font-semibold text-slate-800 dark:text-slate-200">{filteredData.length}</span> entries
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            disabled={currentPage === 1}
            className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <span className="px-2 font-semibold text-slate-700 dark:text-slate-300">
            Page {currentPage} of {totalPages}
          </span>
          <button
            onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
            disabled={currentPage === totalPages}
            className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
