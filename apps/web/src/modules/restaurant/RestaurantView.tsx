import React, { useState, useMemo } from 'react';
import {
  UtensilsCrossed,
  Plus,
  Search,
  Check,
  Edit2,
  Trash2,
  X,
  ChefHat,
  Filter,
  ShoppingCart,
  Receipt,
  RotateCcw,
  ConciergeBell,
  ArrowRight,
  Flame,
} from 'lucide-react';
import { GenerateOrderModal } from '../../components/GenerateOrderModal';
import { OrderItem, RestaurantOrder, ModuleId } from '../../types';

export interface MenuItem {
  id: string;
  code: string;
  name: string;
  category: string;
  type: 'VEG' | 'NON_VEG';
  price: number;
  tax: string;
  station: string;
  outlet: string;
}

const OUTLETS_LIST = [
  { id: 'out-1', code: 'OUT-REST-01', name: 'The Spice Pavilion (Fine Dining)', type: 'RESTAURANT', tables: 18, timing: '06:30 - 23:00' },
  { id: 'out-2', code: 'OUT-REST-02', name: 'The Palm Court & Cafe', type: 'CAFE', tables: 12, timing: '07:00 - 23:00' },
  { id: 'out-3', code: 'OUT-IRD-01', name: 'In-Room Dining (Room Service)', type: 'ROOM_SERVICE', tables: 0, timing: '24 Hours' },
  { id: 'out-4', code: 'OUT-POOL-01', name: 'Lagoon Poolside Cafe', type: 'POOLSIDE', tables: 8, timing: '09:00 - 19:00' },
];

