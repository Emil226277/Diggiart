# Diggiart — Dijital Düğün Davetiyesi Platformu

Next.js 14 (App Router) + TypeScript + Tailwind + Prisma/PostgreSQL + NextAuth
+ Cloudflare R2 + Stripe Checkout. Docker Compose ile kendi VPS'inizde
self-host edilir.

## Proje yapısı

- `/` — herkese açık ana sayfa
- `/onboarding` — 4 adımlı müşteri sihirbazı (tema → bilgiler → önizle → öde).
  Tüm adım verisi zustand ile sadece tarayıcıda tutulur; ödeme onaylanana
  kadar veritabanına hiçbir şey yazılmaz. İlk 3 adım misafir olarak da
  gezilebilir, hesap oluşturma/giriş sadece 4. adımda (ödemeden hemen önce)
  istenir.
- `/invite/[slug]` — yayınlanan davetiye: `ThemeRenderer` (admin builder'ın
  ürettiği `publishedSchema`) + her temada ortak çalışan fonksiyonel
  bölümler (geri sayım, takvime ekle, harita, program/menü, IBAN kopyala,
  RSVP formu, müzik player)
- `/dashboard` — davetiyelerim, RSVP tablosu + CSV export, link kopyalama +
  QR kod, `/dashboard/[id]/edit` ile davetiyeyi güncelleme
- `/admin/themes` — tema listesi
- `/admin/themes/[id]/edit` — serbest sürükle-bırak tema builder'ı (bölümler,
  elementler, canvas, sağ panel özellik editörü, undo/redo, otomatik kaydetme,
  yayınlama)

`ThemeRenderer` (`src/components/ThemeRenderer.tsx`) hem admin builder'ın
önizlemesinde hem de müşteri tarafında (`editable=false` modda, `customStyles`
override'ları ile) aynen kullanılır — tek bir saf render fonksiyonu.

### Ödeme öncesi taslak veri akışı

Onboarding'de toplanan tüm form verisi (isimler, tarih, timeline, menü, foto
`storageKey`'leri, müzik, hediye/IBAN, renk-font özelleştirmeleri) ödeme
başlatılırken `CheckoutDraft.payload` (Json) olarak DB'ye yazılır; Stripe
metadata'sına sadece bu kaydın kısa `draftId`'si gider (Stripe metadata boyut
sınırı nedeniyle tüm veriyi doğrudan taşımak mümkün değil). `checkout.session.completed`
webhook'u bu taslağı okuyup gerçek `Invitation` + `TimelineItem` + `MenuItem`
+ `Photo` kayıtlarını tek bir transaction'da oluşturur, benzersiz bir slug
atar (`gelin-damat`, çakışırsa `-2`, `-3` ...) ve taslağı tüketilmiş olarak
işaretler. `/onboarding/success` sayfası bu işlemin tamamlanmasını kısa
aralıklarla kontrol edip müşteriyi `/invite/[slug]`'a yönlendirir.

## Yerel geliştirme

1. Bağımlılıkları kurun:

   ```bash
   npm install
   ```

2. `.env.example` dosyasını `.env` olarak kopyalayın ve değerleri doldurun
   (geliştirme için R2/Stripe placeholder değerleri kullanabilirsiniz, ancak
   dosya yükleme ve ödeme akışlarını test etmek için gerçek test anahtarları
   gerekir):

   ```bash
   cp .env.example .env
   ```

3. Sadece Postgres'i container'da başlatın:

   ```bash
   docker compose -f docker-compose.dev.yml up -d
   ```

   `.env` dosyasındaki `DATABASE_URL`'i yerel Postgres'e göre ayarlayın:

   ```
   DATABASE_URL=postgresql://diggiart:diggiart_dev_password@localhost:5432/diggiart
   ```

4. Migration'ları çalıştırın ve demo verisini yükleyin:

   ```bash
   npm run prisma:migrate:dev
   npm run prisma:seed
   ```

   Seed sonrası oluşan hesaplar:
   - Admin: `admin@diggiart.local` / `admin12345`
   - Demo müşteri: `demo@diggiart.local` / `demo12345`
   - Demo davetiye: `/invite/sebine-ve-orxan`

5. Dev server'ı başlatın:

   ```bash
   npm run dev
   ```

   `http://localhost:3000` üzerinden erişin.

## Cloudflare R2 quraşdırılması (fayl yükləmə üçün)

Foto/musiqi yükləmə (onboarding, dashboard, admin builder) R2-yə bağlıdır.
`.env`-də placeholder dəyərlər qaldığı müddətcə server bunu aşkarlayıb
aydın bir xəta mesajı qaytarır — real yükləmə üçün pulsuz bir Cloudflare
hesabı ilə bunu quraşdırın:

1. https://dash.cloudflare.com/ ünvanında hesab yaradın (və ya daxil olun)
2. Sol menyudan **R2** bölməsinə keçin, **Create bucket** ilə yeni bucket
   yaradın (məs. `diggiart-uploads`)
3. **R2 → Manage API tokens → Create API token** ilə "Object Read & Write"
   icazəli bir token yaradın; verilən `Access Key ID` və `Secret Access Key`
   dəyərlərini qeyd edin
4. Bucket ayarlarında **Public access**-i aktivləşdirib (və ya öz domenizi
   bağlayıb) `pub-....r2.dev` formatlı public URL-i əldə edin
5. `.env`-i doldurun:
   ```
   R2_ACCOUNT_ID=<Cloudflare hesab ID-niz>
   R2_ACCESS_KEY_ID=<addım 3-dəki Access Key ID>
   R2_SECRET_ACCESS_KEY=<addım 3-dəki Secret Access Key>
   R2_BUCKET_NAME=diggiart-uploads
   R2_PUBLIC_HOSTNAME=pub-xxxxxxxx.r2.dev
   ```
6. Dev server-i yenidən başladın (`npm run dev`)

## Stripe webhook'u yerel test etme

```bash
stripe listen --forward-to localhost:3000/api/webhooks/stripe
```

Verilen `whsec_...` değerini `.env`'deki `STRIPE_WEBHOOK_SECRET`'a yazın.

## VPS'e ilk kurulum

Bu adımlar Docker ve Docker Compose'un kurulu olduğu bir Ubuntu/Debian VPS
içindir.

1. Reponuzu VPS'e klonlayın ve dizine girin:

   ```bash
   git clone <repo-url> diggiart && cd diggiart
   ```

2. `.env.example` dosyasını `.env` olarak kopyalayın ve **tüm** değerleri
   gerçek üretim değerleriyle doldurun (güçlü `POSTGRES_PASSWORD`,
   `NEXTAUTH_SECRET`, gerçek R2 ve Stripe anahtarları, `NEXT_PUBLIC_APP_URL`
   = `https://sizin-domaininiz.com`).

   ```bash
   cp .env.example .env
   nano .env
   ```

3. **İlk SSL sertifikası** için geçici, sertifikasız bir Nginx config'i
   kullanmanız gerekir (henüz sertifika olmadığından `default.conf.template`
   başlamaz):

   ```bash
   cp nginx/conf.d/bootstrap.conf.example nginx/conf.d/default.conf
   sed -i "s/DOMAIN_PLACEHOLDER/sizin-domaininiz.com/g" nginx/conf.d/default.conf
   ```

4. Postgres ve app servislerini, ardından Nginx'i başlatın:

   ```bash
   docker compose up -d postgres app
   docker compose up -d nginx
   ```

   `app` servisi başlarken `docker-entrypoint.sh` otomatik olarak
   `prisma migrate deploy` çalıştırır.

5. Let's Encrypt sertifikası alın (domain DNS'inin bu VPS'e işaret ettiğinden
   emin olun):

   ```bash
   docker compose run --rm certbot certonly \
     --webroot -w /var/www/certbot \
     -d sizin-domaininiz.com -d www.sizin-domaininiz.com \
     --email sizin@eposta.com --agree-tos --no-eff-email
   ```

