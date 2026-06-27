const facebookUrl = "https://www.facebook.com/profile.php?id=100028295660625";
const phoneNumber = "668 384 139";
const phoneHref = "tel:+48668384139";
const streetAddress = "SmogorzĂłw 63, 28-130 Stopnica";
const googleMapsUrl =
  "https://www.google.com/maps/search/?api=1&query=Smogorz%C3%B3w%2063%2C%2028-130%20Stopnica";
const googleMapsEmbedUrl =
  "https://www.google.com/maps?q=Smogorz%C3%B3w%2063%2C%2028-130%20Stopnica&output=embed";

const products = [
  {
    name: "Boxy dachowe",
    price: "od 40 zĹ‚ / doba",
    description: "WiÄ™cej miejsca na bagaĹĽe, torby, wĂłzek i sprzÄ™t na rodzinny wyjazd.",
    image: "/gallery/box-dachowy-auto.jpg",
    badge: "na urlop",
  },
  {
    name: "BagaĹĽniki rowerowe na hak",
    price: "zapytaj o termin",
    description: "Wygodny przewĂłz rowerĂłw na weekend, urlop albo rodzinny wypad.",
    image: "/gallery/bagaznik-rowerowy.jpg",
    badge: "na rowery",
  },
  {
    name: "Przyczepki",
    price: "zapytaj o termin",
    description: "Do wiÄ™kszego transportu, ogrodu, przeprowadzki albo przewiezienia sprzÄ™tu.",
    image: "/gallery/przyczepki.jpg",
    badge: "do transportu",
  },
  {
    name: "Belki dachowe",
    price: "zapytaj o termin",
    description: "Podstawa pod box dachowy i inne akcesoria montowane na dachu auta.",
    image: "/gallery/box-dachowy-tyl.jpg",
    badge: "do montaĹĽu",
  },
];

const gallery = [
  { src: "/gallery/box-dachowy-auto.jpg", title: "Box dachowy na aucie" },
  { src: "/gallery/przyczepki.jpg", title: "Przyczepki z plandekÄ…" },
  { src: "/gallery/bagaznik-rowerowy.jpg", title: "BagaĹĽnik rowerowy na hak" },
  { src: "/gallery/box-dachowy-tyl.jpg", title: "Box dachowy Thule" },
 { src: "/gallery/box-rower-dach-1.jpg", title: "Box i rower na dachu" }, { src: "/gallery/box-rowery-auto-2.jpg", title: "Box dachowy i rowery na aucie" }, { src: "/gallery/rowery-przyczepka-3.jpg", title: "Rowery i hol rowerowy" },];

