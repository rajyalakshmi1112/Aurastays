import React, { useState, useEffect } from 'react';
import {
  Search,
  Tag,
  Bed,
  Users,
  SlidersHorizontal,
  Plus,
  X,
  CheckCircle2,
  Sparkles,
  Layers,
  ChevronRight,
  Filter,
  DollarSign,
  Info,
  Building,
  Eye,
  Edit2,
  Tv,
  Wifi,
  Coffee,
  Wind,
  Bath,
} from 'lucide-react';
import { RoomItem, RoomCategoryDefinition } from '../../types';

export const HOTEL_ROOM_CATEGORIES: RoomCategoryDefinition[] = [
  {
    id: 'cat-1',
    categoryNumber: 1,
    name: 'Single Room',
    description: 'Designed for solo travelers, business executives, and corporate guests seeking comfort, privacy, and dedicated work amenities.',
    maxGuests: 1,
    subtypes: [
      {
        id: '1-a',
        subLetter: 'a',
        name: 'Standard Room',
        fullName: 'Single Room - Standard Room',
        basePriceINR: 1800,
        basePriceUSD: 65,
        bedType: '1 Single Comfort Bed',
        maxGuests: 1,
        amenities: ['High-speed Wi-Fi', 'Ensuite Bathroom', 'Work Desk', 'Air Conditioning', 'LED TV'],
      },
      {
        id: '1-b',
        subLetter: 'b',
        name: 'Deluxe Room',
        fullName: 'Single Room - Deluxe Room',
        basePriceINR: 2400,
        basePriceUSD: 85,
        bedType: '1 Queen / Large Single Bed',
        maxGuests: 1,
        amenities: ['Garden View', 'Tea / Coffee Maker', 'Smart TV 43"', 'Rain Shower', 'Premium Toiletries'],
      },
      {
        id: '1-c',
        subLetter: 'c',
        name: 'Executive Room',
        fullName: 'Single Room - Executive Room',
        basePriceINR: 3200,
        basePriceUSD: 115,
        bedType: '1 King Bed (Single Occupancy)',
        maxGuests: 1,
        amenities: ['Executive Lounge Access', 'City Skyline View', 'Ergonomic Chair', 'Espresso Machine', 'Iron & Board'],
      },
      {
        id: '1-d',
        subLetter: 'd',
        name: 'Suite Room',
        fullName: 'Single Room - Suite Room',
        basePriceINR: 4500,
        basePriceUSD: 160,
        bedType: '1 Royal King Suite Bed',
        maxGuests: 1,
        amenities: ['Private Living Space', 'Soaking Bathtub', 'Butler Call Service', 'Minibar Complimentary', 'Priority Check-in'],
      },
    ],
  },
  {
    id: 'cat-2',
    categoryNumber: 2,
    name: 'Double Room',
    description: 'Tailored for couples, co-travelers, and holiday makers offering spacious layouts, luxurious bedding, and scenic vistas.',
    maxGuests: 2,
    subtypes: [
      {
        id: '2-a',
        subLetter: 'a',
        name: 'Standard Room',
        fullName: 'Double Room - Standard Room',
        basePriceINR: 2600,
        basePriceUSD: 95,
        bedType: '1 Double / Queen Bed',
        maxGuests: 2,
        amenities: ['Double Ensuite Bath', 'Free High-speed Wi-Fi', 'Air Conditioning', 'Flat Screen TV', 'Wardrobe'],
      },
      {
        id: '2-b',
        subLetter: 'b',
        name: 'Deluxe Room',
        fullName: 'Double Room - Deluxe Room',
        basePriceINR: 3400,
        basePriceUSD: 120,
        bedType: '1 King Size Bed',
        maxGuests: 2,
        amenities: ['Private Balcony', 'Pool / Courtyard View', 'Smart TV 50"', 'Minibar', 'Bathrobes & Slippers'],
      },
      {
        id: '2-c',
        subLetter: 'c',
        name: 'Executive Room',
        fullName: 'Double Room - Executive Room',
        basePriceINR: 4500,
        basePriceUSD: 160,
        bedType: '1 Master King Bed',
        maxGuests: 2,
        amenities: ['Executive Club Access', 'Evening Cocktails', 'Panoramic Windows', 'Deep Soaking Tub', 'Breakfast Included'],
      },
      {
        id: '2-d',
        subLetter: 'd',
        name: 'Suite Room',
        fullName: 'Double Room - Suite Room',
        basePriceINR: 6500,
        basePriceUSD: 230,
        bedType: '1 Grand King Suite Bed',
        maxGuests: 2,
        amenities: ['Separate Living & Dining Room', 'Jacuzzi Bath', 'Dedicated Butler Service', 'Airport Pick & Drop', 'Fruit Basket'],
      },
    ],
  },
  {
    id: 'cat-3',
    categoryNumber: 3,
    name: 'Twin Sharing Room',
    description: 'Features two distinct single twin beds, ideal for business colleagues, friends, and tour groups traveling together.',
    maxGuests: 2,
    basePriceINR: 2800,
    basePriceUSD: 100,
    bedType: '2 Individual Twin Beds',
    amenities: ['2 Separate Twin Beds', 'Dual Reading Lamps', 'Ensuite Bathroom', 'Air Conditioning', 'High-Speed Wi-Fi', 'Workstation'],
  },
  {
    id: 'cat-4',
    categoryNumber: 4,
    name: 'Triple Sharing Room',
    description: 'Comfortably accommodates 3 guests with three single beds or one double and one single bed, optimized for small groups.',
    maxGuests: 3,
    basePriceINR: 3800,
    basePriceUSD: 135,
    bedType: '3 Separate Beds or 1 Double + 1 Single',
    amenities: ['3 Sleeping Stations', 'Spacious Triple Wardrobe', 'Large Bathroom with Hot Shower', 'Smart TV', 'Tea / Coffee Station'],
  },
  {
    id: 'cat-5',
    categoryNumber: 5,
    name: 'Super Deluxe Room',
    description: 'Elevated luxury with premium furnishings, high-floor vantage points, designer bathrooms, and bespoke hospitality touches.',
    maxGuests: 3,
    basePriceINR: 5200,
    basePriceUSD: 185,
    bedType: '1 Luxury King Bed + Daybed / Sofa',
    amenities: ['High Floor Panoramic View', 'Marble Clad Bathroom', 'Bose Sound System', 'Nespresso Coffee Machine', 'Daily Fresh Flowers'],
  },
  {
    id: 'cat-6',
    categoryNumber: 6,
    name: 'Family Room',
    description: 'Spacious interconnected suites designed for families with children, featuring generous living areas and child-friendly amenities.',
    maxGuests: 5,
    basePriceINR: 7500,
    basePriceUSD: 265,
    bedType: '1 Master King Bed + 2 Twin Beds / Sofa Bunk',
    amenities: ['2 Connected Rooms / Living Area', '2 Full Bathrooms', 'Kids Entertainment & Board Games', 'Kitchenette with Microwave', 'Baby Cot on Request'],
  },
];

