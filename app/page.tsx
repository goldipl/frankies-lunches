import Image from "next/image";
import {
  ArrowRight,
  BadgeCheck,
  Bike,
  Car,
  ChefHat,
  Hamburger,
  House,
  Leaf,
  ShoppingBag,
  Timer,
  Users,
  Zap,
} from "lucide-react";
import burgerPhoto from "@/assets/images/burger.jpg";
import restaurantPhoto from "@/assets/images/restaurant.jpg";
import tablePhoto from "@/assets/images/table.jpg";
import { AddToBag } from "@/components/AddToBag";
import { Hero } from "@/components/Hero";
import { Logo } from "@/components/Logo";
import { dishes, formatPrice, locations } from "@/lib/data";

const features = [
  { icon: Hamburger, title: "Fresh, never frozen", text: "Bread and produce arrive before seven." },
  { icon: Zap, title: "Ready in ten", text: "Order from your desk, collect it hot." },
  { icon: Users, title: "Feeds the whole team", text: "Boxes for one, or for a room of forty." },
];

const partners = [
  { icon: Car, name: "Uber Eats" },
  { icon: ShoppingBag, name: "DoorDash" },
  { icon: House, name: "Grubhub" },
  { icon: Bike, name: "Postmates" },
];

const promises = [
  { icon: Leaf, text: ["Fresh", "ingredients"] },
  { icon: Timer, text: ["Quick", "service"] },
  { icon: ChefHat, text: ["Cooked by", "real chefs"] },
  { icon: BadgeCheck, text: ["Tasted", "every day"] },
];

const wrap = "mx-auto max-w-[1400px] px-5 sm:px-10";

export default function Home() {
  return (
    <>
      <main>
        <Hero />

        <section id="about" className={`${wrap} pt-16 pb-12 lg:pt-20`}>
          <div className="flex flex-wrap items-center justify-between gap-8">
            <div className="max-w-xl">
              <h2 className="text-4xl leading-[1.08] font-extrabold tracking-tight sm:text-5xl">
                Made this morning.{" "}
                <span className="block font-display font-normal tracking-normal text-tomato">
                  Gone by two.
                </span>
              </h2>
              <p className="mt-5 max-w-md text-lg leading-snug text-ink/80">
                Frankie&rsquo;s keeps the menu short and cooks it daily, for people with forty
                minutes and a proper appetite.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href="#menu"
                className="group inline-flex items-center gap-4 rounded-full bg-tomato px-8 py-4 font-bold text-white transition-colors hover:bg-tomato-deep"
              >
                See the menu
                <ArrowRight className="size-5 transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href="#locations"
                className="rounded-full border-2 border-tomato px-8 py-3.5 font-bold text-tomato transition-colors hover:bg-tomato hover:text-white"
              >
                Our kitchens
              </a>
            </div>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-[1fr_1.05fr_1.05fr]">
            <ul className="divide-y divide-ink/20 md:col-span-2 lg:col-span-1 lg:self-center lg:pr-6">
              {features.map(({ icon: Icon, title, text }) => (
                <li key={title} className="flex items-center gap-6 py-6">
                  <Icon className="size-11 shrink-0 text-tomato" strokeWidth={1.5} aria-hidden />
                  <div>
                    <h3 className="text-lg font-extrabold">{title}</h3>
                    <p className="text-ink/80">{text}</p>
                  </div>
                </li>
              ))}
            </ul>
            <div className="relative aspect-[5/4] overflow-hidden rounded-3xl lg:aspect-auto lg:min-h-96">
              <Image
                src={restaurantPhoto}
                alt="Dining room with red leather chairs and an open kitchen"
                fill
                sizes="(min-width: 1024px) 34vw, (min-width: 768px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="relative aspect-[5/4] overflow-hidden rounded-3xl lg:aspect-auto lg:min-h-96">
              <Image
                src={burgerPhoto}
                alt="Cheeseburger with pickles, tomato and lettuce"
                fill
                sizes="(min-width: 1024px) 34vw, (min-width: 768px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>

          <div className="mt-14 border-t border-ink/25 pt-8">
            <h2 className="text-center font-bold">Prefer delivery? Find us on</h2>
            <ul className="mt-6 grid grid-cols-2 gap-y-6 md:grid-cols-4 md:divide-x md:divide-ink/20">
              {partners.map(({ icon: Icon, name }) => (
                <li key={name} className="flex items-center justify-center gap-3 text-xl font-bold">
                  <Icon className="size-6" strokeWidth={1.75} aria-hidden />
                  {name}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section aria-label="What to expect" className="bg-tomato text-white">
          <ul
            className={`${wrap} grid grid-cols-2 gap-y-8 py-12 lg:grid-cols-4 lg:divide-x lg:divide-white/40`}
          >
            {promises.map(({ icon: Icon, text }) => (
              <li key={text[0]} className="flex items-center gap-4 sm:justify-center">
                <Icon className="size-10 shrink-0" strokeWidth={1.5} aria-hidden />
                <span className="leading-tight font-bold sm:text-lg">
                  {text[0]}
                  <br />
                  {text[1]}
                </span>
              </li>
            ))}
          </ul>
        </section>

        <section id="menu" className={`${wrap} py-20`}>
          <h2 className="font-display text-5xl text-tomato sm:text-6xl">On today</h2>
          <p className="mt-4 max-w-md text-lg text-ink/80">
            Six dishes, served from late morning until they run out.
          </p>
          <ul className="mt-10 grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {dishes.map((dish) => (
              <li key={dish.id} className="group">
                <div className="relative aspect-[4/3] overflow-hidden rounded-3xl">
                  <Image
                    src={dish.image}
                    alt={dish.alt}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="mt-4 flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-xl font-extrabold">
                      {dish.name}{" "}
                      <span className="ml-2 text-tomato tabular-nums">
                        {formatPrice(dish.price)}
                      </span>
                    </h3>
                    <p className="mt-1 text-ink/80">{dish.description}</p>
                  </div>
                  <AddToBag id={dish.id} name={dish.name} />
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section id="locations" className={`${wrap} pb-20`}>
          <div className="grid overflow-hidden rounded-3xl bg-mustard lg:grid-cols-2">
            <div className="p-7 sm:p-12">
              <h2 className="text-4xl font-extrabold tracking-tight text-balance sm:text-5xl">
                Three kitchens, one short walk
              </h2>
              <ul className="mt-8 divide-y divide-ink/25">
                {locations.map((l) => (
                  <li key={l.name} className="flex flex-wrap justify-between gap-x-6 gap-y-1 py-5">
                    <div>
                      <h3 className="text-lg font-extrabold">{l.name}</h3>
                      <p>{l.address}</p>
                    </div>
                    <p className="tabular-nums sm:self-end">{l.hours}</p>
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative min-h-80">
              <Image
                src={tablePhoto}
                alt="Friends sharing burgers and fries around a table, seen from above"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </section>
      </main>

      <footer id="contact" className="bg-tomato-deep text-white">
        <div className={`${wrap} flex flex-wrap items-end justify-between gap-10 py-14`}>
          <div>
            <Logo />
            <p className="mt-6 max-w-xs">Ordering for the office? Tell us how many by nine.</p>
          </div>
          <address className="flex flex-col gap-2 text-xl font-bold not-italic sm:text-right">
            <a className="underline-offset-4 hover:underline" href="tel:+15550100142">
              +1 (555) 010-0142
            </a>
            <a
              className="underline-offset-4 hover:underline"
              href="mailto:hello@frankies.example"
            >
              hello@frankies.example
            </a>
          </address>
        </div>
      </footer>
    </>
  );
}