const benefits = [
  "MontaĹĽ gratis",
  "Od 40 zĹ‚ / doba",
  "Kaucja zwrotna",
  "Rabaty przy dĹ‚uĹĽszym wynajmie",
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#07140f] text-white">
      <div className="bg-lime-400 px-6 py-3 text-slate-950">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 text-center sm:flex-row">
          <p className="text-sm font-black uppercase tracking-[0.2em]">
            Rezerwacje i szybki kontakt
          </p>
          <div className="text-center sm:text-right">
            <a href={phoneHref} className="block text-3xl font-black tracking-tight md:text-4xl">
              {phoneNumber}
            </a>
            <a
              href={googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 block text-sm font-bold underline underline-offset-4"
            >
              {streetAddress}
            </a>
          </div>
        </div>
      </div>

      <section className="relative overflow-hidden">
        <div className="absolute left-1/2 top-0 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-lime-400/20 blur-3xl"></div>
        <div className="absolute right-0 top-24 h-[300px] w-[300px] rounded-full bg-emerald-500/20 blur-3xl"></div>

        <div className="relative mx-auto grid max-w-6xl gap-10 px-6 py-12 md:grid-cols-[1fr_0.9fr] md:items-center md:py-20">
          <div>
            <p className="mb-5 inline-flex rounded-full border border-lime-300/40 bg-white/10 px-4 py-2 text-sm font-bold text-lime-200 backdrop-blur">
              SmogorzĂłw 63 â€˘ 28-130 Stopnica
            </p>

            <h1 className="text-5xl font-black leading-tight tracking-tight md:text-7xl">
              WiÄ™cej miejsca <br />
              <span className="text-lime-400">na kaĹĽdy wyjazd.</span>
            </h1>

            <p className="mt-6 max-w-2xl text-xl leading-relaxed text-slate-200">
              WypoĹĽycz box dachowy, bagaĹĽnik rowerowy na hak, belki albo przyczepkÄ™.
              Bez kupowania sprzÄ™tu na jeden urlop. MontaĹĽ masz gratis.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <a
                href={phoneHref}
                className="rounded-2xl bg-lime-400 px-7 py-5 text-center text-lg font-black text-slate-950 shadow-xl shadow-lime-400/20 transition hover:-translate-y-0.5 hover:bg-lime-300"
              >
                ZadzwoĹ„: {phoneNumber}
              </a>
              <a
                href={facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-2xl border border-white/20 bg-white/10 px-7 py-5 text-center text-lg font-black backdrop-blur transition hover:-translate-y-0.5 hover:bg-white/20"
              >
                Napisz na Facebooku
              </a>
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {benefits.map((benefit) => (
                <div key={benefit} className="rounded-2xl border border-white/10 bg-white/10 p-4 font-bold text-slate-100 backdrop-blur">
                  âś… {benefit}
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-white/10 p-3 shadow-2xl backdrop-blur">
            <div className="overflow-hidden rounded-[1.5rem] bg-slate-950">
              <img
                src="/gallery/box-dachowy-tyl.jpg"
                alt="SamochĂłd z boxem dachowym"
                className="h-[460px] w-full object-cover"
              />
              <div className="p-6">
                <div className="flex flex-wrap gap-2">
                  <span className="rounded-full bg-lime-400 px-3 py-1 text-xs font-black uppercase tracking-wide text-slate-950">
                    MontaĹĽ gratis
                  </span>
                  <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-black uppercase tracking-wide text-white">
                    SmogorzĂłw
                  </span>
                </div>
                <h2 className="mt-4 text-3xl font-black">WypoĹĽycz i jedĹş bez stresu</h2>
                <p className="mt-3 text-slate-300">
                  PrzyjedĹş, dobierz sprzÄ™t, zamontuj na miejscu i ruszaj w drogÄ™.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="oferta" className="bg-[#f7f8f3] px-6 py-18 text-slate-950 md:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-3xl">
            <p className="text-sm font-black uppercase tracking-[0.25em] text-lime-700">Oferta</p>
            <h2 className="mt-3 text-4xl font-black md:text-5xl">Co moĹĽesz wypoĹĽyczyÄ‡?</h2>
            <p className="mt-4 text-lg text-slate-600">
              SprzÄ™t na urlop, weekend, przewĂłz rowerĂłw albo wiÄ™kszy transport. Bez przepĹ‚acania i bez trzymania wszystkiego w garaĹĽu przez caĹ‚y rok.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-4">
            {products.map((product) => (
              <article
                key={product.name}
                className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="relative">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-52 w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-lime-400 px-3 py-1 text-xs font-black uppercase text-slate-950">
                    {product.badge}
                  </span>
                </div>
                <div className="p-5">
                  <h3 className="text-xl font-black">{product.name}</h3>
                  <p className="mt-2 font-black text-lime-700">{product.price}</p>
                  <p className="mt-3 text-slate-600">{product.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="galeria" className="bg-[#07140f] px-6 py-16">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-sm font-black uppercase tracking-[0.25em] text-lime-300">ZdjÄ™cia</p>
              <h2 className="mt-3 text-4xl font-black md:text-5xl">Zobacz sprzÄ™t</h2>
              <p className="mt-3 max-w-2xl text-slate-300">
                PrzesuĹ„ zdjÄ™cia w bok. Na telefonie dziaĹ‚a jak karuzela.
              </p>
            </div>
            <a
              href={facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-2xl bg-white px-6 py-4 text-center font-black text-slate-950 transition hover:bg-lime-100"
            >
              Zobacz na Facebooku
            </a>
          </div>

          <div className="mt-8 flex snap-x gap-5 overflow-x-auto pb-4">
            {gallery.map((item) => (
              <figure
                key={item.src}
                className="min-w-[86%] snap-center overflow-hidden rounded-[2rem] border border-white/10 bg-white/10 shadow-xl sm:min-w-[560px]"
              >
                <img
                  src={item.src}
                  alt={item.title}
                  className="h-[380px] w-full object-cover"
                />
                <figcaption className="p-5 text-lg font-black">{item.title}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-lime-400 px-6 py-16 text-slate-950">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-4xl font-black md:text-5xl">Jak to dziaĹ‚a?</h2>
          <div className="mt-10 grid gap-5 md:grid-cols-5">
            {[
              "Wybierasz sprzÄ™t",
              "Dzwonisz lub piszesz",
              "Ustalamy termin",
              "MontaĹĽ gratis",
              "Jedziesz spokojnie",
            ].map((step, index) => (
              <div key={step} className="rounded-3xl bg-white/70 p-6 shadow-sm">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-950 text-xl font-black text-white">
                  {index + 1}
                </div>
                <p className="font-black">{step}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="kontakt" className="bg-[#f7f8f3] px-6 py-16 text-slate-950">
        <div className="mx-auto max-w-4xl rounded-[2rem] bg-white p-8 text-center shadow-xl md:p-12">
          <p className="text-sm font-black uppercase tracking-[0.25em] text-lime-700">Kontakt</p>
          <h2 className="mt-3 text-4xl font-black md:text-5xl">
            Chcesz zarezerwowaÄ‡ termin?
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            ZadzwoĹ„ albo napisz wiadomoĹ›Ä‡ na Facebooku. Podaj datÄ™, sprzÄ™t, model auta
            i informacjÄ™, czy auto ma hak, relingi albo belki.
          </p>

          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap">
            <a
              href={phoneHref}
              className="rounded-2xl bg-slate-950 px-7 py-5 text-lg font-black text-white transition hover:bg-slate-800"
            >
              ZadzwoĹ„: {phoneNumber}
            </a>
            <a
              href={facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-2xl bg-lime-400 px-7 py-5 text-lg font-black text-slate-950 transition hover:bg-lime-300"
            >
              Napisz na Facebooku
            </a>
            <a
              href={googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-2xl border border-slate-300 px-7 py-5 text-lg font-black text-slate-950 transition hover:bg-slate-100"
            >
              PokaĹĽ na mapie
            </a>
          </div>

          <p className="mt-7 text-base font-bold text-slate-700">
            {streetAddress}
          </p>
        </div>
      </section>

      <section id="mapa" className="bg-white px-6 py-16 text-slate-950">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-8 md:grid-cols-[1fr_1.3fr] md:items-center">
            <div>
              <p className="mb-3 inline-flex rounded-full bg-lime-400 px-4 py-2 text-sm font-black text-slate-950">
                Lokalizacja
              </p>
              <h2 className="text-4xl font-black md:text-5xl">OdbiĂłr w Smogorzowie 63</h2>
              <p className="mt-4 text-lg text-slate-600">
                SprzÄ™t moĹĽesz odebraÄ‡ pod adresem {streetAddress}. Przed przyjazdem najlepiej
                zadzwoniÄ‡ albo napisaÄ‡ na Facebooku, ĹĽeby potwierdziÄ‡ termin i dostÄ™pnoĹ›Ä‡.
              </p>

              <a
                href={googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex rounded-2xl bg-slate-950 px-7 py-5 font-black text-white transition hover:bg-slate-800"
              >
                OtwĂłrz w Google Maps
              </a>
            </div>

            <div className="overflow-hidden rounded-[2rem] border border-slate-200 shadow-xl">
              <iframe
                title="Mapa dojazdu do Smogorzowa 63"
                src={googleMapsEmbedUrl}
                className="h-[390px] w-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-[#07140f] px-6 py-8 text-center text-sm text-slate-400">
        <p>BoxNaWyjazd â€˘ {streetAddress}</p>
      </footer>
    </main>
  );
}

