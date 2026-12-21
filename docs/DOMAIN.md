# Moving the portfolio to didapatria.com

Do the steps in order. Only the owner can do them. Nothing here touches `mrt3d.didapatria.com`.

**Leave these Cloudflare records alone:** everything whose name is `mrt3d` or ends in `.mrt3d` (the apps, `send.mrt3d`, `resend._domainkey.mrt3d`, `_dmarc.mrt3d`). Do not add a wildcard (`*`) record, and do not change the nameservers.

## 1. Vercel: add the domains

1. Open the portfolio project → **Settings → Domains** → **Add Existing**.
2. Add `didapatria.com`. If Vercel offers to redirect it to `www`, choose the opposite: `didapatria.com` is the main address.
3. Add `www.didapatria.com` with **Redirect to** `didapatria.com`, status **308**.
4. Vercel now shows the record that each domain needs. Keep the page open.

## 2. Cloudflare: add two records

`didapatria.com` → **DNS → Records → Add record**. Proxy status **DNS only** (grey cloud), TTL Auto.

| Type | Name | Content |
|---|---|---|
| A | `@` | the IPv4 address that Vercel shows. If it shows none: `76.76.21.21` |
| CNAME | `www` | the target that Vercel shows, like `<id>.vercel-dns-017.com`. If it shows none: `cname.vercel-dns.com` |

- Vercel gives each project its own CNAME target, so the page wins over this table. The two fallback values are Vercel's general ones.
- If Vercel also asks for a TXT record named `_vercel`, add it exactly as shown.
- No AAAA record. The proxy stays off, because Vercel makes the certificates itself.

## 3. Wait for the certificate

In Vercel, both domains must say **Valid Configuration**. This usually takes minutes. Then check:

```bash
dig +short didapatria.com
curl -sI https://didapatria.com | head -1          # HTTP/2 200
curl -sI https://www.didapatria.com | grep -i -E "^HTTP|^location"   # 308, https://didapatria.com/
```

## 4. Merge the pull request

Merge `feat/didapatria-com` when step 3 is right. It changes the canonical links, sitemap, robots, Open Graph, structured data and `llms.txt`. Then check:

```bash
curl -s https://didapatria.com | grep -o '<link rel="canonical"[^>]*>'
curl -s https://didapatria.com/robots.txt https://didapatria.com/sitemap.xml
```

## 5. Redirect the old address

Vercel → **Settings → Domains** → `didapatria.vercel.app` → **Edit** → **Redirect to** `didapatria.com`, **308**. Do this after step 4, so that no page points back at the old address.

```bash
curl -sI https://didapatria.vercel.app/projects/mrt3d-sim | grep -i -E "^HTTP|^location"   # 308, same path on didapatria.com
```

## 6. Check that MRT3D Sim still works

```bash
dig +short mrt3d.didapatria.com                    # unchanged
curl -sI https://mrt3d.didapatria.com | head -1    # HTTP/2 200
```

Sign in once at `https://dash.mrt3d.didapatria.com`.

## 7. Search and profiles

1. Google Search Console: add the property `https://didapatria.com/`. The verification tag on the site stays the same if it is the same Google account. Submit `https://didapatria.com/sitemap.xml`.
2. In the old property (`https://didapatria.vercel.app/`): **Settings → Change of address** → the new one.
3. GitHub: the website field of the profile, and the homepage of the `portfolio` repo (About → gear).
4. LinkedIn and the CV.

## Undo

Remove the redirect of step 5, revert the merge, and delete the two records of step 2.

## Cookies

The sign-in cookies of MRT3D Sim do not reach this site. The access cookie is set for `mrt3d.didapatria.com`, not for `.didapatria.com`, and the others have the `__Host-` prefix, which ties them to one host. This site sets no cookies. Never set one here with `Domain=didapatria.com`: a browser would send it to every MRT3D Sim app too.
