import Image from "next/image";
import restaurantPhoto from "@/assets/images/restaurant.jpg";
import tablePhoto from "@/assets/images/table.jpg";
import { Hero } from "@/components/Hero";
import { Logo } from "@/components/Logo";
import { MenuPicker } from "@/components/MenuPicker";
import { TeamOrder } from "@/components/TeamOrder";
import { locations } from "@/lib/data";

const day = [
  { time: "6:40", title: "Bread lands", text: "Still warm, from the bakery two streets over." },
  { time: "8:00", title: "Pans on", text: "Everything is cooked here, and only for today." },
  { time: "10:00", title: "Doors open", text: "Order from your desk and collect in ten minutes." },
  { time: "14:00", title: "Usually gone", text: "We cook one batch. When it’s out, it’s out." },
];

const wrap = "mx-auto max-w-[1400px] px-5 sm:px-10";
const heading = "font-display text-5xl leading-[1.02] text-balance sm:text-7xl";

export default function Home() {
  return (
    <>
      <main>
        <Hero />

        <section id="menu" className={`${wrap} py-20 lg:py-28`}>
          <h2 className={`${heading} mb-10 text-tomato lg:mb-14`}>Pick one. Or two.</h2>
          <MenuPicker />
        </section>

        <section id="day" className="bg-tomato text-white">
          <div className={`${wrap} py-20 lg:py-28`}>
            <h2 className={`${heading} max-w-3xl text-cream`}>Four times worth knowing</h2>
            <ol className="mt-12 grid gap-10 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4 lg:gap-6">
              {day.map(({ time, title, text }, i) => (
                <li
                  key={time}
                  className="border-t-4 border-mustard pt-5 lg:mt-(--drop)"
                  style={{ "--drop": `${i * 3.5}rem` } as React.CSSProperties}
                >
                  <p className="font-display text-6xl text-cream tabular-nums">{time}</p>
                  <h3 className="mt-4 text-xl font-extrabold">{title}</h3>
                  <p className="mt-1 max-w-64 text-lg leading-snug text-white">{text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="teams" className="grid bg-mustard lg:grid-cols-2">
          <div className="relative min-h-80 lg:min-h-full">
            <Image
              src={tablePhoto}
              alt="Friends sharing burgers and fries around a table, seen from above"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="px-5 py-16 sm:px-10 lg:max-w-[700px] lg:px-16 lg:py-24">
            <h2 className={`${heading} mb-10 lg:text-6xl`}>Feeding the office?</h2>
            <TeamOrder />
          </div>
        </section>

        <section id="kitchens" className={`${wrap} py-20 lg:py-28`}>
          <h2 className={`${heading} text-tomato`}>Come and get it</h2>
          <div className="relative mt-10 aspect-[4/3] overflow-hidden rounded-4xl sm:aspect-[21/9] lg:rounded-[5rem]">
            <Image
              src={restaurantPhoto}
              alt="Dining room with leather chairs and an open kitchen"
              fill
              sizes="(min-width: 1400px) 1320px, 100vw"
              className="object-cover"
            />
          </div>
          <ul className="mt-10 grid gap-8 sm:grid-cols-3">
            {locations.map((l) => (
              <li key={l.name}>
                <h3 className="text-2xl font-extrabold">{l.name}</h3>
                <p className="mt-2 text-lg">{l.address}</p>
                <p className="text-lg tabular-nums">{l.hours}</p>
              </li>
            ))}
          </ul>
          <p className="mt-12 text-lg">
            Can&rsquo;t leave your desk? We&rsquo;re also on <strong>Uber Eats</strong>,{" "}
            <strong>DoorDash</strong>, <strong>Grubhub</strong> and <strong>Postmates</strong>.
          </p>
        </section>
      </main>

      <footer id="contact" className="overflow-hidden bg-tomato-deep text-white">
        <div className={`${wrap} flex flex-wrap items-center justify-between gap-10 pt-14`}>
          <Logo />
          <address className="flex flex-col gap-2 text-xl font-bold not-italic sm:text-right">
            <a className="underline-offset-4 hover:underline" href="tel:+15550100142">
              +1 (555) 010-0142
            </a>
            <a className="underline-offset-4 hover:underline" href="mailto:hello@frankies.example">
              hello@frankies.example
            </a>
          </address>
        </div>
        <p
          aria-hidden
          className="mt-10 -mb-[0.1em] text-center font-display text-[14vw] text-cream leading-none whitespace-nowrap select-none"
        >
          Gone by two.
        </p>
      </footer>
    </>
  );
}