const INITIAL_PHYSICAL_ROOMS: RoomItem[] = [
  // Floor 1: Single & Double Standard / Deluxe
  { id: 'r-101', number: '101', category: 'Single Room', type: 'Single Room - Standard Room', floor: 1, status: 'OCCUPIED', price: 1800, currency: 'INR', maxOccupancy: 1, bedType: '1 Single Bed', features: ['Ensuite Bath', 'Wi-Fi', 'Work Desk'] },
  { id: 'r-102', number: '102', category: 'Single Room', type: 'Single Room - Deluxe Room', floor: 1, status: 'VACANT_CLEAN', price: 2400, currency: 'INR', maxOccupancy: 1, bedType: '1 Queen Bed', features: ['Garden View', 'Smart TV', 'Rain Shower'] },
  { id: 'r-103', number: '103', category: 'Single Room', type: 'Single Room - Executive Room', floor: 1, status: 'INSPECTED', price: 3200, currency: 'INR', maxOccupancy: 1, bedType: '1 King Bed', features: ['Lounge Access', 'Espresso Maker'] },
  { id: 'r-104', number: '104', category: 'Single Room', type: 'Single Room - Suite Room', floor: 1, status: 'VACANT_DIRTY', price: 4500, currency: 'INR', maxOccupancy: 1, bedType: '1 Royal King Suite Bed', features: ['Living Area', 'Bathtub', 'Butler Service'] },
  
  // Floor 2: Double Rooms
  { id: 'r-201', number: '201', category: 'Double Room', type: 'Double Room - Standard Room', floor: 2, status: 'OCCUPIED', price: 2600, currency: 'INR', maxOccupancy: 2, bedType: '1 Queen Bed', features: ['Double Ensuite', 'AC', 'Wi-Fi'] },
  { id: 'r-202', number: '202', category: 'Double Room', type: 'Double Room - Deluxe Room', floor: 2, status: 'VACANT_CLEAN', price: 3400, currency: 'INR', maxOccupancy: 2, bedType: '1 King Size Bed', features: ['Private Balcony', 'Minibar', 'Smart TV 50"'] },
  { id: 'r-203', number: '203', category: 'Double Room', type: 'Double Room - Executive Room', floor: 2, status: 'INSPECTED', price: 4500, currency: 'INR', maxOccupancy: 2, bedType: '1 Master King Bed', features: ['Club Access', 'Evening Cocktails', 'Soaking Tub'] },
  { id: 'r-204', number: '204', category: 'Double Room', type: 'Double Room - Suite Room', floor: 2, status: 'OCCUPIED', price: 6500, currency: 'INR', maxOccupancy: 2, bedType: '1 Grand King Suite Bed', features: ['Jacuzzi Bath', 'Living & Dining Area', 'Butler Call'] },
  
  // Floor 3: Twin & Triple Sharing
  { id: 'r-301', number: '301', category: 'Twin Sharing Room', type: 'Twin Sharing Room', floor: 3, status: 'VACANT_CLEAN', price: 2800, currency: 'INR', maxOccupancy: 2, bedType: '2 Individual Twin Beds', features: ['2 Twin Beds', 'Dual Reading Lamps', 'Ensuite'] },
  { id: 'r-302', number: '302', category: 'Twin Sharing Room', type: 'Twin Sharing Room', floor: 3, status: 'INSPECTED', price: 2800, currency: 'INR', maxOccupancy: 2, bedType: '2 Individual Twin Beds', features: ['2 Twin Beds', 'Workstation', 'Wi-Fi'] },
  { id: 'r-303', number: '303', category: 'Triple Sharing Room', type: 'Triple Sharing Room', floor: 3, status: 'VACANT_DIRTY', price: 3800, currency: 'INR', maxOccupancy: 3, bedType: '3 Separate Beds', features: ['3 Beds', 'Triple Wardrobe', 'Hot Shower'] },
  { id: 'r-304', number: '304', category: 'Triple Sharing Room', type: 'Triple Sharing Room', floor: 3, status: 'OUT_OF_ORDER', price: 3800, currency: 'INR', maxOccupancy: 3, bedType: '1 Double + 1 Single', features: ['AC Maintenance', '3 Occupancy'] },

  // Floor 4: Super Deluxe & Family Rooms
  { id: 'r-401', number: '401', category: 'Super Deluxe Room', type: 'Super Deluxe Room', floor: 4, status: 'INSPECTED', price: 5200, currency: 'INR', maxOccupancy: 3, bedType: '1 Luxury King Bed + Sofa Bed', features: ['Panoramic Skyline', 'Marble Bath', 'Bose Sound'] },
  { id: 'r-402', number: '402', category: 'Family Room', type: 'Family Room', floor: 4, status: 'OCCUPIED', price: 7500, currency: 'INR', maxOccupancy: 5, bedType: '1 Master King + 2 Twin Beds', features: ['2 Connected Rooms', '2 Full Baths', 'Kitchenette'] },
  { id: 'r-403', number: '403', category: 'Family Room', type: 'Family Room', floor: 4, status: 'VACANT_CLEAN', price: 7500, currency: 'INR', maxOccupancy: 5, bedType: '1 Master King + 2 Twin Beds', features: ['Kids Games Area', '2 Full Baths', 'Microwave'] },
];