6. Sertifika alındıktan sonra kalıcı SSL config'ine geçin:

   ```bash
   cp nginx/conf.d/default.conf.template nginx/conf.d/default.conf
   sed -i "s/DOMAIN_PLACEHOLDER/sizin-domaininiz.com/g" nginx/conf.d/default.conf
   docker compose exec nginx nginx -s reload
   ```

7. Certbot yenileme servisini de başlatın (12 saatte bir otomatik yeniler):

   ```bash
   docker compose up -d certbot
   ```

8. (Opsiyonel) Demo verisini üretimde yüklemek isterseniz:

   ```bash
   docker compose exec app npx prisma db seed
   ```

### Güncelleme / yeniden deploy

```bash
git pull
docker compose build app
docker compose up -d app
```

Migration'lar container başlarken otomatik uygulanır.

### Stripe webhook (üretim)

Stripe Dashboard'da webhook endpoint'i olarak
`https://sizin-domaininiz.com/api/webhooks/stripe` adresini,
`checkout.session.completed` eventiyle birlikte ekleyin ve verilen
signing secret'ı `.env`'deki `STRIPE_WEBHOOK_SECRET`'a yazıp `app`
servisini yeniden başlatın.

### Cloudflare R2

1. Cloudflare Dashboard → R2 → bucket oluşturun.
2. Bucket'ı public erişime açın veya bir custom domain bağlayın, elde
   ettiğiniz hostname'i `R2_PUBLIC_HOSTNAME`'e yazın.
3. R2 API token'ı oluşturup `R2_ACCOUNT_ID`, `R2_ACCESS_KEY_ID`,
   `R2_SECRET_ACCESS_KEY`, `R2_BUCKET_NAME` değerlerini `.env`'e yazın.

## Faydalı komutlar

```bash
npm run prisma:studio         # veritabanını görsel olarak incele
npm run prisma:migrate:dev    # yeni migration oluştur (yerel)
npm run prisma:migrate:deploy # migration'ları uygula (production)
docker compose logs -f app    # app loglarını izle
```
