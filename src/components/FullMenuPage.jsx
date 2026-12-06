import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  CakeSlice,
  Coffee,
  CupSoda,
  Flame,
  Info,
  MapPin,
  Phone,
  Sandwich,
  Utensils,
} from 'lucide-react';
import { MENU_CATEGORIES } from '../data/menuData';
import { BUSINESS_INFO, CAFE_PHOTOS } from '../data/cafeData';

const CATEGORY_ICONS = {
  'coffee-beverages': Coffee,
  'refreshing-drinks': CupSoda,
  'burgers-sandwiches': Sandwich,
  'snacks-starters': Flame,
  'main-course': Utensils,
  desserts: CakeSlice,
};

export default function FullMenuPage({ initialCategoryId = 'all', onBackHome, onNavigateSection }) {
  const [selectedCategory, setSelectedCategory] = useState(initialCategoryId || 'all');

  useEffect(() => {
    setSelectedCategory(initialCategoryId || 'all');
  }, [initialCategoryId]);

  const isSingleCategory = selectedCategory !== 'all';
  const activeCategoryObj = isSingleCategory
    ? MENU_CATEGORIES.find((cat) => cat.id === selectedCategory)
    : null;

  return (
    <div className="min-h-screen bg-[#F3E9DC] bg-fluted-subtle pt-24 pb-20 sm:pt-28">
      {/* Editorial Menu Header Banner */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8">
        <button
          type="button"
          onClick={onBackHome}
          className="group inline-flex items-center gap-2 rounded-full border border-[#8A6849]/25 bg-[#FFFFFF]/85 px-4 py-2 text-xs font-semibold text-[#252321] transition-all hover:border-[#174E4B] hover:bg-[#174E4B] hover:text-[#FFFFFF]"
        >
          <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" />
          Back to Café Overview
        </button>

        <div className="mt-6 grid items-center gap-8 rounded-[2.25rem] border border-[#8A6849]/15 bg-[#174E4B] p-7 text-[#F3E9DC] shadow-[0_24px_55px_-22px_rgba(23,78,75,0.45)] sm:p-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#E9CCC4]/30 bg-[#103A38] px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#E9CCC4]">
              {BUSINESS_INFO.name} · Complete Menu
            </span>
            <h1 className="mt-4 font-['Playfair_Display'] text-3xl font-semibold leading-tight text-[#FFFFFF] sm:text-5xl">
              Crafted for{' '}
              <span className="font-medium italic text-[#E9CCC4]">
                Every Craving.
              </span>
            </h1>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#F3E9DC]/82 sm:text-base">
              Browse all six menu sections—from warm espresso pours and chilled
              refreshers to stacked burgers, shareable starters, hearty mains,
              and sweet finishes.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex items-center gap-2 rounded-full bg-[#C77F70] px-5 py-2.5 text-xs font-semibold text-[#FFFFFF] transition-colors hover:bg-[#AE6859]"
              >
                <Phone className="h-3.5 w-3.5" />
                Call {BUSINESS_INFO.phoneDisplay}
              </a>
              <button
                type="button"
                onClick={() => onNavigateSection('#contact')}
                className="inline-flex items-center gap-2 rounded-full border border-[#F3E9DC]/25 bg-[#103A38] px-5 py-2.5 text-xs font-semibold text-[#F3E9DC] transition-colors hover:border-[#E9CCC4] hover:text-[#FFFFFF]"
              >
                <MapPin className="h-3.5 w-3.5 text-[#E9CCC4]" />
                Visit Us in Satara
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-[1.5rem] border-2 border-[#E9CCC4]/25 bg-[#103A38]">
              <img
                src={CAFE_PHOTOS.interiorWide}
                alt="Main dining room at CAFE BREWTOPIA STA in Satara"
                className="aspect-[16/10] w-full object-cover object-left"
              />
            </div>
          </div>
        </div>

        {/* Transparent Prototype Notice */}
        <div className="mt-7 flex items-start gap-3 rounded-2xl border border-[#C77F70]/35 bg-[#FFFFFF]/85 px-5 py-3.5 text-xs text-[#8A6849] sm:items-center sm:text-sm">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#C77F70] sm:mt-0" />
          <p>
            <strong className="text-[#252321]">Demo Menu Blueprint:</strong>{' '}
            Item names, descriptions, and prices below are clearly labelled
            placeholders prepared for the owner presentation. Real recipes and
            prices can be updated directly in{' '}
            <code className="rounded bg-[#F3E9DC] px-1.5 py-0.5 text-xs text-[#252321]">
              src/data/menuData.js
            </code>
            .
          </p>
        </div>

        {/* Category Filter Bar */}
        <div
          className="mt-7 flex flex-wrap items-center gap-2.5"
          role="tablist"
          aria-label="Full Menu Category Filters"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === 'all'}
            onClick={() => setSelectedCategory('all')}
            className={`rounded-full px-4 py-2.5 text-sm font-semibold transition-all ${
              selectedCategory === 'all'
                ? 'bg-[#174E4B] text-[#FFFFFF] shadow-sm'
                : 'border border-[#8A6849]/20 bg-[#FFFFFF]/85 text-[#252321]/80 hover:border-[#C77F70] hover:text-[#174E4B]'
            }`}
          >
            All Categories ({MENU_CATEGORIES.length})
          </button>

          {MENU_CATEGORIES.map((category) => {
            const Icon = CATEGORY_ICONS[category.id] || Coffee;
            const isSelected = selectedCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedCategory(category.id)}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold transition-all ${
                  isSelected
                    ? 'bg-[#174E4B] text-[#FFFFFF] shadow-sm'
                    : 'border border-[#8A6849]/20 bg-[#FFFFFF]/85 text-[#252321]/80 hover:border-[#C77F70] hover:text-[#174E4B]'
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
      </section>

      {/* Menu Content */}
      <section className="mx-auto mt-10 max-w-7xl px-5 sm:px-8">
        {isSingleCategory && activeCategoryObj ? (
          /* Single Category Focused Layout (Balanced 2-column showcase, zero empty half) */
          <SingleCategoryView category={activeCategoryObj} onShowAll={() => setSelectedCategory('all')} />
        ) : (
          /* Complete 6-Category Editorial Grid */
          <div className="grid gap-7 md:grid-cols-2">
            {MENU_CATEGORIES.map((category, idx) => {
              const Icon = CATEGORY_ICONS[category.id] || Coffee;
              return (
                <article
                  key={category.id}
                  className="flex flex-col justify-between rounded-[2rem] border border-[#8A6849]/15 bg-[#FFFFFF] p-6 shadow-[0_18px_45px_-24px_rgba(37,35,33,0.18)] sm:p-8"
                >
                  <div>
                    <div className="flex items-start justify-between gap-4 border-b border-[#8A6849]/15 pb-4">
                      <div className="flex items-start gap-3.5">
                        <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#F3E9DC] text-[#174E4B]">
                          <Icon className="h-5 w-5 text-[#C77F70]" />
                        </span>
                        <div>
                          <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C77F70]">
                            Section 0{idx + 1}
                          </span>
                          <h2 className="font-['Playfair_Display'] text-2xl font-semibold text-[#174E4B]">
                            {category.title}
                          </h2>
                          <p className="mt-0.5 text-xs text-[#8A6849]">
                            {category.subtitle}
                          </p>
                        </div>
                      </div>
                      <span className="shrink-0 rounded-full bg-[#FAF5EE] px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#8A6849]">
                        Demo
                      </span>
                    </div>

                    <ul className="mt-2 divide-y divide-[#8A6849]/12">
                      {category.items.map((item) => (
                        <li key={item.id} className="py-4 last:pb-1">
                          <div className="flex items-start justify-between gap-4">
                            <div>
                              <h3 className="font-['Playfair_Display'] text-base font-semibold text-[#252321] sm:text-lg">
                                {item.name}
                              </h3>
                              <p className="mt-1 text-xs leading-relaxed text-[#8A6849] sm:text-sm">
                                {item.description}
                              </p>
                            </div>
                            <span className="shrink-0 rounded-full bg-[#FAF5EE] px-3 py-1 text-xs font-semibold text-[#174E4B] ring-1 ring-[#8A6849]/15 sm:text-sm">
                              {item.price}
                            </span>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-5 rounded-xl border border-dashed border-[#8A6849]/25 bg-[#FAF5EE] px-4 py-2.5 text-xs text-[#8A6849]">
                    {category.editorialNote}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}

function SingleCategoryView({ category, onShowAll }) {
  const Icon = CATEGORY_ICONS[category.id] || Coffee;
  const photo = CAFE_PHOTOS[category.photoKey] || CAFE_PHOTOS.interiorWide;

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      <div className="lg:col-span-5">
        <div className="overflow-hidden rounded-[2rem] border border-[#8A6849]/15 bg-[#FFFFFF] p-4 shadow-[0_20px_50px_-24px_rgba(37,35,33,0.2)]">
          <div className="overflow-hidden rounded-[1.5rem]">
            <img
              src={photo}
              alt={`CAFE BREWTOPIA STA ambience for ${category.title}`}
              className="aspect-[4/3] w-full object-cover"
            />
          </div>
          <div className="mt-5 px-2 pb-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#C77F70]/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#AE6859]">
              <Icon className="h-3.5 w-3.5" />
              Focused Section
            </span>
            <h2 className="mt-3 font-['Playfair_Display'] text-2xl font-semibold text-[#252321]">
              {category.title}
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-[#8A6849]">
              {category.subtitle}
            </p>
            <button
              type="button"
              onClick={onShowAll}
              className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#174E4B] transition-colors hover:text-[#C77F70]"
            >
              ← View All 6 Menu Categories
            </button>
          </div>
        </div>
      </div>

      <div className="lg:col-span-7">
        <div className="h-full rounded-[2rem] border border-[#8A6849]/15 bg-[#FFFFFF] p-6 shadow-[0_20px_50px_-24px_rgba(37,35,33,0.18)] sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#8A6849]/15 pb-4">
            <h3 className="font-['Playfair_Display'] text-2xl font-semibold text-[#174E4B]">
              {category.title}
            </h3>
            <span className="rounded-full bg-[#F3E9DC] px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#8A6849]">
              {category.items.length} Demo Slots
            </span>
          </div>

          <ul className="divide-y divide-[#8A6849]/12">
            {category.items.map((item) => (
              <li key={item.id} className="py-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h4 className="font-['Playfair_Display'] text-lg font-semibold text-[#252321]">
                        {item.name}
                      </h4>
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
        </div>
      </div>
    </div>
  );
}
