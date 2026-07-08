# Diggiart — Dijital Düğün Davetiyesi Platformu

Next.js 14 (App Router) + TypeScript + Tailwind + Prisma/PostgreSQL + NextAuth
+ Cloudflare R2 + Stripe Checkout. Docker Compose ile kendi VPS'inizde
self-host edilir.

## Proje yapısı

- `/` — herkese açık ana sayfa
- `/onboarding`, `/dashboard`, `/invite/[slug]` — müşteri tarafı
- `/admin/themes` — tema listesi
- `/admin/themes/[id]/edit` — serbest sürükle-bırak tema builder'ı (bölümler,
  elementler, canvas, sağ panel özellik editörü, undo/redo, otomatik kaydetme,
  yayınlama)

> **Not:** Admin builder, `Theme.schema`'yı section/element tabanlı, serbest
> konumlandırmalı yeni bir JSON formatında üretir (`src/lib/builder-schema.ts`).
> Müşteri tarafı (`/onboarding` önizlemesi, `/invite/[slug]`) henüz eski
> blok-tabanlı `ThemeSchema` formatını (`src/types/theme.ts`) kullanıyor —
> builder ile oluşturup yayınladığınız yeni temalar müşteri tarafında henüz
> doğru render edilmez. Bu iki tarafın birleştirilmesi ayrı bir aşamada
> yapılacak; o zamana kadar müşteri akışını test etmek için seed'deki
> "Zarif Bahçe" temasını kullanın.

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
   - Demo davetiye: `/invite/elif-ve-kaan`

5. Dev server'ı başlatın:

   ```bash
   npm run dev
   ```

   `http://localhost:3000` üzerinden erişin.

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
