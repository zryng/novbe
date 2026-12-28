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

## İşə salmaq

`index.html` faylını brauzerdə açın. Quraşdırma lazım deyil.

Claude-dan kənarda açılanda:

- məlumat yalnız həmin brauzerdə saxlanır, cihazlar arasında paylaşılmır;
- səslə oxu, danışaraq yazma və sayt sahibini hesabdan tanıma işləmir.

## Məhdudiyyətlər

- Adlar, xəstəxanalar, aptek qalığı və analiz normaları uydurmadır.
- PIN güclü qoruma deyil. Xəstə məlumatı server səviyyəsində ayrılmayıb.
- Həqiqi xəstə məlumatı yazmayın və bu repoya əlavə etməyin.
