# Enviroon backend

Standalone admin backend for dynamic categories, stores, and coupons. It provides MySQL-backed CRUD management pages and authenticated JSON APIs for the Next.js frontend.

## Setup

Requirements: Node.js 20.9+ (for the full project) and MySQL 8+.

Follow the [root setup instructions](../README.md#getting-started) to install dependencies, create the development database, and configure `backend/.env` and the frontend's `.env.local`. Then, from the backend directory:

```bash
npm run db:migrate
npm run db:seed
npm run dev
```

Only seed a development database. Set matching admin credentials in both environment files. Opening `http://localhost:4000` redirects to the management area under `/admin`.

## Local, LAN, and live URL settings

Backend URL control lives in `backend/.env`:

```env
HOST=0.0.0.0
PORT=4010
# Public HTTPS URL used for logo/upload links on the frontend.
# Do NOT use a bare http://IP:port here on live — browsers block mixed content.
APP_URL=https://backend.enviroon.com
# Optional override if uploads are served from a different public host.
# PUBLIC_ASSET_URL=https://backend.enviroon.com
# Optional. Defaults to APP_URL + /api.
# API_URL=https://backend.enviroon.com/api
```

`PORT` is only the Node listen port. `APP_URL` / `PUBLIC_ASSET_URL` must be the public HTTPS domain (for example `https://backend.enviroon.com`) so store logos work on `https://*.enviroon.com` pages. Using `http://YOUR_SERVER_IP:4010` causes Mixed Content errors.

Frontend URL control lives in the project root `.env.local`:

```env
BACKEND_URL=http://localhost:4000
# Optional. Defaults to BACKEND_URL + /api.
# BACKEND_API_URL=http://localhost:4000/api
```

For live or LAN access, point `BACKEND_URL` at the same backend IP/domain. `BACKEND_API_URL` is optional and only needed if your API is proxied to a custom path. The frontend also supports `NEXT_PUBLIC_BACKEND_URL` and `NEXT_PUBLIC_BACKEND_API_URL` if client-side code needs those values later.

Store descriptions use the CKEditor 5 Classic build from the official CDN. Coupon and category descriptions remain plain text fields. The editor requires browser access to `cdn.ckeditor.com`.

## Google Sheet store import

The admin panel includes `/admin/import` for bulk importing stores from a Google Sheet. Paste a sheet URL, then enter specific sheet row numbers such as `2,5,8-12` or a from/to range. The importer reads the sheet as CSV, so the sheet must be shared/exportable or published as CSV.

For private sheets, place a Google service-account JSON file at `backend/service_account.json`, or set `GOOGLE_SERVICE_ACCOUNT_FILE` in `.env` to its absolute path. Then share the Google Sheet with the JSON file's `client_email` address, usually something like `name@project.iam.gserviceaccount.com`, with Viewer access.

Supported columns include `store_url`, `Aff Url`, `Add Coupons descriptions`, `Coupon`, `About Store` (store sidebar about text), `More About Store`, `contact`, `one line below h1`, `seo titles_product`, `category`, `faqs`, `money-saving tips`, `Why Shop Through Enviroon?`, `image`, `Product Description`, and `Screenshot Image`. The importer creates/updates stores, creates missing categories, links categories, imports coupons from blank-line-separated blocks in `Add Coupons descriptions` (first line = title, following lines = description), pairs coupon codes from `Coupon` by block index, extracts discount labels from `%` in the title/description, imports FAQ question/answer pairs, and generates SEO title/description from the store name plus the `seo titles_product` phrase. Green column-A background marks a service row (service meta description); uncolored rows use the product template. Color detection uses the Google Sheets API with `backend/service_account.json`. `Screenshot Image` URLs (one per line) are paired by index with blank-line-separated `Product Description` blocks and embedded in the store rich description as image-then-text showcase items.

Imported store logos are downloaded into `backend/src/public/uploads/store-logos` and stored as internal `/uploads/store-logos/...` URLs (served by the backend and rewritten to absolute URLs in the frontend API). The importer tries, in order: an image URL from the `image` sheet column, logo.dev for the merchant domain, then Google favicon as a last resort. If every download fails on an update, the existing store logo is preserved.

Store logos are uploaded from the store edit screen and saved under `backend/src/public/uploads/store-logos`. Accepted formats are PNG, JPEG, WebP, GIF, and SVG (import), with a 2 MB limit. Coupon records intentionally have no slug because there is no coupon detail route.

The store CRUD mirrors the single-store page data: hero summary, rich about content, established year, headquarters, payment methods, rating and review count, tree totals and trees per order, coupon verification messaging, about-content date, categories, SEO metadata, and store-specific FAQs. Active coupon count is derived from coupon records rather than entered manually.

## Routes

- `GET /api/categories`, `/api/stores`, and `/api/coupons`
- All `/api` requests use Basic authentication when admin credentials are configured (required in production; authentication is bypassed in development if both credentials are unset).
- `POST`, `PUT`, and `DELETE` are available on `/api/:resource`.
- CRUD templates under `/admin/categories`, `/admin/stores`, and `/admin/coupons`

API filters include `?active=1`, `?q=search`, `?category=category-slug`, and coupon `?storeId=1`.

## Data relationships

- A category has many stores.
- A store can belong to many categories through `store_categories`.
- A store has many coupons.
- Deleting a store also deletes its category links and coupons.

The backend deliberately remains separate from the Next.js app. The existing frontend can migrate from hardcoded arrays to these JSON endpoints one component at a time.

`npm run db:seed` loads a complete idempotent development catalog with 8 categories, 10 fully populated stores, 20 active coupons, category relationships, and 3 FAQs per store. Use `npm run db:setup` to migrate and seed in one command.

