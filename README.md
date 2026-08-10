# PawMatch — going live on Netlify

Everything here is set up for **Netlify** and a **domains.co.za** domain.

Total time about **45 minutes**. Free, apart from the domain you already own.

---

## What you will end up with

- A live site at `pawmatch.co.za`
- Listings that persist and are shared by everyone
- A working enquiry pipeline: enquiry → chat → visit booking → checks →
  adoption form → e-signature → day 7/30/90 follow-ups

---

## Step 1 · Install Node.js  *(5 min, once)*

Download from **nodejs.org** — take the **LTS** version, accept every default.

Open a terminal in this folder:
- **Windows** — open the folder in File Explorer, type `cmd` in the address bar, press Enter
- **Mac** — right-click the folder → *Services* → *New Terminal at Folder*

Check it runs:

```bash
npm install
npm run dev
```

Opens at **http://localhost:3000**. `Ctrl+C` stops it.

---

## Step 2 · Create the database  *(10 min)*

Without this every visitor gets their own private copy and nothing is shared.

1. Sign up free at **supabase.com**, create a project. Pick the region closest
   to South Africa — **eu-west-1 (Ireland)** is usually the best available.
2. Open **SQL Editor → New query**, paste this, click **Run**:

```sql
create table pawmatch_store (
  key        text primary key,
  value      jsonb not null,
  updated_at timestamptz default now()
);

alter table pawmatch_store enable row level security;

-- Pilot policy: anyone can read and write.
-- Tighten before you go beyond a small trusted pilot.
create policy "pilot access" on pawmatch_store
  for all using (true) with check (true);
```

3. **Settings → API** — copy the **Project URL** and the **anon public** key.
   You need both in step 4.

---

## Step 3 · Push the code to GitHub  *(10 min)*

Create a free **github.com** account, then a new **empty** repository named
`pawmatch`. Back in your terminal, in this folder:

```bash
git init
git add .
git commit -m "PawMatch"
git branch -M main
git remote add origin https://github.com/YOURNAME/pawmatch.git
git push -u origin main
```

---

## Step 4 · Deploy on Netlify  *(10 min)*

1. In Netlify: **Add new site → Import an existing project → GitHub** → pick
   `pawmatch`.
2. **Leave every build setting as it is.** The included `netlify.toml` already
   sets the build command, publish folder and functions folder correctly.
3. Click **Deploy**.
4. Once deployed go to **Site configuration → Environment variables** and add
   three:

| Key | Value |
|---|---|
| `VITE_SUPABASE_URL` | your Supabase Project URL |
| `VITE_SUPABASE_ANON_KEY` | your Supabase anon public key |
| `ANTHROPIC_API_KEY` | a key from console.anthropic.com |

5. **Deploys → Trigger deploy → Clear cache and deploy site.**

> The two `VITE_` values are read at build time, which is why you must redeploy
> after adding them. The Anthropic key is only ever used server-side by the
> function in `netlify/functions/levi.js`, so it never reaches the browser.

You now have a live link like `pawmatch-xyz.netlify.app`. Open it — the footer
tells you whether the database is connected.

---

## Step 5 · Point your domains.co.za domain at it  *(10 min + DNS wait)*

In Netlify: **Domain management → Add a domain** → type `pawmatch.co.za` → Netlify
shows you what to configure.

Then log in to **domains.co.za**, open your domain, find **DNS / Manage DNS**, and
add these records:

| Type | Host / Name | Value | TTL |
|---|---|---|---|
| A | `@` (or blank) | `75.2.60.5` | 3600 |
| CNAME | `www` | `your-site-name.netlify.app` | 3600 |

Delete any existing A or CNAME record for `@` and `www` first, or they will
conflict.

Back in Netlify, set `www.pawmatch.co.za` as the primary domain if you want the
www version, and switch on **HTTPS** — the certificate is issued automatically
once DNS resolves.

**DNS takes 30 minutes to a few hours to propagate.** If Netlify still says
"awaiting external DNS" after an hour, recheck the records for typos.

> **Alternative:** domains.co.za lets you change nameservers instead. Netlify
> will show you four nameservers to use, which is simpler and gives faster
> certificate issuing — but only do this if you do **not** have email running on
> the domain, because it moves all DNS to Netlify.

---

## Step 6 · Set up for your pilot

1. Open your live site → **Shelter login → Create the demo shelter**.
2. Sign in as **Demo Paws**, scroll down, **Delete the sample animals**
   (password is in `src/App.jsx` under `RESET_KEY` — change it, see below).
3. Register the real shelter's account and add their animals.

Then test the whole loop yourself before showing anyone: enquire from your
phone, and watch it land on the shelter dashboard on your laptop. Both sides
resync roughly every nine seconds.

---

## Before a real shelter or adopter uses this

**1. Change the reset password.** It sits in `src/App.jsx` as plain text and is
readable in the published site. Search `RESET_KEY` and set something you do not
use anywhere else.

**2. Shelter passwords are stored in plain text.** Anyone who knows where to
look can read them. Tell your pilot shelter to use a throwaway password. Proper
authentication is the first real engineering job.

**3. Anyone can register as any shelter.** Fine while you are personally
onboarding one partner. Not fine beyond that.

**4. You need a published privacy policy.** The app collects names, phone
numbers, addresses and ID numbers. There is a short in-app notice on the enquiry
form and consent is recorded, but POPIA expects a full policy and a registered
Information Officer — registration is a free form on the Information Regulator's
site.

**5. One shared record per data type.** If two people save at the same instant,
one change can be lost. Not an issue for one or two shelters. It is at ten.

---

## Running cost

| | |
|---|---|
| Netlify hosting | Free |
| Supabase | Free to 500MB |
| Domain | Already yours |
| Anthropic API | ~R2–R5 per 100 Ask Levi sessions |

Under R200 a month until you have real traffic.

---

## Updating the site later

```bash
git add .
git commit -m "what changed"
git push
```

Netlify rebuilds and redeploys automatically within a minute or two.

---

## If something breaks

**Site builds but is blank** — open the browser console (F12). Usually a missing
environment variable.

**Ask Levi says it could not load** — `ANTHROPIC_API_KEY` is missing or wrong.
Check **Netlify → Functions → levi** for the log.

**Listings do not persist** — the footer will say no database is configured.
Check both `VITE_` variables are set, then redeploy with cache cleared.

**Domain not resolving** — DNS propagation, or a leftover conflicting record at
domains.co.za.

---

## Two decisions worth keeping

**Matching is rule-based, not AI.** `scoreAnimal` in `src/App.jsx` is about
forty lines. Same input always gives the same result, it costs nothing, and any
score can be explained to a shelter. Do not move it into the model.

**Every animal shows why it does not fit, not only why it does.** The cautions
in the fit readout are the product, not a flaw to polish away.
