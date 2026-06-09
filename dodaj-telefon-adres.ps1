# Uruchom w PowerShell z katalogu projektu:
# C:\Users\Wojtek\box-na-wyjazd

$pagePath = ".\app\page.js"

if (!(Test-Path $pagePath)) {
  Write-Host "Nie znaleziono pliku app\page.js. Uruchom skrypt z katalogu projektu." -ForegroundColor Red
  exit 1
}

$content = Get-Content $pagePath -Raw -Encoding UTF8

# Dodaje stałe z telefonem i adresem zaraz po facebookUrl, jeśli ich jeszcze nie ma.
if ($content -notmatch 'const phoneNumber') {
  $content = $content -replace 'const facebookUrl = "https://www\.facebook\.com/profile\.php\?id=100028295660625";', 'const facebookUrl = "https://www.facebook.com/profile.php?id=100028295660625";
const phoneNumber = "668 384 139";
const phoneHref = "tel:+48668384139";
const locationName = "Smogorzów";'
}

# Podmienia wszystkie wystąpienia lokalizacji na wersję ze stałej.
$content = $content -replace 'Smogorzów • woj\. świętokrzyskie', '{locationName} • woj. świętokrzyskie'
$content = $content -replace 'BoxNaWyjazd • Smogorzów, woj\. świętokrzyskie', 'BoxNaWyjazd • {locationName}, woj. świętokrzyskie'

# Podmienia opis kontaktu.
$content = $content -replace 'Napisz wiadomość na Facebooku\. Podaj datę, sprzęt, model auta i informację,\s*czy auto ma hak, relingi albo belki\.', 'Zadzwoń albo napisz wiadomość na Facebooku. Podaj datę, sprzęt, model auta i informację, czy auto ma hak, relingi albo belki.'

# Zamienia blok przycisków w sekcji kontaktu na telefon + Facebook + galerię.
$oldBlock = @'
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
'@

$newBlock = @'
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <a
              href={phoneHref}
              className="rounded-xl bg-slate-950 px-6 py-4 font-bold text-white"
            >
              Zadzwoń: {phoneNumber}
            </a>

            <a
              href={facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl bg-white px-6 py-4 font-bold text-slate-950"
            >
              Napisz na Facebooku
            </a>

            <a
              href="#galeria"
              className="rounded-xl border border-slate-950 px-6 py-4 font-bold text-slate-950"
            >
              Zobacz zdjęcia
            </a>
          </div>
'@

$content = $content.Replace($oldBlock, $newBlock)

# Dodaje telefon w hero, jeśli jeszcze go nie ma.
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

$heroButtons = @'
            <a
              href={phoneHref}
              className="rounded-xl border border-white/20 px-6 py-4 text-center font-bold transition hover:bg-white/10"
            >
              Zadzwoń
            </a>
            <a
              href={facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl border border-white/20 px-6 py-4 text-center font-bold transition hover:bg-white/10"
            >
              Facebook
            </a>
'@

if ($content -notmatch 'href=\{phoneHref\}[\s\S]*?>\s*Zadzwoń\s*</a>') {
  $content = $content.Replace($heroFacebookButton, $heroButtons)
}

Set-Content $pagePath $content -Encoding UTF8

Write-Host "Gotowe. Dodano telefon 668 384 139 i adres Smogorzów." -ForegroundColor Green
Write-Host "Uruchamiam stronę..." -ForegroundColor Cyan

npm run dev
