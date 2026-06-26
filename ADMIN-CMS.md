# PODSI Admin CMS

Admin panel is powered by Strapi and lives in:

`podsi-cms`

## Run Admin Panel

From the project root:

```bash
npm run cms:dev
```

Open:

```txt
http://localhost:1337/admin
```

On the first visit, create the first Super Admin account.

## Editable Content

The admin can manage:

- Berita
- Event
- Jadwal Lomba
- Hasil Lomba
- Atlet
- Galeri
- Live Streaming
- Info Dayung / Know More
- Sponsor
- Pesan Kontak

## API Base URL

Frontend uses:

```env
VITE_STRAPI_URL=http://localhost:1337
```

For the future Next.js migration, keep these variables ready:

```env
NEXT_PUBLIC_STRAPI_URL=http://localhost:1337
STRAPI_API_TOKEN=
```

## Public API Permissions

After creating the first admin:

1. Go to `Settings`.
2. Open `Users & Permissions Plugin`.
3. Open `Roles`.
4. Choose `Public`.
5. Enable `find` and `findOne` for public content collections.
6. For `Pesan Kontak`, enable `create` only.
7. Save.

This allows the frontend to read published content and submit contact messages without exposing admin access.

## Local Database

This CMS currently uses SQLite for local development:

`podsi-cms/.tmp/data.db`

For production, use MySQL on Hostinger as described in `website-design.md` and `implementation-plan.md`.
