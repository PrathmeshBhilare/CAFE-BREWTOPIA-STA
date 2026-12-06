import { useState } from 'react';
import {
  BookOpen,
  Coffee,
  CupSoda,
  Sandwich,
  Flame,
  Utensils,
  CakeSlice,
  Info,
  ArrowUpRight,
} from 'lucide-react';
import { MENU_CATEGORIES } from '../data/menuData';
import { CAFE_PHOTOS } from '../data/cafeData';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';

const CATEGORY_ICONS = {
  'coffee-beverages': Coffee,
  'refreshing-drinks': CupSoda,
  'burgers-sandwiches': Sandwich,
  'snacks-starters': Flame,
  'main-course': Utensils,
  desserts: CakeSlice,
};

export default function MenuSection({ onOpenFullMenu }) {
  const [activeId, setActiveId] = useState(MENU_CATEGORIES[0].id);
  const { ref, isVisible } = useRevealOnScroll();

  const activeCategory =
    MENU_CATEGORIES.find((cat) => cat.id === activeId) || MENU_CATEGORIES[0];
  const ActiveIcon = CATEGORY_ICONS[activeCategory.id] || Coffee;
  const activePhoto = CAFE_PHOTOS[activeCategory.photoKey] || CAFE_PHOTOS.interiorWide;

  return (
    <section id="menu" className="relative bg-[#F3E9DC] bg-fluted-subtle py-20 sm:py-28">
      <div
        ref={ref}
        className={`reveal-section mx-auto max-w-7xl px-5 sm:px-8 ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        {/* Header Row */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.22em] text-[#C77F70]">
              Curated Hospitality Menu
            </span>
            <h2 className="mt-3 font-['Playfair_Display'] text-3xl font-semibold leading-tight text-[#252321] sm:text-4xl lg:text-[2.85rem]">
              Something{' '}
              <span className="font-medium italic text-[#C77F70]">Delicious</span>{' '}
              Awaits.
            </h2>
            <p className="mt-3 text-base text-[#252321]/75">
              Six welcoming sections covering everything from comforting coffees and
              coolers to burgers, shareable starters, mains, and desserts.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onOpenFullMenu('all')}
            className="group inline-flex shrink-0 items-center gap-2.5 self-start rounded-full bg-[#174E4B] px-6 py-3.5 text-sm font-semibold text-[#FFFFFF] shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#103A38] lg:self-auto"
          >
            <BookOpen className="h-4 w-4 text-[#E9CCC4]" />
            Explore Full Menu
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </div>

        {/* Transparent Prototype Notice */}
        <div className="mt-7 flex items-start gap-3 rounded-2xl border border-[#C77F70]/35 bg-[#FFFFFF]/80 px-4 py-3 text-xs text-[#8A6849] sm:items-center sm:text-sm">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#C77F70] sm:mt-0" />
          <p>
            <span className="font-semibold text-[#252321]">
              Demo Menu Preview:
            </span>{' '}
            All item titles, descriptions, and prices below are clearly labelled
            placeholders ready to be replaced with CAFE BREWTOPIA STA&apos;s
            actual dishes and pricing.
          </p>
        </div>

        {/* Category Filter Navigation */}
        <div
          className="mt-8 flex gap-2.5 overflow-x-auto pb-2"
          role="tablist"
          aria-label="Menu Categories"
        >
          {MENU_CATEGORIES.map((category) => {
            const Icon = CATEGORY_ICONS[category.id] || Coffee;
            const isSelected = category.id === activeCategory.id;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveId(category.id)}
                className={`inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold transition-all duration-200 ${
                  isSelected
                    ? 'bg-[#174E4B] text-[#FFFFFF] shadow-sm'
                    : 'border border-[#8A6849]/20 bg-[#FFFFFF]/75 text-[#252321]/80 hover:border-[#C77F70] hover:bg-[#FFFFFF] hover:text-[#174E4B]'
                }`}
              >
                <Icon
                  className={`h-4 w-4 ${
                    isSelected ? 'text-[#E9CCC4]' : 'text-[#C77F70]'
                  }`}
                />
                {category.title}
              </button>
            );
          })}
        </div>

        {/* Editorial Split Menu Display */}
        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          {/* Left Category Visual Card using actual café photography */}
          <div className="lg:col-span-5">
            <div className="h-full overflow-hidden rounded-[2rem] border border-[#8A6849]/15 bg-[#FFFFFF] p-4 shadow-[0_20px_50px_-24px_rgba(37,35,33,0.22)]">
              <div className="overflow-hidden rounded-[1.5rem]">
                <img
                  src={activePhoto}
                  alt={`CAFE BREWTOPIA STA setting for ${activeCategory.title}`}
                  className="aspect-[4/3] w-full object-cover transition-transform duration-700 hover:scale-105"
                  loading="lazy"
                />
              </div>

              <div className="mt-5 px-2 pb-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#C77F70]/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#AE6859]">
                    <ActiveIcon className="h-3.5 w-3.5" />
                    Category Preview
                  </span>
                  <span className="text-xs font-medium text-[#8A6849]">
                    {activeCategory.items.length} Demo Slots
                  </span>
                </div>

                <h3 className="mt-3 font-['Playfair_Display'] text-2xl font-semibold text-[#252321]">
                  {activeCategory.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#8A6849]">
                  {activeCategory.subtitle}
                </p>

                <div className="mt-5 rounded-xl border border-dashed border-[#8A6849]/30 bg-[#FAF5EE] px-3.5 py-2.5 text-xs text-[#8A6849]">
                  {activeCategory.editorialNote}
                </div>
              </div>
            </div>
          </div>

          {/* Right Demo Menu Board */}
          <div className="lg:col-span-7">
            <div className="h-full rounded-[2rem] border border-[#8A6849]/15 bg-[#FFFFFF] p-6 shadow-[0_20px_50px_-24px_rgba(37,35,33,0.18)] sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#8A6849]/15 pb-4">
                <div>
                  <h4 className="font-['Playfair_Display'] text-xl font-semibold text-[#174E4B]">
                    {activeCategory.title}
                  </h4>
                  <p className="text-xs text-[#8A6849]">
                    Structured menu template · Easy to update in{' '}
                    <code className="rounded bg-[#F3E9DC] px-1.5 py-0.5 text-[11px] text-[#252321]">
                      menuData.js
                    </code>
                  </p>
                </div>
                <span className="rounded-full bg-[#F3E9DC] px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#8A6849]">
                  Demo Items
                </span>
              </div>

              <ul className="divide-y divide-[#8A6849]/12">
                {activeCategory.items.map((item) => (
                  <li
                    key={item.id}
                    className="group py-5 transition-colors first:pt-5 last:pb-2"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h5 className="font-['Playfair_Display'] text-lg font-semibold text-[#252321] transition-colors group-hover:text-[#174E4B]">
                            {item.name}
                          </h5>
                          <span className="rounded-full border border-[#C77F70]/35 bg-[#C77F70]/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#AE6859]">
                            {item.tag}
                          </span>
                        </div>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#8A6849]">
                          {item.description}
                        </p>
                      </div>
                      <span className="shrink-0 rounded-full bg-[#FAF5EE] px-3.5 py-1.5 text-sm font-semibold text-[#174E4B] ring-1 ring-[#8A6849]/15">
                        {item.price}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#8A6849]/15 pt-5">
                <p className="text-xs text-[#8A6849]">
                  Want to preview all 6 categories together?
                </p>
                <button
                  type="button"
                  onClick={() => onOpenFullMenu('all')}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#174E4B] transition-colors hover:text-[#C77F70]"
                >
                  Open Complete 6-Category Menu
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
