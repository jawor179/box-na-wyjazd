const facebookUrl = "https://www.facebook.com/profile.php?id=100028295660625";

const products = [
  {
    name: "Boxy dachowe",
    price: "od 40 zł / doba",
    description: "Więcej miejsca na bagaże, torby, wózek i sprzęt na rodzinny wyjazd.",
    image: "/gallery/box-dachowy-auto.jpg",
  },
  {
    name: "Bagażniki rowerowe na hak",
    price: "zapytaj o termin",
    description: "Wygodny przewóz rowerów na weekend, urlop albo rodzinny wypad.",
    image: "/gallery/bagaznik-rowerowy.jpg",
  },
  {
    name: "Przyczepki",
    price: "zapytaj o termin",
    description: "Do większego transportu, ogrodu, przeprowadzki albo przewiezienia sprzętu.",
    image: "/gallery/przyczepki.jpg",
  },
  {
    name: "Belki dachowe",
    price: "zapytaj o termin",
    description: "Podstawa pod box dachowy i inne akcesoria montowane na dachu auta.",
    image: "/gallery/box-dachowy-tyl.jpg",
  },
];

const gallery = [
  { src: "/gallery/box-dachowy-auto.jpg", title: "Box dachowy na aucie" },
  { src: "/gallery/przyczepki.jpg", title: "Przyczepki z plandeką" },
  { src: "/gallery/bagaznik-rowerowy.jpg", title: "Bagażnik rowerowy na hak" },
  { src: "/gallery/box-dachowy-tyl.jpg", title: "Box dachowy Thule" },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <section className="mx-auto grid max-w-6xl gap-10 px-6 py-10 md:grid-cols-2 md:items-center md:py-20">
        <div>
          <p className="mb-4 inline-flex rounded-full bg-lime-400 px-4 py-2 text-sm font-bold text-slate-950">
            Smogorzów • woj. świętokrzyskie
          </p>

          <h1 className="text-4xl font-black tracking-tight md:text-6xl">
            Planujesz wyjazd? <br />
            <span className="text-lime-400">Wypożycz i jedź.</span>
          </h1>

          <p className="mt-6 max-w-2xl text-lg text-slate-300">
            Boxy dachowe, bagażniki rowerowe na hak, belki i przyczepki na wynajem.
            Montaż gratis, kaucja zwrotna i możliwość rabatu przy dłuższym wynajmie.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#kontakt"
              className="rounded-xl bg-lime-400 px-6 py-4 text-center font-bold text-slate-950 transition hover:bg-lime-300"
            >
              Zapytaj o termin
            </a>
            <a
              href={facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl border border-white/20 px-6 py-4 text-center font-bold transition hover:bg-white/10"
            >
              Facebook
            </a>
          </div>

          <div className="mt-8 grid gap-3 text-sm text-slate-300 sm:grid-cols-3">
            <div className="rounded-2xl bg-white/5 p-4">✅ Montaż gratis</div>
            <div className="rounded-2xl bg-white/5 p-4">✅ Od 40 zł / doba</div>
            <div className="rounded-2xl bg-white/5 p-4">✅ Lokalnie i szybko</div>
          </div>
        </div>

        <div className="overflow-hidden rounded-3xl border border-white/10 bg-white/5 shadow-2xl">
          <img
            src="/gallery/box-dachowy-tyl.jpg"
            alt="Samochód z boxem dachowym"
            className="h-[420px] w-full object-cover"
          />
          <div className="p-6">
            <p className="text-sm font-bold uppercase tracking-widest text-lime-400">
              Wynajem sprzętu
            </p>
            <h2 className="mt-2 text-3xl font-black">Nie kupuj na jeden wyjazd</h2>
            <p className="mt-3 text-slate-300">
              Wypożycz na tyle, na ile potrzebujesz. Sprzęt można dobrać do auta,
              a montaż jest gratis.
            </p>
          </div>
        </div>
      </section>

      <section id="oferta" className="bg-white px-6 py-16 text-slate-950">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-3xl font-black md:text-4xl">Co możesz wypożyczyć?</h2>
          <p className="mt-3 max-w-2xl text-slate-600">
            Sprzęt przydatny na wakacje, weekend, rowery, wyjazd z rodziną albo większy transport.
          </p>

          <div className="mt-10 grid gap-6 md:grid-cols-4">
            {products.map((product) => (
              <article
                key={product.name}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 shadow-sm"
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-44 w-full object-cover"
                />
                <div className="p-5">
                  <h3 className="text-xl font-black">{product.name}</h3>
                  <p className="mt-2 font-bold text-lime-700">{product.price}</p>
                  <p className="mt-3 text-slate-600">{product.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="galeria" className="px-6 py-16">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 className="text-3xl font-black md:text-4xl">Galeria sprzętu</h2>
              <p className="mt-3 max-w-2xl text-slate-300">
                Przesuń zdjęcia w bok. Na telefonie działa jak karuzela.
              </p>
            </div>
            <a
              href={facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl bg-white px-5 py-3 text-center font-bold text-slate-950"
            >
              Zobacz na Facebooku
            </a>
          </div>

          <div className="mt-8 flex snap-x gap-5 overflow-x-auto pb-4">
            {gallery.map((item) => (
              <figure
                key={item.src}
                className="min-w-[85%] snap-center overflow-hidden rounded-3xl border border-white/10 bg-white/5 shadow-xl sm:min-w-[520px]"
              >
                <img
                  src={item.src}
                  alt={item.title}
                  className="h-[360px] w-full object-cover"
                />
                <figcaption className="p-5 font-bold">{item.title}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-900 px-6 py-16">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-3xl font-black md:text-4xl">Jak to działa?</h2>

          <div className="mt-10 grid gap-5 md:grid-cols-5">
            {["Wybierasz sprzęt", "Piszesz lub dzwonisz", "Ustalamy termin", "Montaż gratis", "Jedziesz bez stresu"].map((step, index) => (
              <div key={step} className="rounded-2xl bg-white/5 p-6">
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-lime-400 font-black text-slate-950">
                  {index + 1}
                </div>
                <p className="font-bold">{step}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="kontakt" className="bg-lime-400 px-6 py-16 text-slate-950">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-black md:text-4xl">
            Chcesz zarezerwować termin?
          </h2>
          <p className="mt-4 text-lg">
            Napisz wiadomość na Facebooku. Podaj datę, sprzęt, model auta i informację,
            czy auto ma hak, relingi albo belki.
          </p>

          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <a
              href={facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl bg-slate-950 px-6 py-4 font-bold text-white"
            >
              Napisz na Facebooku
            </a>
            <a
              href="#galeria"
              className="rounded-xl bg-white px-6 py-4 font-bold text-slate-950"
            >
              Zobacz zdjęcia
            </a>
          </div>

          <p className="mt-6 text-sm">
            Boxy dachowe • bagażniki rowerowe na hak • przyczepki • belki dachowe
          </p>
        </div>
      </section>

      <footer className="px-6 py-8 text-center text-sm text-slate-400">
        <p>BoxNaWyjazd • Smogorzów, woj. świętokrzyskie</p>
      </footer>
    </main>
  );
}
