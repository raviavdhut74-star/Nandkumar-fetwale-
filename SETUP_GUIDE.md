# Feta PWA — Setup Guide (नंदकुमार फेटेवाले)

Files: `index.html` (public) · `admin.html` (2 admins) · `config.js` (keys) · `feta.css` · `sw.js` · `manifest.json` · `icon-192.png` / `icon-512.png` · `schema.sql`

> Your existing site already has `index.html`, `admin.html` and `style.css`. Put these new files in a **new folder/repo**, or back up the old ones before replacing.

---

## 1. Supabase (database + admin login)

1. Create a project at **supabase.com**.
2. **SQL Editor → New query** → paste everything from `schema.sql` → **Run**.
   This creates `feta_posts` and RLS: public can only `SELECT`; `INSERT / UPDATE / DELETE` only for logged-in users.
3. **Project Settings → API** → copy **Project URL** and the **anon public** key.
   Never use the `service_role` key in this app.

### Create the 2 admin accounts
4. **Authentication → Users → Add user → Create new user**
   Enter email + password, tick **Auto Confirm User**. Repeat for the second admin.

### Disable public signups (important)
5. **Authentication → Sign In / Providers** (older UI: *Settings*) → turn **OFF** "Allow new users to sign up".
   Keep **Email** provider ON (logins still work). Optionally also turn off *Confirm email* issues by using Auto Confirm above.
6. (Optional, strongest) In `schema.sql`, uncomment the last block and put the 2 admin emails there, then run it. Even a stray account could not write.

---

## 2. Cloudinary (photo/video storage)

1. Create a free account at **cloudinary.com**. Copy your **Cloud name** (Dashboard).
2. **Settings → Upload → Upload presets → Add upload preset**
   - **Signing mode: Unsigned**
   - Folder: `feta` (optional)
   - Save, then copy the **preset name**.
3. Nothing else needed — optimization happens automatically on delivery:
   - Photos: `e_improve` + `f_auto` + `q_auto` + text watermark
   - Videos: `q_auto` + `f_auto`, max width 720px, poster thumbnail
4. Free plan limits: 10 MB per image, 100 MB per video (change `MAX_*_MB` in `config.js` if your plan differs).

---

## 3. Paste the keys — only in `config.js`

```js
SUPABASE_URL:              "https://xxxx.supabase.co",
SUPABASE_ANON_KEY:         "eyJhbGciOi...",
CLOUDINARY_CLOUD_NAME:     "your-cloud-name",
CLOUDINARY_UPLOAD_PRESET:  "your-unsigned-preset",
```

Also check `WHATSAPP_NUMBER`, `PHONE_DISPLAY`, `WATERMARK_TEXT` (set `ENABLE_WATERMARK: false` to turn the watermark off).

The anon key and unsigned preset are meant to be public; security comes from RLS and the 2 admin accounts.

---

## 4. Deploy

- **Vercel**: drag the folder into vercel.com/new (framework: *Other*, no build command).
- **GitHub Pages**: upload files to a repo → Settings → Pages → Deploy from branch `main` / root.

Public link: `https://your-site/` · Admin link: `https://your-site/admin.html` (not linked from the public page).

---

## 5. Install as a mobile app

- **Android (Chrome)**: open the site → tap **📲 अॅप इन्स्टॉल करा** or menu ⋮ → *Install app*.
- **iPhone (Safari)**: Share ⬆️ → *Add to Home Screen*.
- Admins: open `admin.html` once, log in, then add to home screen (or long-press the installed app icon → **Admin** shortcut on Android).

After editing any file, change `CACHE_VERSION` in `sw.js` (e.g. `feta-v2`) so phones refresh.

---

## Notes

- **Deleting a post** removes it from the website/database. The file stays in Cloudinary (unsigned presets cannot delete). Remove old files from Cloudinary → Media Library occasionally to save space.
- Forgot an admin password: Supabase → Authentication → Users → ⋯ → *Send password recovery* or set a new password.
- Test checklist: public page loads without login ✔ · `admin.html` login works ✔ · upload photo ✔ · upload video ✔ · delete ✔ · logged-out browser cannot insert (try in Supabase → API logs / it returns 401/403).