const INITIAL_MENU_ITEMS: MenuItem[] = [
  // 🥦 VEG ITEMS
  {
    id: 'item-v1',
    code: 'FNB-V101',
    name: 'Veg Fried Rice',
    category: 'Rice & Noodles',
    type: 'VEG',
    price: 120,
    tax: '5%',
    station: 'Chinese & Wok Station',
    outlet: 'The Spice Pavilion',
  },
  {
    id: 'item-v2',
    code: 'FNB-V102',
    name: 'Veg Noodles',
    category: 'Rice & Noodles',
    type: 'VEG',
    price: 120,
    tax: '5%',
    station: 'Chinese & Wok Station',
    outlet: 'The Spice Pavilion',
  },
  {
    id: 'item-v3',
    code: 'FNB-V103',
    name: 'Gobi Manchurian',
    category: 'Starters',
    type: 'VEG',
    price: 140,
    tax: '5%',
    station: 'Chinese & Wok Station',
    outlet: 'The Spice Pavilion',
  },
  {
    id: 'item-v4',
    code: 'FNB-V104',
    name: 'Paneer Butter Masala',
    category: 'Curries & Gravies',
    type: 'VEG',
    price: 190,
    tax: '5%',
    station: 'Curry & Tandoor Station',
    outlet: 'The Spice Pavilion',
  },
  {
    id: 'item-v5',
    code: 'FNB-V105',
    name: 'Kaju Curry',
    category: 'Curries & Gravies',
    type: 'VEG',
    price: 210,
    tax: '5%',
    station: 'Curry & Tandoor Station',
    outlet: 'The Spice Pavilion',
  },
  {
    id: 'item-v6',
    code: 'FNB-V106',
    name: 'Veg Biryani',
    category: 'Biryanis',
    type: 'VEG',
    price: 150,
    tax: '5%',
    station: 'Biryani Station',
    outlet: 'The Spice Pavilion',
  },
  {
    id: 'item-v7',
    code: 'FNB-V107',
    name: 'Paneer Biryani',
    category: 'Biryanis',
    type: 'VEG',
    price: 190,
    tax: '5%',
    station: 'Biryani Station',
    outlet: 'The Spice Pavilion',
  },

  // 🍗 NON-VEG ITEMS
  {
    id: 'item-nv1',
    code: 'FNB-NV201',
    name: 'Chicken Fried Rice',
    category: 'Rice & Noodles',
    type: 'NON_VEG',
    price: 160,
    tax: '5%',
    station: 'Chinese & Wok Station',
    outlet: 'The Spice Pavilion',
  },
  {
    id: 'item-nv2',
    code: 'FNB-NV202',
    name: 'Chicken 65',
    category: 'Starters',
    type: 'NON_VEG',
    price: 180,
    tax: '5%',
    station: 'Fry & Grill Station',
    outlet: 'The Spice Pavilion',
  },
  {
    id: 'item-nv3',
    code: 'FNB-NV203',
    name: 'Chilli Chicken',
    category: 'Starters',
    type: 'NON_VEG',
    price: 190,
    tax: '5%',
    station: 'Chinese & Wok Station',
    outlet: 'The Spice Pavilion',
  },
  {
    id: 'item-nv4',
    code: 'FNB-NV204',
    name: 'Chicken Curry',
    category: 'Curries & Gravies',
    type: 'NON_VEG',
    price: 180,
    tax: '5%',
    station: 'Curry & Tandoor Station',
    outlet: 'The Spice Pavilion',
  },
  {
    id: 'item-nv5',
    code: 'FNB-NV205',
    name: 'Chicken Dum Biryani',
    category: 'Biryanis',
    type: 'NON_VEG',
    price: 180,
    tax: '5%',
    station: 'Biryani Station',
    outlet: 'The Spice Pavilion',
  },
  {
    id: 'item-nv6',
    code: 'FNB-NV206',
    name: 'Special Chicken Biryani',
    category: 'Biryanis',
    type: 'NON_VEG',
    price: 230,
    tax: '5%',
    station: 'Biryani Station',
    outlet: 'The Spice Pavilion',
  },
  {
    id: 'item-nv7',
    code: 'FNB-NV207',
    name: 'Mutton Biryani',
    category: 'Biryanis',
    type: 'NON_VEG',
    price: 280,
    tax: '5%',
    station: 'Biryani Station',
    outlet: 'The Spice Pavilion',
  },
  {
    id: 'item-nv8',
    code: 'FNB-NV208',
    name: 'Fish Fry',
    category: 'Seafood Starters',
    type: 'NON_VEG',
    price: 220,
    tax: '5%',
    station: 'Fry & Grill Station',
    outlet: 'The Spice Pavilion',
  },

  // 🍨 DESSERTS
  {
    id: 'item-d1',
    code: 'FNB-D301',
    name: 'Gulab Jamun (2 pcs)',
    category: 'Desserts',
    type: 'VEG',
    price: 80,
    tax: '5%',
    station: 'Dessert & Pastry Station',
    outlet: 'The Spice Pavilion',
  },
  {
    id: 'item-d2',
    code: 'FNB-D302',
    name: 'Rasmalai (2 pcs)',
    category: 'Desserts',
    type: 'VEG',
    price: 110,
    tax: '5%',
    station: 'Dessert & Pastry Station',
    outlet: 'The Spice Pavilion',
  },
  {
    id: 'item-d3',
    code: 'FNB-D303',
    name: 'Gajar Ka Halwa',
    category: 'Desserts',
    type: 'VEG',
    price: 120,
    tax: '5%',
    station: 'Dessert & Pastry Station',
    outlet: 'The Spice Pavilion',
  },
  {
    id: 'item-d4',
    code: 'FNB-D304',
    name: 'Double Ka Meetha',
    category: 'Desserts',
    type: 'VEG',
    price: 100,
    tax: '5%',
    station: 'Dessert & Pastry Station',
    outlet: 'The Spice Pavilion',
  },
  {
    id: 'item-d5',
    code: 'FNB-D305',
    name: 'Chocolate Lava Cake',
    category: 'Desserts',
    type: 'VEG',
    price: 140,
    tax: '5%',
    station: 'Dessert & Pastry Station',
    outlet: 'The Palm Court & Cafe',
  },
  {
    id: 'item-d6',
    code: 'FNB-D306',
    name: 'Vanilla Ice Cream with Hot Fudge',
    category: 'Desserts',
    type: 'VEG',
    price: 90,
    tax: '5%',
    station: 'Dessert & Pastry Station',
    outlet: 'Lagoon Poolside Cafe',
  },
  {
    id: 'item-d7',
    code: 'FNB-D307',
    name: 'Matka Kulfi',
    category: 'Desserts',
    type: 'VEG',
    price: 100,
    tax: '5%',
    station: 'Dessert & Pastry Station',
    outlet: 'The Spice Pavilion',
  },

  // 🍵 TEA (CHAI)
  {
    id: 'item-t1',
    code: 'FNB-T401',
    name: 'Masala Chai',
    category: 'Tea',
    type: 'VEG',
    price: 40,
    tax: '5%',
    station: 'Beverage & Coffee Station',
    outlet: 'The Palm Court & Cafe',
  },
  {
    id: 'item-t2',
    code: 'FNB-T402',
    name: 'Ginger Elaichi Tea',
    category: 'Tea',
    type: 'VEG',
    price: 40,
    tax: '5%',
    station: 'Beverage & Coffee Station',
    outlet: 'The Palm Court & Cafe',
  },
  {
    id: 'item-t3',
    code: 'FNB-T403',
    name: 'Irani Chai',
    category: 'Tea',
    type: 'VEG',
    price: 50,
    tax: '5%',
    station: 'Beverage & Coffee Station',
    outlet: 'The Spice Pavilion',
  },
  {
    id: 'item-t4',
    code: 'FNB-T404',
    name: 'Lemon Honey Green Tea',
    category: 'Tea',
    type: 'VEG',
    price: 60,
    tax: '5%',
    station: 'Beverage & Coffee Station',
    outlet: 'The Palm Court & Cafe',
  },
  {
    id: 'item-t5',
    code: 'FNB-T405',
    name: 'Assam Kadak Chai',
    category: 'Tea',
    type: 'VEG',
    price: 40,
    tax: '5%',
    station: 'Beverage & Coffee Station',
    outlet: 'The Palm Court & Cafe',
  },

  // ☕ COFFEES
  {
    id: 'item-c1',
    code: 'FNB-C501',
    name: 'South Indian Filter Coffee',
    category: 'Coffee',
    type: 'VEG',
    price: 50,
    tax: '5%',
    station: 'Beverage & Coffee Station',
    outlet: 'The Palm Court & Cafe',
  },
  {
    id: 'item-c2',
    code: 'FNB-C502',
    name: 'Hot Espresso',
    category: 'Coffee',
    type: 'VEG',
    price: 70,
    tax: '5%',
    station: 'Beverage & Coffee Station',
    outlet: 'The Palm Court & Cafe',
  },
  {
    id: 'item-c3',
    code: 'FNB-C503',
    name: 'Cappuccino',
    category: 'Coffee',
    type: 'VEG',
    price: 90,
    tax: '5%',
    station: 'Beverage & Coffee Station',
    outlet: 'The Palm Court & Cafe',
  },
  {
    id: 'item-c4',
    code: 'FNB-C504',
    name: 'Cafe Latte',
    category: 'Coffee',
    type: 'VEG',
    price: 100,
    tax: '5%',
    station: 'Beverage & Coffee Station',
    outlet: 'The Palm Court & Cafe',
  },
  {
    id: 'item-c5',
    code: 'FNB-C505',
    name: 'Cold Coffee with Ice Cream',
    category: 'Coffee',
    type: 'VEG',
    price: 120,
    tax: '5%',
    station: 'Beverage & Coffee Station',
    outlet: 'Lagoon Poolside Cafe',
  },
  {
    id: 'item-c6',
    code: 'FNB-C506',
    name: 'Hazelnut Iced Frappe',
    category: 'Coffee',
    type: 'VEG',
    price: 140,
    tax: '5%',
    station: 'Beverage & Coffee Station',
    outlet: 'The Palm Court & Cafe',
  },
];