const RATE_PLANS = [
  {
    code: 'EP',
    name: 'European Plan (Room Only)',
    multiplier: '1.0x Base',
    calcRate: 'Base Room Tariff',
    inclusions: 'Accommodation only, high-speed Wi-Fi, swimming pool & fitness gym access.',
  },
  {
    code: 'CP',
    name: 'Continental Plan (Bed & Breakfast)',
    multiplier: '1.18x Base',
    calcRate: 'Base Tariff + ₹350 / person',
    inclusions: 'Elaborate Continental & Indian breakfast buffet at The Spice Pavilion.',
  },
  {
    code: 'MAP',
    name: 'Modified American Plan (Half Board)',
    multiplier: '1.40x Base',
    calcRate: 'Base Tariff + ₹750 / person',
    inclusions: 'Breakfast buffet + choice of 4-course Chef Lunch or Dinner.',
  },
  {
    code: 'AP',
    name: 'American Plan (Full Board)',
    multiplier: '1.65x Base',
    calcRate: 'Base Tariff + ₹1,250 / person',
    inclusions: 'All 3 major meals (Breakfast, Lunch, Dinner), evening high tea, and airport shuttle.',
  },
];

export const RoomsView = () => {
  const [rooms, setRooms] = useState<RoomItem[]>(() => {
    const saved = localStorage.getItem('aurastays_rooms_inventory');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to parse rooms inventory', e);
      }
    }
    return INITIAL_PHYSICAL_ROOMS;
  });

  const [activeTab, setActiveTab] = useState<'categories' | 'inventory' | 'rates'>('categories');
  const [search, setSearch] = useState('');
  const [filterCategory, setFilterCategory] = useState<string>('ALL');
  const [filterStatus, setFilterStatus] = useState<string>('ALL');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Add Room Modal State
  const [isAddRoomModalOpen, setIsAddRoomModalOpen] = useState(false);
  const [newRoomData, setNewRoomData] = useState({
    number: '',
    category: 'Single Room',
    type: 'Single Room - Standard Room',
    floor: 1,
    status: 'VACANT_CLEAN' as RoomItem['status'],
    price: 1800,
    bedType: '1 Single Bed',
    maxOccupancy: 1,
    features: 'Ensuite Bath, Wi-Fi, AC',
  });

  // Persist rooms to localStorage
  useEffect(() => {
    localStorage.setItem('aurastays_rooms_inventory', JSON.stringify(rooms));
  }, [rooms]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const handleCategorySelectForNewRoom = (catName: string) => {
    const cat = HOTEL_ROOM_CATEGORIES.find((c) => c.name === catName);
    if (!cat) return;

    if (cat.subtypes && cat.subtypes.length > 0) {
      const firstSub = cat.subtypes[0];
      setNewRoomData((prev) => ({
        ...prev,
        category: catName,
        type: firstSub.fullName,
        price: firstSub.basePriceINR,
        bedType: firstSub.bedType,
        maxOccupancy: firstSub.maxGuests,
      }));
    } else {
      setNewRoomData((prev) => ({
        ...prev,
        category: catName,
        type: cat.name,
        price: cat.basePriceINR || 2800,
        bedType: cat.bedType || 'Comfort Bed',
        maxOccupancy: cat.maxGuests,
      }));
    }
  };

  const handleSubtypeSelectForNewRoom = (typeFullName: string) => {
    for (const cat of HOTEL_ROOM_CATEGORIES) {
      if (cat.subtypes) {
        const sub = cat.subtypes.find((s) => s.fullName === typeFullName);
        if (sub) {
          setNewRoomData((prev) => ({
            ...prev,
            type: sub.fullName,
            price: sub.basePriceINR,
            bedType: sub.bedType,
            maxOccupancy: sub.maxGuests,
          }));
          return;
        }
      }
    }
  };

  const handleCreateRoom = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newRoomData.number.trim()) {
      showToast('⚠️ Please enter a room number');
      return;
    }

    if (rooms.some((r) => r.number === newRoomData.number.trim())) {
      showToast(`⚠️ Room ${newRoomData.number} already exists!`);
      return;
    }

    const created: RoomItem = {
      id: `r-${Date.now()}`,
      number: newRoomData.number.trim(),
      category: newRoomData.category,
      type: newRoomData.type,
      floor: Number(newRoomData.floor) || 1,
      status: newRoomData.status,
      price: Number(newRoomData.price) || 2000,
      currency: 'INR',
      maxOccupancy: newRoomData.maxOccupancy,
      bedType: newRoomData.bedType,
      features: newRoomData.features.split(',').map((f) => f.trim()).filter(Boolean),
    };

    setRooms((prev) => [created, ...prev]);
    setIsAddRoomModalOpen(false);
    showToast(`✅ Room ${created.number} (${created.type}) successfully registered!`);
  };

  const updateRoomStatus = (id: string, newStatus: RoomItem['status']) => {
    setRooms((prev) =>
      prev.map((r) => (r.id === id ? { ...r, status: newStatus } : r))
    );
    showToast(`Updated status to ${newStatus.replace('_', ' ')}`);
  };

  const jumpToCategoryInInventory = (categoryName: string) => {
    setFilterCategory(categoryName);
    setActiveTab('inventory');
  };

  const filteredRooms = rooms.filter((r) => {
    if (filterStatus !== 'ALL' && r.status !== filterStatus) return false;
    if (filterCategory !== 'ALL' && r.category !== filterCategory && r.type !== filterCategory) return false;
    if (
      search &&
      !r.number.toLowerCase().includes(search.toLowerCase()) &&
      !r.type.toLowerCase().includes(search.toLowerCase()) &&
      !(r.category || '').toLowerCase().includes(search.toLowerCase())
    ) {
      return false;
    }
    return true;
  });

  return (
    <div className="space-y-6">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-5 right-5 z-50 flex items-center gap-2 px-4 py-3 bg-slate-900 dark:bg-slate-800 text-white rounded-xl shadow-2xl border border-blue-500/30 text-xs font-semibold animate-in slide-in-from-top-2">
          <Sparkles className="w-4 h-4 text-blue-400 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Header Bar */}
      <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/70 px-2.5 py-0.5 rounded-full border border-blue-200 dark:border-blue-900/60">
              Accommodation Master Matrix
            </span>
            <span className="text-xs text-slate-500 dark:text-slate-400">
              6 Categories • 12 Room Types • {rooms.length} Physical Keys
            </span>
          </div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white mt-1 flex items-center gap-2">
            Hotel Room Categories & Inventory Matrix
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Single, Double, Twin, Triple, Super Deluxe, and Family Room classifications with dynamic rate multipliers.
          </p>
        </div>

        {/* Tab Toggle & Actions */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-950 rounded-xl border border-slate-200/60 dark:border-slate-800">
            <button
              onClick={() => setActiveTab('categories')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                activeTab === 'categories'
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              Categories Master (6)
            </button>
            <button
              onClick={() => setActiveTab('inventory')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                activeTab === 'inventory'
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              Physical Rooms ({rooms.length})
            </button>
            <button
              onClick={() => setActiveTab('rates')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                activeTab === 'rates'
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              Rate Plans (EP, CP, MAP, AP)
            </button>
          </div>

          <button
            onClick={() => setIsAddRoomModalOpen(true)}
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold rounded-xl text-xs shadow-md shadow-blue-500/20 active:scale-95 transition-all cursor-pointer whitespace-nowrap"
          >
            <Plus className="w-4 h-4" />
            <span>+ Add Room</span>
          </button>
        </div>
      </div>

      {/* =========================================================================
          TAB 1: ROOM CATEGORIES & MASTER HIERARCHY
         ========================================================================= */}
      {activeTab === 'categories' && (
        <div className="space-y-6">
          {/* Quick Summary Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {HOTEL_ROOM_CATEGORIES.map((cat) => {
              const count = rooms.filter(
                (r) => r.category === cat.name || r.type.startsWith(cat.name)
              ).length;

              return (
                <div
                  key={cat.id}
                  onClick={() => jumpToCategoryInInventory(cat.name)}
                  className="bg-white dark:bg-slate-900 p-3.5 rounded-xl border border-slate-200/80 dark:border-slate-800 shadow-xs hover:border-blue-500 dark:hover:border-blue-500 cursor-pointer transition-all group"
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-blue-600 dark:text-blue-400 font-mono">
                      Cat {cat.categoryNumber}
                    </span>
                    <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                      {count} Keys
                    </span>
                  </div>
                  <div className="font-bold text-slate-900 dark:text-white text-xs mt-1 truncate group-hover:text-blue-600">
                    {cat.name}
                  </div>
                  <div className="text-[11px] text-slate-400 dark:text-slate-500 mt-0.5">
                    {cat.subtypes ? `${cat.subtypes.length} Subtypes` : `Max ${cat.maxGuests} Guests`}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Detailed Category Sections */}
          <div className="space-y-6">
            {HOTEL_ROOM_CATEGORIES.map((cat) => (
              <div
                key={cat.id}
                className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/90 dark:border-slate-800 p-5 shadow-xs space-y-4"
              >
                {/* Category Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800 gap-2">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 text-white font-bold text-sm flex items-center justify-center shrink-0 shadow-xs">
                      {cat.categoryNumber}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="text-base font-bold text-slate-900 dark:text-white">
                          {cat.categoryNumber}. {cat.name}
                        </h3>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-900">
                          Capacity: {cat.maxGuests} {cat.maxGuests > 1 ? 'Guests' : 'Guest'}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                        {cat.description}
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={() => jumpToCategoryInInventory(cat.name)}
                    className="text-xs font-bold text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 hover:underline flex items-center gap-1 self-start sm:self-center"
                  >
                    <span>View Keys in Inventory</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* If category has subtypes (Single Room & Double Room) */}
                {cat.subtypes && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                    {cat.subtypes.map((sub) => (
                      <div
                        key={sub.id}
                        className="bg-slate-50/70 dark:bg-slate-800/40 rounded-xl border border-slate-200/80 dark:border-slate-700/60 p-4 space-y-3 hover:border-blue-300 dark:hover:border-blue-700 transition-colors"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold font-mono px-2 py-0.5 rounded-md bg-blue-100 dark:bg-blue-950 text-blue-800 dark:text-blue-300 border border-blue-200 dark:border-blue-800">
                            {sub.subLetter}) {sub.name}
                          </span>
                          <span className="text-xs font-black font-mono text-slate-900 dark:text-white">
                            ₹{sub.basePriceINR.toLocaleString('en-IN')}
                            <span className="text-[10px] text-slate-400 font-normal"> / nt</span>
                          </span>
                        </div>

                        <div>
                          <div className="text-[11px] font-semibold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                            <Bed className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                            <span>{sub.bedType}</span>
                          </div>
                          <div className="text-[10px] text-slate-400 dark:text-slate-500 mt-0.5">
                            Approx ${sub.basePriceUSD} USD per night
                          </div>
                        </div>

                        {/* Amenities Chips */}
                        <div className="flex flex-wrap gap-1 pt-1 border-t border-slate-200/60 dark:border-slate-700/50">
                          {sub.amenities.map((a, i) => (
                            <span
                              key={i}
                              className="text-[9px] font-medium px-1.5 py-0.5 rounded bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200/60 dark:border-slate-700"
                            >
                              {a}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* If category is standalone (Twin, Triple, Super Deluxe, Family) */}
                {!cat.subtypes && (
                  <div className="bg-slate-50/70 dark:bg-slate-800/40 rounded-xl border border-slate-200/80 dark:border-slate-700/60 p-4 space-y-3">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold font-mono px-2 py-0.5 rounded-md bg-blue-100 dark:bg-blue-950 text-blue-800 dark:text-blue-300 border border-blue-200 dark:border-blue-800">
                          Classified Suite
                        </span>
                        <div className="text-xs font-semibold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
                          <Bed className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                          <span>{cat.bedType}</span>
                        </div>
                      </div>

                      <div className="text-right">
                        <span className="text-base font-black font-mono text-slate-900 dark:text-white">
                          ₹{(cat.basePriceINR || 0).toLocaleString('en-IN')}
                        </span>
                        <span className="text-xs text-slate-400"> / night (${cat.basePriceUSD} USD)</span>
                      </div>
                    </div>

                    {/* Amenities Chips */}
                    <div className="flex flex-wrap gap-1.5 pt-2 border-t border-slate-200/60 dark:border-slate-700/50">
                      {(cat.amenities || []).map((a, i) => (
                        <span
                          key={i}
                          className="text-[10px] font-medium px-2 py-0.5 rounded-md bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200/60 dark:border-slate-700"
                        >
                          {a}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* =========================================================================
          TAB 2: PHYSICAL ROOM INVENTORY
         ========================================================================= */}
      {activeTab === 'inventory' && (
        <div className="space-y-4">
          {/* Filter & Search Bar */}
          <div className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200/80 dark:border-slate-800 shadow-xs flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
            <div className="relative w-full md:w-80">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search room number, category, or type..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-9 pr-3 py-2 text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-hidden focus:ring-2 focus:ring-blue-500/30"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {/* Category Filter */}
              <select
                value={filterCategory}
                onChange={(e) => setFilterCategory(e.target.value)}
                className="px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-300 focus:outline-hidden focus:ring-2 focus:ring-blue-500/30"
              >
                <option value="ALL">All 6 Categories</option>
                {HOTEL_ROOM_CATEGORIES.map((cat) => (
                  <option key={cat.id} value={cat.name}>
                    {cat.categoryNumber}. {cat.name}
                  </option>
                ))}
              </select>

              {/* Status Filter */}
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-300 focus:outline-hidden focus:ring-2 focus:ring-blue-500/30"
              >
                <option value="ALL">All Statuses</option>
                <option value="VACANT_CLEAN">Vacant Clean</option>
                <option value="INSPECTED">Inspected (Ready)</option>
                <option value="OCCUPIED">Occupied</option>
                <option value="VACANT_DIRTY">Vacant Dirty</option>
                <option value="OUT_OF_ORDER">Out of Order</option>
              </select>
            </div>
          </div>

          {/* Rooms Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredRooms.length === 0 ? (
              <div className="col-span-full py-12 text-center text-slate-400 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800">
                <Bed className="w-8 h-8 mx-auto mb-2 text-slate-300 dark:text-slate-600" />
                <p className="font-semibold text-slate-700 dark:text-slate-300 text-sm">
                  No rooms match your filter criteria
                </p>
                <p className="text-xs text-slate-400 mt-1">
                  Adjust the search terms or category filter to view rooms.
                </p>
              </div>
            ) : (
              filteredRooms.map((room) => (
                <div
                  key={room.id}
                  className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-4 shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between space-y-3"
                >
                  <div>
                    {/* Header: Key & Status */}
                    <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3 mb-2.5">
                      <div className="flex items-center gap-2.5">
                        <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-300 font-bold font-mono text-base flex items-center justify-center border border-blue-200/60 dark:border-blue-900/40">
                          {room.number}
                        </div>
                        <div>
                          <div className="font-bold text-slate-900 dark:text-white text-sm leading-tight">
                            {room.type}
                          </div>
                          <div className="text-[11px] text-slate-400 dark:text-slate-500 mt-0.5">
                            Floor {room.floor} • Base: ₹{room.price.toLocaleString('en-IN')}/nt
                          </div>
                        </div>
                      </div>

                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                          room.status === 'OCCUPIED'
                            ? 'bg-emerald-100 dark:bg-emerald-950/70 text-emerald-800 dark:text-emerald-300 border border-emerald-200/50 dark:border-emerald-800'
                            : room.status === 'INSPECTED'
                            ? 'bg-teal-100 dark:bg-teal-950/70 text-teal-800 dark:text-teal-300 border border-teal-200/50 dark:border-teal-800'
                            : room.status === 'VACANT_CLEAN'
                            ? 'bg-blue-100 dark:bg-blue-950/70 text-blue-800 dark:text-blue-300 border border-blue-200/50 dark:border-blue-800'
                            : room.status === 'VACANT_DIRTY'
                            ? 'bg-amber-100 dark:bg-amber-950/70 text-amber-800 dark:text-amber-300 border border-amber-200/50 dark:border-amber-800'
                            : 'bg-rose-100 dark:bg-rose-950/70 text-rose-800 dark:text-rose-300 border border-rose-200/50 dark:border-rose-800'
                        }`}
                      >
                        {room.status.replace(/_/g, ' ')}
                      </span>
                    </div>

                    {/* Category & Bed Info */}
                    <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400 mb-2">
                      <span className="font-semibold text-blue-600 dark:text-blue-400">
                        {room.category || 'Standard Category'}
                      </span>
                      <span>{room.bedType || 'Comfort Bed'}</span>
                    </div>

                    {/* Features */}
                    <div className="flex flex-wrap gap-1 mb-2">
                      {room.features.map((f, i) => (
                        <span
                          key={i}
                          className="text-[10px] font-medium bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 px-2 py-0.5 rounded-md border border-slate-200/40 dark:border-slate-700/50"
                        >
                          {f}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Status Quick Switcher */}
                  <div className="flex items-center justify-between pt-2.5 border-t border-slate-100 dark:border-slate-800 text-xs">
                    <span className="text-slate-400 dark:text-slate-500 font-medium">Quick Status:</span>
                    <select
                      value={room.status}
                      onChange={(e) => updateRoomStatus(room.id, e.target.value as any)}
                      className="text-xs font-semibold px-2 py-1 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-700 dark:text-slate-200 focus:outline-hidden"
                    >
                      <option value="VACANT_CLEAN">Vacant Clean</option>
                      <option value="INSPECTED">Inspected (Ready)</option>
                      <option value="OCCUPIED">Occupied</option>
                      <option value="VACANT_DIRTY">Vacant Dirty</option>
                      <option value="OUT_OF_ORDER">Out of Order</option>
                    </select>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* =========================================================================
          TAB 3: DYNAMIC RATE PLANS & MEAL PLANS (EP, CP, MAP, AP)
         ========================================================================= */}
      {activeTab === 'rates' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {RATE_PLANS.map((plan) => (
            <div
              key={plan.code}
              className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-3"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Tag className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                  <span className="font-bold text-slate-900 dark:text-white text-base">
                    {plan.code} — {plan.name}
                  </span>
                </div>
                <span className="font-mono text-xs font-bold px-2.5 py-0.5 bg-blue-50 dark:bg-blue-950 text-blue-800 dark:text-blue-300 rounded-md border border-blue-200 dark:border-blue-800">
                  {plan.multiplier}
                </span>
              </div>
              <div className="text-xs font-mono font-medium text-blue-600 dark:text-blue-400">
                Formula: {plan.calcRate}
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                {plan.inclusions}
              </p>
              <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs text-slate-400">
                <span>Applies to all 6 Room Categories</span>
                <span className="text-blue-600 dark:text-blue-400 font-semibold">Active & Live</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* =========================================================================
          MODAL: ADD NEW ROOM
         ========================================================================= */}
      {isAddRoomModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs animate-in fade-in duration-150">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl max-w-lg w-full shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
            {/* Modal Header */}
            <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50/50 dark:bg-slate-800/40">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-xs">
                  <Bed className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 dark:text-white text-base">
                    Register New Hotel Room
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Assign room number to one of the 6 official categories
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsAddRoomModalOpen(false)}
                className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Form */}
            <form onSubmit={handleCreateRoom} className="p-6 space-y-4 overflow-y-auto">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">
                    Room Number <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    autoFocus
                    placeholder="e.g. 105 or 205"
                    value={newRoomData.number}
                    onChange={(e) => setNewRoomData({ ...newRoomData, number: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-mono font-bold text-blue-600 dark:text-blue-400 focus:outline-hidden focus:ring-2 focus:ring-blue-500/30"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">
                    Floor Level
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={10}
                    value={newRoomData.floor}
                    onChange={(e) => setNewRoomData({ ...newRoomData, floor: Number(e.target.value) })}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-semibold text-slate-800 dark:text-slate-200 focus:outline-hidden focus:ring-2 focus:ring-blue-500/30"
                  />
                </div>
              </div>

              {/* Category Selector (1 to 6) */}
              <div>
                <label className="block text-[11px] font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">
                  1 of 6 Official Room Categories <span className="text-red-500">*</span>
                </label>
                <select
                  value={newRoomData.category}
                  onChange={(e) => handleCategorySelectForNewRoom(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-bold text-slate-800 dark:text-slate-200 focus:outline-hidden focus:ring-2 focus:ring-blue-500/30"
                >
                  {HOTEL_ROOM_CATEGORIES.map((cat) => (
                    <option key={cat.id} value={cat.name}>
                      {cat.categoryNumber}. {cat.name} (Max {cat.maxGuests} Guests)
                    </option>
                  ))}
                </select>
              </div>

              {/* Subtype Selector if applicable */}
              {HOTEL_ROOM_CATEGORIES.find((c) => c.name === newRoomData.category)?.subtypes && (
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">
                    Room Classification / Subtype
                  </label>
                  <select
                    value={newRoomData.type}
                    onChange={(e) => handleSubtypeSelectForNewRoom(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-semibold text-slate-800 dark:text-slate-200 focus:outline-hidden focus:ring-2 focus:ring-blue-500/30"
                  >
                    {HOTEL_ROOM_CATEGORIES.find((c) => c.name === newRoomData.category)?.subtypes?.map(
                      (sub) => (
                        <option key={sub.id} value={sub.fullName}>
                          {sub.subLetter}) {sub.name} — ₹{sub.basePriceINR.toLocaleString('en-IN')}/nt (${sub.basePriceUSD})
                        </option>
                      )
                    )}
                  </select>
                </div>
              )}

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">
                    Base Rate (₹ INR)
                  </label>
                  <input
                    type="number"
                    value={newRoomData.price}
                    onChange={(e) => setNewRoomData({ ...newRoomData, price: Number(e.target.value) })}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-mono font-bold text-slate-900 dark:text-white"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">
                    Initial Status
                  </label>
                  <select
                    value={newRoomData.status}
                    onChange={(e) => setNewRoomData({ ...newRoomData, status: e.target.value as any })}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-semibold text-slate-800 dark:text-slate-200"
                  >
                    <option value="VACANT_CLEAN">Vacant Clean</option>
                    <option value="INSPECTED">Inspected (Ready)</option>
                    <option value="VACANT_DIRTY">Vacant Dirty</option>
                    <option value="OUT_OF_ORDER">Out of Order</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">
                  Bedding Configuration
                </label>
                <input
                  type="text"
                  value={newRoomData.bedType}
                  onChange={(e) => setNewRoomData({ ...newRoomData, bedType: e.target.value })}
                  placeholder="e.g. 1 King Size Bed or 2 Twin Beds"
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-semibold text-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">
                  Features & Amenities (Comma Separated)
                </label>
                <input
                  type="text"
                  value={newRoomData.features}
                  onChange={(e) => setNewRoomData({ ...newRoomData, features: e.target.value })}
                  placeholder="e.g. Ensuite Bath, Wi-Fi, Balcony, Minibar"
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-medium text-slate-900 dark:text-white"
                />
              </div>

              {/* Actions */}
              <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsAddRoomModalOpen(false)}
                  className="px-4 py-2 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold rounded-xl text-xs shadow-md shadow-blue-500/20 active:scale-95 transition-all cursor-pointer"
                >
                  Save & Register Key
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
