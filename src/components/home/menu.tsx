import { Leaf } from 'lucide-react'
import { useRef, useState } from 'react'
import { Ornament } from '@/components/ornament'
import { Pending } from '@/components/pending'
import { Section } from '@/components/section'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { DRINK_BLOCKS, drinks } from '@/content/drinks'
import { ALLERGENS, CATEGORIES, menu, type Allergen, type Category, type Dish } from '@/content/menu'
import { texts as t } from '@/content/texts'
import { euros } from '@/lib/format'

const FRAME = 'rounded-lg border-2 border-gold/70 bg-card px-3 py-5 shadow-sm md:px-8 md:py-8'

/* Número provisional por alérgeno; los iconos irán cuando haya alérgenos por plato. */
function AllergenMark({ allergen }: { allergen: Allergen }) {
  const label = t.menu.allergens[allergen]
  return (
    <span role="img" aria-label={label} title={label} className="inline-flex size-6 shrink-0 items-center justify-center rounded-full border border-gold text-xs text-gold-ink">
      {ALLERGENS.indexOf(allergen) + 1}
    </span>
  )
}

/** Una categoría como en la carta impresa: nombre y una columna de precio por tamaño. */
function PriceTable({ category }: { category: Category }) {
  const { sizes, dishes } = menu[category]
  return (
    <table className="w-full table-fixed border-collapse text-sm md:text-base">
      <thead>
        <tr className="border-b-2 border-gold/60">
          <th scope="col" className="pb-2 text-left text-base font-bold tracking-wide text-primary uppercase md:text-lg">
            {t.menu.categories[category]}
          </th>
          {sizes.map((size) => (
            <th key={size} scope="col" className="w-[3.7rem] pb-2 text-right align-bottom font-bold italic md:w-24">
              <span className={sizes.length > 1 ? '' : 'sr-only'}>{t.menu.sizes[size]}</span>
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {dishes.map((dish: Dish) => (
          <tr key={dish.id} className="border-b border-dotted border-gold/60 last:border-0">
            <th scope="row" className="py-3 pr-1 text-left font-medium">
              {dish.name}
              {dish.vegetarian && <Leaf className="ml-1 inline size-4 text-gold-ink" role="img" aria-label={t.menu.vegetarian} />}
              {dish.description && <span className="block text-xs text-muted-foreground italic md:text-sm">{dish.description}</span>}
              {dish.allergens && (
                <span className="mt-1 flex flex-wrap gap-1">
                  {dish.allergens.length ? dish.allergens.map((a) => <AllergenMark key={a} allergen={a} />) : <span className="text-xs">{t.menu.noAllergens}</span>}
                </span>
              )}
            </th>
            {sizes.map((size) => (
              <td key={size} className="py-3 text-right align-top whitespace-nowrap tabular-nums">
                {dish.prices[size] !== undefined && euros(dish.prices[size]).replace(/\s/g, '')}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  )
}

function Food() {
  const [category, setCategory] = useState<string>(CATEGORIES[0])
  const tabs = useRef<HTMLDivElement>(null)
  // La leyenda de alérgenos aparece sola cuando algún plato los tenga en menu.ts
  const hasAllergens = CATEGORIES.some((c) => menu[c].dishes.some((d: Dish) => d.allergens !== null))

  function change(next: string) {
    setCategory(next)
    // Si se cambia desde abajo, volver al principio de la categoría
    if (tabs.current && tabs.current.getBoundingClientRect().top < 0) tabs.current.scrollIntoView()
  }

  return (
    <>
      <Tabs ref={tabs} value={category} onValueChange={change} className="lg:!block lg:columns-2 lg:gap-6">
        <TabsList className="sticky top-0 z-30 -mx-4 mb-2 !flex !h-auto !w-auto !justify-start gap-2 overflow-x-auto rounded-none bg-background/95 px-4 py-3 backdrop-blur [scrollbar-width:none] md:!justify-center lg:!hidden">
          {CATEGORIES.map((c) => (
            <TabsTrigger key={c} value={c} className="h-11 flex-none rounded-full border border-gold/60 px-5 text-xs font-bold tracking-wider uppercase data-[state=active]:!border-primary data-[state=active]:!bg-primary data-[state=active]:!text-primary-foreground">
              {t.menu.categories[c]}
            </TabsTrigger>
          ))}
        </TabsList>
        {/* forceMount: toda la carta está en la página para los buscadores */}
        {CATEGORIES.map((c) => (
          <TabsContent key={c} value={c} forceMount className={`${FRAME} data-[state=inactive]:hidden lg:mb-6 lg:break-inside-avoid lg:data-[state=inactive]:block`}>
            <PriceTable category={c} />
          </TabsContent>
        ))}
      </Tabs>

      {hasAllergens ? (
        <div className="mt-12 text-center">
          <h3 className="text-xl font-bold text-primary uppercase">{t.menu.allergensTitle}</h3>
          <p className="mb-5 text-xs tracking-widest text-gold-ink uppercase">{t.menu.regulation}</p>
          <ul className="grid grid-cols-2 gap-3 text-left text-sm sm:grid-cols-4 md:grid-cols-7">
            {ALLERGENS.map((a) => (
              <li key={a} className="flex items-center gap-2"><AllergenMark allergen={a} />{t.menu.allergens[a]}</li>
            ))}
          </ul>
          <p className="mx-auto mt-6 max-w-2xl text-sm text-muted-foreground">{t.menu.allergensNotice}</p>
        </div>
      ) : (
        <p className="mt-6 text-center text-sm text-muted-foreground italic">{t.menu.askAllergies}</p>
      )}
    </>
  )
}

function Drinks() {
  const list = drinks
  if (!list) return null
  return (
    <div className={`${FRAME} grid gap-8 md:grid-cols-2`}>
      {DRINK_BLOCKS.map((block) => (
        <section key={block}>
          <h3 className="mb-2 border-b-2 border-gold/60 pb-2 font-bold tracking-wide text-primary uppercase">{t.menu.drinkBlocks[block]}</h3>
          <ul>
            {list[block].map((drink) => (
              <li key={drink.id} className="flex justify-between gap-4 border-b border-dotted border-gold/60 py-2">
                <span>{drink.name}</span>
                <span className="whitespace-nowrap">{drink.price === null ? <Pending>precio</Pending> : euros(drink.price)}</span>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}

export function Menu() {
  const [view, setView] = useState<'food' | 'drinks'>('food')
  return (
    <Section id="menu" title={t.menu.title}>
      <div className="mx-auto max-w-3xl lg:max-w-none">
        {drinks !== false && (
          <div className="mb-4 flex justify-center gap-3">
            {(['food', 'drinks'] as const).map((key) => (
              <Button key={key} size="lg" variant={view === key ? 'default' : 'outline'} className="px-10" aria-pressed={view === key} onClick={() => setView(key)}>
                {t.menu[key]}
              </Button>
            ))}
          </div>
        )}
        {view === 'food' ? <Food /> : <Drinks />}
        <Ornament className="mt-10" />
      </div>
    </Section>
  )
}
