import React from 'react';
import { Link } from 'react-router-dom';
import { cateringMenus } from '../data/menusData';

function DietaryMark({ isVeg }) {
  return (
    <span
      aria-hidden="true"
      className={`inline-flex items-center justify-center w-4 h-4 rounded-[3px] border-2 flex-shrink-0 ${
        isVeg ? 'border-emerald-400 bg-emerald-950/70' : 'border-rose-400 bg-rose-950/70'
      }`}
    >
      <span
        className={`w-2 h-2 rounded-full ${isVeg ? 'bg-emerald-400' : 'bg-rose-500'}`}
      />
    </span>
  );
}

/**
 * Reusable Veg / Non-Veg dietary toggle paired with the matching 3 official
 * catering menu packages from menusData.
 */
export default function CateringSelector({
  diet,
  menuId,
  onDietChange,
  onMenuChange,
  label = 'Preferred catering',
  labelClassName = 'text-xs tracking-[0.2em] uppercase text-amber-300',
  selectClassName = 'w-full px-4 py-3 rounded-xl bg-[#3D0A14] border border-[#D4AF37]/35 text-latte focus:outline-none focus:border-amber-300 focus:ring-1 focus:ring-amber-300/50 transition-colors',
}) {
  const packages = cateringMenus[diet] || cateringMenus.nonVeg;
  const selectedMenu = packages.find((m) => m.id === menuId) || packages[0];

  const handleSelectDiet = (nextDiet) => {
    if (nextDiet === diet) return;
    const nextPackages = cateringMenus[nextDiet] || [];
    onDietChange(nextDiet, nextPackages[0]?.id || '');
  };

  return (
    <fieldset className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <legend className={labelClassName}>{label}</legend>
        <Link
          to="/dining"
          className="text-[11px] text-amber-300/90 hover:text-amber-200 underline underline-offset-4 transition-colors"
        >
          View dish list →
        </Link>
      </div>

      {/* Step 1: Veg or Non-Veg dot indicator toggle */}
      <div
        role="group"
        aria-label="Dietary preference"
        className="grid grid-cols-2 gap-2.5 sm:gap-3"
      >
        {[
          { id: 'veg', title: 'Veg', subtitle: 'Pure Vegetarian (3 Menus)', isVeg: true },
          { id: 'nonVeg', title: 'Non-Veg', subtitle: 'Non-Vegetarian (3 Menus)', isVeg: false },
        ].map((opt) => {
          const active = diet === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => handleSelectDiet(opt.id)}
              aria-pressed={active}
              className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl border text-left transition-colors cursor-pointer ${
                active
                  ? opt.isVeg
                    ? 'bg-emerald-950/60 border-emerald-400/80 text-white shadow-[0_0_14px_rgba(52,211,153,0.16)]'
                    : 'bg-[#4A0E1B] border-amber-400/80 text-white shadow-[0_0_14px_rgba(212,175,55,0.16)]'
                  : 'bg-black/20 border-[#D4AF37]/25 text-mocha hover:text-latte hover:border-[#D4AF37]/60'
              }`}
            >
              <DietaryMark isVeg={opt.isVeg} />
              <span className="min-w-0">
                <span className="block font-cinzel text-xs sm:text-sm font-bold leading-tight">
                  {opt.title}
                </span>
                <span className="block text-[10px] sm:text-[11px] text-amber-100/70 truncate">
                  {opt.subtitle}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      {/* Step 2: Filtered dropdown showing only the 3 matching Veg or Non-Veg packages */}
      <div>
        <select
          aria-label="Select catering menu package"
          className={selectClassName}
          value={selectedMenu?.id || ''}
          onChange={(e) => onMenuChange(e.target.value)}
        >
          {packages.map((pkg) => (
            <option key={pkg.id} value={pkg.id} className="bg-[#28040B] text-[#FFF8E7]">
              {pkg.title} — Min {pkg.minPax} Pax
            </option>
          ))}
        </select>
        {selectedMenu && (
          <p className="mt-1.5 text-xs text-mocha flex items-center gap-2">
            <DietaryMark isVeg={diet === 'veg'} />
            <span>
              <strong className="text-latte">{selectedMenu.title}</strong> · {selectedMenu.badge} · Min {selectedMenu.minPax} guests
            </span>
          </p>
        )}
      </div>
    </fieldset>
  );
}
