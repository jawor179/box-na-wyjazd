# Uruchom w PowerShell z katalogu projektu:
# C:\Users\Wojtek\box-na-wyjazd

$pagePath = ".\app\page.js"

if (!(Test-Path $pagePath)) {
  Write-Host "Nie znaleziono pliku app\page.js. Uruchom skrypt z katalogu projektu." -ForegroundColor Red
  exit 1
}

$content = Get-Content $pagePath -Raw -Encoding UTF8

# Dodaje Google Maps URL, jeśli jeszcze go nie ma.
if ($content -notmatch 'const googleMapsUrl') {
  $content = $content -replace 'const facebookUrl = "https://www\.facebook\.com/profile\.php\?id=100028295660625";', 'const facebookUrl = "https://www.facebook.com/profile.php?id=100028295660625";
const googleMapsUrl = "https://www.google.com/maps/place/28-130+Smogorz%C3%B3w/@50.4403344,20.8492649,3a,75y,12.34h,102.24t/data=!3m7!1e1!3m5!1sWUSbvbwtPC09BWMtIFOJzg!2e0!6shttps:%2F%2Fstreetviewpixels-pa.googleapis.com%2Fv1%2Fthumbnail%3Fcb_client%3Dmaps_sv.tactile%26w%3D900%26h%3D600%26pitch%3D-12.236922100473024%26panoid%3DWUSbvbwtPC09BWMtIFOJzg%26yaw%3D12.344610885650752!7i16384!8i8192!4m15!1m8!3m7!1s0x4717dd0ee3a06dd1:0x7544102aba540c0c!2s28-130+Smogorz%C3%B3w!3b1!8m2!3d50.4402147!4d20.8513425!16s%2Fm%2F04jd2dd!3m5!1s0x4717dd0ee3a06dd1:0x7544102aba540c0c!8m2!3d50.4402147!4d20.8513425!16s%2Fm%2F04jd2dd?entry=ttu&g_ep=EgoyMDI2MDYwMy4xIKXMDSoASAFQAw%3D%3D";
const googleMapsEmbedUrl = "https://www.google.com/maps?q=28-130%20Smogorz%C3%B3w&output=embed";'
}

# Dodaje przycisk Google Maps w hero obok Facebooka, jeśli go tam nie ma.
$heroFacebookButton = @'
            <a
              href={facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl border border-white/20 px-6 py-4 text-center font-bold transition hover:bg-white/10"
            >
              Facebook
            </a>
'@

$heroFacebookAndMaps = @'
            <a
              href={facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl border border-white/20 px-6 py-4 text-center font-bold transition hover:bg-white/10"
            >
              Facebook
            </a>
            <a
              href={googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl border border-white/20 px-6 py-4 text-center font-bold transition hover:bg-white/10"
            >
              Google Maps
            </a>
'@

if ($content -notmatch '>\s*Google Maps\s*</a>') {
  $content = $content.Replace($heroFacebookButton, $heroFacebookAndMaps)
}

# Dodaje przycisk Google Maps w sekcji kontaktu po Facebooku, jeśli jeszcze go tam nie ma.
$contactFacebookButton = @'
            <a
              href={facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl bg-white px-6 py-4 font-bold text-slate-950"
            >
              Napisz na Facebooku
            </a>
'@

$contactFacebookAndMaps = @'
            <a
              href={facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl bg-white px-6 py-4 font-bold text-slate-950"
            >
              Napisz na Facebooku
            </a>

            <a
              href={googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl bg-white px-6 py-4 font-bold text-slate-950"
            >
              Pokaż na mapie
            </a>
'@

if ($content -notmatch '>\s*Pokaż na mapie\s*</a>') {
  $content = $content.Replace($contactFacebookButton, $contactFacebookAndMaps)
}

# Dodaje osobną sekcję z mapą przed stopką, jeśli jeszcze nie istnieje.
$mapSection = @'

      <section id="mapa" className="bg-white px-6 py-16 text-slate-950">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-8 md:grid-cols-[1fr_1.3fr] md:items-center">
            <div>
              <p className="mb-3 inline-flex rounded-full bg-lime-400 px-4 py-2 text-sm font-bold text-slate-950">
                Lokalizacja
              </p>
              <h2 className="text-3xl font-black md:text-4xl">Odbiór w Smogorzowie</h2>
              <p className="mt-4 text-lg text-slate-600">
                Sprzęt możesz odebrać lokalnie w Smogorzowie. Przed przyjazdem najlepiej
                zadzwonić albo napisać na Facebooku, żeby potwierdzić termin i dostępność.
              </p>

              <a
                href={googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex rounded-xl bg-slate-950 px-6 py-4 font-bold text-white"
              >
                Otwórz w Google Maps
              </a>
            </div>

            <div className="overflow-hidden rounded-3xl border border-slate-200 shadow-xl">
              <iframe
                title="Mapa dojazdu do Smogorzowa"
                src={googleMapsEmbedUrl}
                className="h-[360px] w-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </div>
      </section>
'@

if ($content -notmatch 'id="mapa"') {
  $content = $content -replace '\s*<footer className="px-6 py-8 text-center text-sm text-slate-400">', "$mapSection`n`n      <footer className=`"px-6 py-8 text-center text-sm text-slate-400`">"
}

Set-Content $pagePath $content -Encoding UTF8

Write-Host "Gotowe. Dodano Google Maps, sekcję z mapą i przyciski do dojazdu." -ForegroundColor Green
Write-Host "Jeśli serwer już działa, odśwież przeglądarkę. Jeśli nie działa, uruchamiam npm run dev..." -ForegroundColor Cyan

npm run dev
