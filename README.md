# Jomy & Merin — wedding invitation

A mobile-first invitation for Sunday, 3 January 2027.

The link opens on **Jomy & Merin** and an Enter button. Enter starts a short wedding film and quiet background music, then shows the invitation. Guests can pause the music from the round button, and they can download a digital card to save and forward.

The film and music are free clips from [Mixkit](https://mixkit.co/license/) (wedding rings, flowers, and a table, plus “Wedding Harp” by Francisco Alvear). They are atmosphere, not footage of Jomy and Merin. Replace `media/rings.mp4`, `media/flowers.mp4`, `media/table.mp4`, and `media/music.mp3` if you want your own.

The page is already the finished site. GitHub Pages serves these files directly, so there is no build step.

## Publish on GitHub Pages

1. Create a **public** repository on GitHub (for example `wedding`).
2. Upload every file in this folder, including `fonts`, `index.html`, and `.nojekyll`. The easiest way is: on the repository page, **Add file → Upload files**, then commit.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
5. Set **Branch** to `main` and **Folder** to `/ (root)`. Save.
6. Wait a minute. The site will be at `https://USERNAME.github.io/wedding/`.

From a terminal, the same upload looks like this (replace the repository address):

```bash
git init
git add .
git commit -m "Add the wedding invitation site"
git branch -M main
git remote add origin https://github.com/USERNAME/wedding.git
git push -u origin main
```

## Point a domain at the site

1. In **Settings → Pages**, enter the domain (for example `jomyandmerin.com`) under **Custom domain** and save. GitHub adds a `CNAME` file.
2. At the place you bought the domain, add these DNS records.

For the root domain (`jomyandmerin.com`), four **A** records:

- `185.199.108.153`
- `185.199.109.153`
- `185.199.110.153`
- `185.199.111.153`

And four **AAAA** records:

- `2606:50c0:8000::153`
- `2606:50c0:8001::153`
- `2606:50c0:8002::153`
- `2606:50c0:8003::153`

For `www`, one **CNAME** record pointing to `USERNAME.github.io`.

3. DNS can take a few minutes or up to a day. When Pages shows the certificate as ready, turn on **Enforce HTTPS**.
4. In `index.html`, change the `og:image` address to your real link, for example `https://jomyandmerin.com/og.png`, so WhatsApp shows the invitation card. After you change it, refresh the preview at [Facebook Sharing Debugger](https://developers.facebook.com/tools/debug/).

If the domain uses Cloudflare, leave the records on **DNS only** (not proxied) until the certificate is issued.

Confirm the four GitHub Pages addresses in [GitHub’s custom domain guide](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site) if GitHub’s docs ever list different ones.

## Before you send the link

- Open **Get directions** on a phone. If Google’s pin is not exactly the church, paste the church’s own Maps share link into the directions button in `index.html`.
- The phone number on the page is visible to anyone with the link, which is what you want for guests.

## What’s on the page

- The invitation from Mr. George A. C. & Mrs. Jayamol George
- Ceremony at 10:30 AM, Mar Bahanan Orthodox Church, Vadayaparambu
- Reception at 12:00 PM in the parish hall
- A countdown, an “Add to calendar” file, WhatsApp sharing, and a call button for 9495671831
