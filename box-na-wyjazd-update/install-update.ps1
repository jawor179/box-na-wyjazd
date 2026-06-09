# Uruchom w PowerShell z katalogu projektu:
# C:\Users\Wojtek\box-na-wyjazd

New-Item -ItemType Directory -Force -Path ".\public\gallery" | Out-Null

Copy-Item ".\box-na-wyjazd-update\public\gallery\*" ".\public\gallery\" -Force
Copy-Item ".\box-na-wyjazd-update\app\page.js" ".\app\page.js" -Force

npm run dev