interface RestaurantViewProps {
  onPlaceOrder?: (order: RestaurantOrder) => void;
  availableRooms?: { roomNumber: string; guestName: string }[];
  onNavigateToModule?: (module: ModuleId) => void;
  activeOrdersCount?: number;
}

export const RestaurantView: React.FC<RestaurantViewProps> = ({
  onPlaceOrder,
  availableRooms,
  onNavigateToModule,
  activeOrdersCount = 0,
}) => {
  const [menuItems, setMenuItems] = useState<MenuItem[]>(INITIAL_MENU_ITEMS);
  const [selectedOutlet, setSelectedOutlet] = useState(OUTLETS_LIST[0].id);
  const [search, setSearch] = useState('');
  const [dietaryFilter, setDietaryFilter] = useState<'ALL' | 'VEG' | 'NON_VEG'>('ALL');
  const [categoryFilter, setCategoryFilter] = useState<string>('ALL');
  const [addedItems, setAddedItems] = useState<Record<string, number>>({});
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<MenuItem | null>(null);
  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false);

  // New item form state
  const [formData, setFormData] = useState({
    name: '',
    category: 'Rice & Noodles',
    type: 'VEG' as 'VEG' | 'NON_VEG',
    price: 150,
    tax: '5%',
    station: 'Chinese & Wok Station',
    outlet: 'The Spice Pavilion',
  });

  const totalAddedCount = useMemo(() => {
    return Object.values(addedItems).reduce((acc, qty) => acc + qty, 0);
  }, [addedItems]);

  const totalAddedAmount = useMemo(() => {
    return Object.entries(addedItems).reduce((sum, [id, qty]) => {
      const item = menuItems.find((i) => i.id === id);
      return sum + (item ? item.price * qty : 0);
    }, 0);
  }, [addedItems, menuItems]);

  const cartOrderItems: OrderItem[] = useMemo(() => {
    return Object.entries(addedItems)
      .map(([id, qty]) => {
        const item = menuItems.find((i) => i.id === id);
        if (!item) return null;
        return {
          id: item.id,
          name: item.name,
          code: item.code,
          price: item.price,
          quantity: qty,
          type: item.type,
          station: item.station,
          category: item.category,
        };
      })
      .filter(Boolean) as OrderItem[];
  }, [addedItems, menuItems]);

  const handleAddItem = (itemId: string) => {
    setAddedItems((prev) => ({
      ...prev,
      [itemId]: (prev[itemId] || 0) + 1,
    }));
  };

  const handleRemoveItem = (itemId: string) => {
    setAddedItems((prev) => {
      const current = prev[itemId] || 0;
      if (current <= 1) {
        const next = { ...prev };
        delete next[itemId];
        return next;
      }
      return { ...prev, [itemId]: current - 1 };
    });
  };

  const handleClearCart = () => {
    setAddedItems({});
  };

  const handleOrderConfirmed = (order: RestaurantOrder) => {
    if (onPlaceOrder) {
      onPlaceOrder(order);
    }
    setAddedItems({});
  };

  const filteredItems = useMemo(() => {
    const query = search.trim().toLowerCase();
    return menuItems.filter((item) => {
      const matchesSearch =
        !query ||
        item.name.toLowerCase().includes(query) ||
        item.code.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query) ||
        item.station.toLowerCase().includes(query);

      const matchesDietary =
        dietaryFilter === 'ALL' || item.type === dietaryFilter;

      const matchesCategory =
        categoryFilter === 'ALL' || item.category === categoryFilter;

      return matchesSearch && matchesDietary && matchesCategory;
    });
  }, [menuItems, search, dietaryFilter, categoryFilter]);

  const vegCount = useMemo(() => menuItems.filter((i) => i.type === 'VEG').length, [menuItems]);
  const nonVegCount = useMemo(() => menuItems.filter((i) => i.type === 'NON_VEG').length, [menuItems]);

  const handleSelectDietary = (type: 'ALL' | 'VEG' | 'NON_VEG') => {
    setDietaryFilter(type);
    if (type !== 'ALL' && categoryFilter !== 'ALL') {
      const hasMatchingCategory = menuItems.some(
        (m) => m.category === categoryFilter && m.type === type
      );
      if (!hasMatchingCategory) {
        setCategoryFilter('ALL');
      }
    }
  };

  const handleSelectCategory = (catId: string) => {
    setCategoryFilter(catId);
    if (catId !== 'ALL' && dietaryFilter !== 'ALL') {
      const hasMatchingDietary = menuItems.some(
        (m) => m.category === catId && m.type === dietaryFilter
      );
      if (!hasMatchingDietary) {
        setDietaryFilter('ALL');
      }
    }
  };

  const handleSaveItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim()) return;

    if (editingItem) {
      setMenuItems((prev) =>
        prev.map((item) =>
          item.id === editingItem.id
            ? {
                ...item,
                name: formData.name,
                category: formData.category,
                type: formData.type,
                price: Number(formData.price),
                tax: formData.tax,
                station: formData.station,
                outlet: formData.outlet,
              }
            : item
        )
      );
      setEditingItem(null);
    } else {
      const newSku = `FNB-${formData.type === 'VEG' ? 'V' : 'NV'}${Math.floor(100 + Math.random() * 900)}`;
      const newItem: MenuItem = {
        id: `item-${Date.now()}`,
        code: newSku,
        name: formData.name,
        category: formData.category,
        type: formData.type,
        price: Number(formData.price),
        tax: formData.tax,
        station: formData.station,
        outlet: formData.outlet,
      };
      setMenuItems((prev) => [newItem, ...prev]);
    }

    setFormData({
      name: '',
      category: 'Rice & Noodles',
      type: 'VEG',
      price: 150,
      tax: '5%',
      station: 'Chinese & Wok Station',
      outlet: 'The Spice Pavilion',
    });
    setIsAddModalOpen(false);
  };

  const startEdit = (item: MenuItem) => {
    setEditingItem(item);
    setFormData({
      name: item.name,
      category: item.category,
      type: item.type,
      price: item.price,
      tax: item.tax,
      station: item.station,
      outlet: item.outlet,
    });
    setIsAddModalOpen(true);
  };

  const handleDeleteItem = (id: string) => {
    setMenuItems((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <div className="space-y-6">
      {/* Top Banner Header */}
      <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-blue-700 dark:text-blue-300 bg-blue-50 dark:bg-blue-950/80 px-2.5 py-0.5 rounded-full border border-blue-200/80 dark:border-blue-800">
              F&B Outlets & Catalog
            </span>
            <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">
              • Direct KDS & Room Service Dispatch
            </span>
          </div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white mt-1">
            Restaurant Management, Outlets & Menus
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Configure dining outlets, table floor maps, category pricing, Indian & international menu items, and prep station routing
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {totalAddedCount > 0 ? (
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-2 px-3.5 py-2 bg-blue-50 dark:bg-blue-950/70 border border-blue-200 dark:border-blue-800 rounded-xl text-xs font-semibold text-blue-700 dark:text-blue-300">
                <ShoppingCart className="w-4 h-4" />
                <span>{totalAddedCount} Added (₹{totalAddedAmount})</span>
                <button
                  onClick={handleClearCart}
                  className="ml-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                  title="Reset order"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              </div>

              <button
                onClick={() => setIsOrderModalOpen(true)}
                className="px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold rounded-xl text-xs shadow-md shadow-indigo-500/20 transition-all flex items-center gap-1.5 active:scale-[0.98] animate-pulse"
              >
                <Receipt className="w-4 h-4" />
                <span>Generate Order & GST (₹{totalAddedAmount})</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              {onNavigateToModule && (
                <>
                  <button
                    onClick={() => onNavigateToModule('room-service')}
                    className="px-3 py-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 flex items-center gap-1.5 transition-colors"
                  >
                    <ConciergeBell className="w-3.5 h-3.5 text-blue-600" />
                    <span>Room Service</span>
                  </button>

                  <button
                    onClick={() => onNavigateToModule('kds')}
                    className="px-3 py-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 flex items-center gap-1.5 transition-colors"
                  >
                    <ChefHat className="w-3.5 h-3.5 text-indigo-600" />
                    <span>Kitchen (KDS)</span>
                  </button>
                </>
              )}
            </div>
          )}

          <button
            onClick={() => {
              setEditingItem(null);
              setFormData({
                name: '',
                category: 'Rice & Noodles',
                type: 'VEG',
                price: 150,
                tax: '5%',
                station: 'Chinese & Wok Station',
                outlet: 'The Spice Pavilion',
              });
              setIsAddModalOpen(true);
            }}
            className="px-4 py-2 bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4" />
            <span>Add Item</span>
          </button>
        </div>
      </div>

      {/* Outlets Selector Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {OUTLETS_LIST.map((out) => {
          const isSelected = selectedOutlet === out.id;
          return (
            <div
              key={out.id}
              onClick={() => setSelectedOutlet(out.id)}
              className={`p-4 rounded-2xl border cursor-pointer transition-all ${
                isSelected
                  ? 'bg-blue-50/70 dark:bg-blue-950/40 border-blue-500 ring-2 ring-blue-500/20 shadow-xs'
                  : 'bg-white dark:bg-slate-900 border-slate-200/90 dark:border-slate-800 hover:border-blue-300 dark:hover:border-slate-700'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-bold text-slate-900 dark:text-white text-sm truncate">
                  {out.name}
                </span>
              </div>
              <div className="text-[11px] text-slate-400 font-mono mt-0.5">{out.code}</div>
              <div className="mt-3 pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs text-slate-600 dark:text-slate-400">
                <span>{out.tables > 0 ? `${out.tables} Tables` : 'Direct Delivery'}</span>
                <span className="font-semibold text-blue-600 dark:text-blue-400">{out.timing}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Menu Catalog Table Container */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/90 dark:border-slate-800 p-5 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                Active Menu Items & Modifiers
              </h3>
              <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                {menuItems.length} items
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Food Menu • {totalAddedCount} added • Click "Generate Order & GST" when ready to checkout
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {/* Dietary Filter Pills */}
            <div className="inline-flex rounded-xl bg-slate-100 dark:bg-slate-800 p-1 text-xs font-semibold">
              <button
                onClick={() => handleSelectDietary('ALL')}
                className={`px-3 py-1 rounded-lg transition-all ${
                  dietaryFilter === 'ALL'
                    ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs font-bold'
                    : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                All ({menuItems.length})
              </button>
              <button
                onClick={() => handleSelectDietary('VEG')}
                className={`px-3 py-1 rounded-lg flex items-center gap-1.5 transition-all ${
                  dietaryFilter === 'VEG'
                    ? 'bg-white dark:bg-slate-900 text-emerald-600 dark:text-emerald-400 shadow-xs font-bold'
                    : 'text-slate-500 hover:text-emerald-600 dark:hover:text-emerald-400'
                }`}
              >
                <span>🥦 Veg ({vegCount})</span>
              </button>
              <button
                onClick={() => handleSelectDietary('NON_VEG')}
                className={`px-3 py-1 rounded-lg flex items-center gap-1.5 transition-all ${
                  dietaryFilter === 'NON_VEG'
                    ? 'bg-white dark:bg-slate-900 text-rose-600 dark:text-rose-400 shadow-xs font-bold'
                    : 'text-slate-500 hover:text-rose-600 dark:hover:text-rose-400'
                }`}
              >
                <span>🍗 Non-Veg ({nonVegCount})</span>
              </button>
            </div>

            {/* Search Input */}
            <div className="relative w-full sm:w-64">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search Biryani, Paneer, Fried Rice..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-9 pr-3 py-1.5 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20"
              />
            </div>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-thin">
          {[
            { id: 'ALL', label: 'All Items' },
            { id: 'Desserts', label: '🍨 Desserts' },
            { id: 'Tea', label: '🍵 Tea' },
            { id: 'Coffee', label: '☕ Coffee' },
            { id: 'Biryanis', label: 'Biryanis' },
            { id: 'Rice & Noodles', label: 'Rice & Noodles' },
            { id: 'Curries & Gravies', label: 'Curries & Gravies' },
            { id: 'Starters', label: 'Starters' },
            { id: 'Seafood Starters', label: 'Seafood Starters' },
          ].map((cat) => {
            const count =
              cat.id === 'ALL'
                ? menuItems.length
                : menuItems.filter((m) => m.category === cat.id).length;
            const isSelected = categoryFilter === cat.id;

            return (
              <button
                key={cat.id}
                onClick={() => handleSelectCategory(cat.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all flex items-center gap-1.5 ${
                  isSelected
                    ? 'bg-blue-600 text-white shadow-xs font-bold'
                    : 'bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300'
                }`}
              >
                <span>{cat.label}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                    isSelected
                      ? 'bg-white/20 text-white'
                      : 'bg-slate-200 dark:bg-slate-700 text-slate-500 dark:text-slate-400'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Menu Items Table */}
        <div className="overflow-x-auto rounded-xl border border-slate-200/80 dark:border-slate-800">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-50/90 dark:bg-slate-950/70 border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 uppercase tracking-wider text-[10px] font-bold">
                <th className="py-3 px-3.5">ITEM NAME & SKU</th>
                <th className="py-3 px-3">CATEGORY</th>
                <th className="py-3 px-3">OUTLET</th>
                <th className="py-3 px-3">KITCHEN STATION</th>
                <th className="py-3 px-3">PRICE & TAX</th>
                <th className="py-3 px-3.5 text-right">ACTIONS</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {filteredItems.length === 0 ? (
                <tr>
                  <td colSpan={6} className="text-center py-12 text-slate-400 dark:text-slate-500">
                    <div className="flex flex-col items-center justify-center gap-2.5">
                      <UtensilsCrossed className="w-8 h-8 text-slate-300 dark:text-slate-600" />
                      <div>
                        <p className="font-bold text-sm text-slate-800 dark:text-slate-200">
                          {search
                            ? `No menu items matching "${search}"`
                            : `No ${dietaryFilter === 'NON_VEG' ? 'Non-Vegetarian' : dietaryFilter === 'VEG' ? 'Vegetarian' : ''} items in ${categoryFilter === 'ALL' ? 'catalog' : categoryFilter}`}
                        </p>
                        <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">
                          {dietaryFilter === 'NON_VEG' && (categoryFilter === 'Desserts' || categoryFilter === 'Tea' || categoryFilter === 'Coffee')
                            ? `All ${categoryFilter} items are 100% Vegetarian.`
                            : 'Try selecting a different category or clearing your active filters.'}
                        </p>
                      </div>

                      <div className="flex items-center gap-2 mt-1">
                        {dietaryFilter !== 'ALL' && (
                          <button
                            onClick={() => setDietaryFilter('ALL')}
                            className="px-3.5 py-1.5 bg-blue-50 dark:bg-blue-950/70 border border-blue-200 dark:border-blue-800 text-blue-700 dark:text-blue-300 text-xs font-bold rounded-xl hover:bg-blue-100 dark:hover:bg-blue-900 transition-colors flex items-center gap-1.5 shadow-2xs"
                          >
                            <span>Show All {categoryFilter !== 'ALL' ? categoryFilter : 'Items'}</span>
                          </button>
                        )}
                        <button
                          onClick={() => {
                            setDietaryFilter('ALL');
                            setCategoryFilter('ALL');
                            setSearch('');
                          }}
                          className="px-3.5 py-1.5 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-semibold rounded-xl transition-colors flex items-center gap-1.5"
                        >
                          <RotateCcw className="w-3.5 h-3.5" />
                          <span>Reset All Filters ({menuItems.length} items)</span>
                        </button>
                      </div>
                    </div>
                  </td>
                </tr>
              ) : (
                filteredItems.map((item) => {
                  const qty = addedItems[item.id] || 0;
                  const isVeg = item.type === 'VEG';

                  return (
                    <tr
                      key={item.id}
                      className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40 transition-colors group"
                    >
                      {/* Name & SKU */}
                      <td className="py-3 px-3.5">
                        <div className="flex items-center gap-2">
                          <span
                            className={`w-4 h-4 rounded-xs border flex items-center justify-center shrink-0 ${
                              isVeg
                                ? 'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/60'
                                : 'border-rose-600 bg-rose-50 dark:bg-rose-950/60'
                            }`}
                            title={isVeg ? 'Vegetarian' : 'Non-Vegetarian'}
                          >
                            <span
                              className={`w-2 h-2 rounded-full ${
                                isVeg ? 'bg-emerald-600' : 'bg-rose-600'
                              }`}
                            />
                          </span>
                          <div>
                            <div className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                              <span>{item.name}</span>
                              {qty > 0 && (
                                <span className="text-[10px] font-bold px-1.5 py-0.2 rounded-full bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800">
                                  {qty} in order
                                </span>
                              )}
                            </div>
                            <div className="text-[11px] font-mono text-slate-400 dark:text-slate-500 mt-0.5">
                              {item.code}
                            </div>
                          </div>
                        </div>
                      </td>

                      {/* Category */}
                      <td className="py-3 px-3">
                        <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200/80 dark:border-slate-700">
                          {item.category}
                        </span>
                      </td>

                      {/* Outlet */}
                      <td className="py-3 px-3 text-slate-600 dark:text-slate-300 font-medium">
                        {item.outlet}
                      </td>

                      {/* Kitchen Station */}
                      <td className="py-3 px-3">
                        <span className="inline-flex items-center gap-1 font-semibold text-blue-600 dark:text-blue-400">
                          <ChefHat className="w-3.5 h-3.5" />
                          <span>{item.station}</span>
                        </span>
                      </td>

                      {/* Price & Tax */}
                      <td className="py-3 px-3">
                        <div className="flex items-baseline gap-1">
                          <span className="font-bold font-mono text-sm text-slate-900 dark:text-white">
                            ₹{item.price.toFixed(2)}
                          </span>
                          <span className="text-[10px] text-slate-400 dark:text-slate-500 font-medium">
                            (+{item.tax} GST)
                          </span>
                        </div>
                      </td>

                      {/* Actions */}
                      <td className="py-3 px-3.5 text-right">
                        <div className="inline-flex items-center gap-1.5">
                          {qty === 0 ? (
                            <button
                              onClick={() => handleAddItem(item.id)}
                              className="px-2.5 py-1 text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500 rounded-lg shadow-2xs transition-colors"
                            >
                              + ADD
                            </button>
                          ) : (
                            <div className="inline-flex items-center border border-blue-300 dark:border-blue-700 rounded-lg overflow-hidden bg-blue-50 dark:bg-blue-950/60 text-xs font-bold text-blue-700 dark:text-blue-300">
                              <button
                                onClick={() => handleRemoveItem(item.id)}
                                className="px-2 py-0.5 hover:bg-blue-100 dark:hover:bg-blue-900 transition-colors"
                              >
                                -
                              </button>
                              <span className="px-2">{qty}</span>
                              <button
                                onClick={() => handleAddItem(item.id)}
                                className="px-2 py-0.5 hover:bg-blue-100 dark:hover:bg-blue-900 transition-colors"
                              >
                                +
                              </button>
                            </div>
                          )}

                          <button
                            onClick={() => startEdit(item)}
                            className="p-1 text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 rounded-md hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                            title="Edit Item"
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                          </button>

                          <button
                            onClick={() => handleDeleteItem(item.id)}
                            className="p-1 text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 rounded-md hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                            title="Remove"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add / Edit Menu Item Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs animate-in fade-in duration-150">
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xl max-w-lg w-full overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-950/50">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-blue-100 dark:bg-blue-950 text-blue-600 dark:text-blue-400 flex items-center justify-center">
                  <UtensilsCrossed className="w-4 h-4" />
                </div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  {editingItem ? 'Edit Menu Item' : 'Add New Menu Item'}
                </h3>
              </div>
              <button
                onClick={() => setIsAddModalOpen(false)}
                className="text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveItem} className="p-6 space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Item Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Paneer Butter Masala"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Dietary Classification
                  </label>
                  <select
                    value={formData.type}
                    onChange={(e) =>
                      setFormData({ ...formData, type: e.target.value as 'VEG' | 'NON_VEG' })
                    }
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  >
                    <option value="VEG">🥦 Vegetarian (Veg)</option>
                    <option value="NON_VEG">🍗 Non-Vegetarian</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Category
                  </label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  >
                    <option value="Rice & Noodles">Rice & Noodles</option>
                    <option value="Starters">Starters</option>
                    <option value="Curries & Gravies">Curries & Gravies</option>
                    <option value="Biryanis">Biryanis</option>
                    <option value="Seafood Starters">Seafood Starters</option>
                    <option value="Desserts">🍨 Desserts</option>
                    <option value="Tea">🍵 Tea (Chai)</option>
                    <option value="Coffee">☕ Coffee</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Price (₹ INR)
                  </label>
                  <input
                    type="number"
                    required
                    min="0"
                    step="1"
                    placeholder="120"
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: Number(e.target.value) })}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    GST Tax Rate
                  </label>
                  <select
                    value={formData.tax}
                    onChange={(e) => setFormData({ ...formData, tax: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  >
                    <option value="5%">5% GST (Standard Dining)</option>
                    <option value="12%">12% GST</option>
                    <option value="18%">18% GST (Luxury Dining)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Kitchen Prep Station
                  </label>
                  <select
                    value={formData.station}
                    onChange={(e) => setFormData({ ...formData, station: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  >
                    <option value="Chinese & Wok Station">Chinese & Wok Station</option>
                    <option value="Curry & Tandoor Station">Curry & Tandoor Station</option>
                    <option value="Biryani Station">Biryani Station</option>
                    <option value="Fry & Grill Station">Fry & Grill Station</option>
                    <option value="Dessert & Pastry Station">Dessert & Pastry Station</option>
                    <option value="Beverage & Coffee Station">Beverage & Coffee Station</option>
                    <option value="Pantry">Pantry</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Outlet
                  </label>
                  <select
                    value={formData.outlet}
                    onChange={(e) => setFormData({ ...formData, outlet: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  >
                    <option value="The Spice Pavilion">The Spice Pavilion</option>
                    <option value="The Palm Court">The Palm Court</option>
                    <option value="In-Room Dining">In-Room Dining</option>
                    <option value="Lagoon Poolside Cafe">Lagoon Poolside Cafe</option>
                  </select>
                </div>
              </div>

              <div className="pt-3 flex items-center justify-end gap-2 border-t border-slate-200 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl font-semibold transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white rounded-xl font-bold shadow-md shadow-indigo-500/20 transition-all"
                >
                  {editingItem ? 'Save Changes' : 'Add to Catalog'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Generate Order & GST Tax Invoice Modal */}
      {isOrderModalOpen && (
        <GenerateOrderModal
          isOpen={isOrderModalOpen}
          onClose={() => setIsOrderModalOpen(false)}
          items={cartOrderItems}
          onConfirmOrder={handleOrderConfirmed}
          availableRooms={availableRooms}
        />
      )}
    </div>
  );
};
