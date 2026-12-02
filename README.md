# Islam Erkale — Portfolio

Turuncu vurgular, responsive React arayüzü ve yedi vaka çalışması içeren portfolyo.

**Canlı site:** https://islamerkale.github.io/portfolio/

## Dosya düzeni

- `site/src/`: Düzenlenecek React/TypeScript kaynak kodu ve CSS.
- `site/public/`: Kaynak görseller ve özgeçmiş.
- `site/index.html`: Vite kaynak HTML dosyası.
- `vite.config.ts`: `/portfolio/` alt dizini için bağımsız Vite yapılandırması.
- `index.html`, `assets/`, `images/`, `resume.pdf`: Derlenmiş yayın dosyaları.
- `scripts/publish-pages.mjs`: Derleme çıktısını mevcut Pages yayın düzenine aktarır.

Mevcut GitHub Pages ayarı korunur: **Deploy from a branch → main → / (root)**.
GitHub Actions veya Figma Make yayını gerektirmez. Git geçmişi ve `backup/before-orange-redesign-*` dalı önceki sürümü korur.

## Yerelde geliştirme

Node.js 22 ve pnpm 10.34.3 kullanın.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Vite'ın gösterdiği yerel adresin `/portfolio/` yolunu açın.

## Değişiklikleri yayınlama

Önce `site/` altındaki kaynak dosyaları düzenleyin. Ardından:

```sh
pnpm publish:pages

git add site scripts package.json pnpm-lock.yaml vite.config.ts tsconfig.json index.html assets images resume.pdf favicon.png .nojekyll *.html
git commit -m "Update portfolio"
git push origin main
```

`pnpm publish:pages`, önce üretim derlemesini çalıştırır ve sonucu yayın köküne kopyalar. Sonra commit/push ile GitHub Pages güncellenir. Yalnızca kaynak dosyayı GitHub'da değiştirmek derlemeyi otomatik çalıştırmaz; derlenmiş dosyaların da güncellenmesi gerekir. Üretilen kök `index.html` ve `assets/` dosyalarını elle düzenlemeyin.

Eski yedi proje HTML adresi, yeni tasarımdaki ilgili vaka çalışmasına yönlendirilir. Hash tabanlı proje adresleri doğrudan açılabilir ve yenilenebilir.
