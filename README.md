# IBROHIM IPTV — APK (telefon + Android TV)

## Yuklash
1. GitHub'da yangi **private** repo oching.
2. **Add file → Upload files** bosing. ZIP'ni oching va ichidagi **4 ta papka** (`.github`, `www`, `assets`, `scripts`) hamda 4 ta fayl (`package.json`, `capacitor.config.json`, `.gitignore`, `README.md`) ni birga sudrab tashlang.
3. **Commit changes**.

Papkalar tushmay qolsa ham ish buzilmaydi: yig‘ish skripti fayllarni o‘zi joyiga qo‘yadi.
Faqat `main.yml` albatta `.github/workflows/main.yml` yo‘lida turishi shart
(yo‘q bo‘lsa: Add file → Create new file → nomiga `.github/workflows/main.yml` yozing).

## APK olish
1. **Actions** → **Build APK** → **Run workflow** (yoki har commitdan keyin o‘zi boshlanadi).
2. 5–10 daqiqadan so‘ng yashil belgi chiqsa, ishni bosing → pastdagi **Artifacts** → `IBROHIM-IPTV-apk`.
3. ZIP ichida `app-debug.apk` bor.

## Eslatma
- `capacitor.config.json` dagi `appId` ni birinchi yig‘ishdan oldin o‘zingiznikiga almashtiring.
- Yangilashda "imzo mos kelmadi" chiqsa, eski ilovani o‘chirib qayta o‘rnating.
