# Növbəm

Xəstəxana növbəsi, analizlər və elektron resept üçün sayt. Nümunə versiyadır.

## Nə var

- Xəstə, qeydiyyat, həkim, laboratoriya, aptek, baş həkim və admin kabinetləri
- Adsız növbə siyahısı, gözləmə vaxtı, analizə yönləndirmə, kilidli jurnal
- Analizlər, reseptlər, həkimlə yazışma, aparat xəritəsi
- Əlçatanlıq ayarları: yazı ölçüsü, kontrast, səs, sadə görünüş
- «Damlanın yolu» oyunu, 6 mərhələ
- Gizlilik siyasəti (layihə mətni)

## Fayl quruluşu

Bütün sayt `index.html` faylındadır:

| Hissə | Nə edir |
| --- | --- |
| `<style>` blokları | Rənglər, ölçülər, düzülüş |
| `<script id="core">` | Növbə, nəticə, resept və admin qaydaları |
| `<script id="oyun">` | Oyunun mərhələləri, hərəkəti və rəsmi |
| Son `<script>` | Səhifələr, kabinetlər, saxlama, oyunun idarəsi |

## Necə işləyir

- `index.html` GitHub Pages-də açılır və bütün dəyişiklikləri serverə göndərir.
- Server Supabase-dəki `novbem` adlı Edge Function-dur. Kimin nəyi görə və nə edə biləcəyinə o qərar verir.
- Məlumat Supabase bazasındadır. Brauzer bazaya birbaşa çata bilmir.
- Xəstəyə serverdən yalnız öz məlumatı və sıradakıların sayı göndərilir.

## Tətbiq kimi quraşdırmaq

Sayt telefonun və ya kompüterin ana ekranına quraşdırılır. Bunun üçün `manifest.webmanifest`, `sw.js` və `icon-*.png` faylları `index.html` ilə eyni yerdə durmalıdır.

## Məhdudiyyətlər

- Nümunə adlar, xəstəxanalar, aptek qalığı və analiz normaları uydurmadır.
- SMS təsdiqi, ehtiyat nüsxə və müstəqil təhlükəsizlik yoxlaması hələ yoxdur.
- Həqiqi xəstə məlumatı yazmayın və bu repoya əlavə etməyin.
- Supabase-in gizli (`sb_secret_`) açarını və sahib kodunu bu repoya yazmayın.
