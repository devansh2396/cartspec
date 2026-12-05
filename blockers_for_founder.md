# CartSpec (`cartspec`) — Founder Access & Next Gates

**Updated:** `2026-12-05T10:09:45Z` (`15:39 IST`)  
**Spend:** `$0.00` (`cartspec.vespori.com` subdomain on owned `vespori.com`)  
**Live Endpoints:** [`https://cartspec.vespori.com/`](https://cartspec.vespori.com/) · [`devansh2396/cartspec`](https://github.com/devansh2396/cartspec) (`prj_MPIv5jcLQrwwnlfhmPtyaeGLtUCO`, commit `bc94621`)

## Completed Autonomously
- ✅ Stage-0 IC Memo + Adversarial Red-Team (`ic_memo.md`, `red_team.md`)
- ✅ Deterministic Node.js CLI & Engine (`@shipcraftlabs/cartspec`, `6/6` unit tests passing)
- ✅ Isolated Next.js 15 Workbench deployed to Vercel (`cartspec-web`, commit `bc94621` `READY`)
- ✅ Cloudflare DNS-only `CNAME` `cartspec` -> `4ff1ecfae09d7fe1.vercel-dns-017.com` (`democi.vespori.com` & `@` untouched)
- ✅ Google Search Console (`futurewealth.ailab@gmail.com` -> `vespori.com`): `https://cartspec.vespori.com/sitemap.xml` submitted (`Status: Success`, `4` discovered pages)
- ✅ IndexNow bulk submission (`4` URLs `HTTP 202 Accepted`) + GitHub homepage & 6 discovery topics set
- ✅ **Paddle Live Checkout (`futurewealth.ailab@gmail.com`, `vendors.paddle.com`):**
  - `https://cartspec.vespori.com` submitted under **Website approval** (Status: **`In review`**; `craops.dev` & `democi.vespori.com` untouched)
  - Created `CartSpec Founding Pro` (`pro_01m92mj6rfv7w341tq7naexv9e`, Price `pri_01m92mk6yp9ey18kng060q3wwz` `$29/mo`, 14-day free trial)
  - Created `CartSpec Founding Scale` (`pro_01m92mkwfcam25t61kwcad17d2`, Price `pri_01m92mmq03nt663skb57tfnmcs` `$79/mo`, 14-day free trial)
  - Created Active Production Webhook destination `https://cartspec.vespori.com/api/webhooks/payments` (5 events) and wired `PAYMENT_WEBHOOK_SECRET`, `NEXT_PUBLIC_PADDLE_CLIENT_TOKEN`, `NEXT_PUBLIC_PADDLE_PRO_PRICE_ID`, `NEXT_PUBLIC_PADDLE_SCALE_PRICE_ID` on `cartspec-web` + live `Paddle.js` overlay checkout.
- ✅ **Shopify Partners & Dev Dashboard (`$0.00` spent, `futurewealth.ailab@gmail.com`):**
  - Verified `ShipCraft Labs` (Dev Dashboard ID `252415603`, Partner Org ID `5376751`)
  - Updated Organization Website (`https://cartspec.vespori.com`) & Support email (`hello@vespori.com`) cleanly on `admin.shopify.com/organization/252415603/settings/organization-details` (left tax/GST/PAN/payout & `$19` App Store fee untouched)
  - Created & released **`CartSpec` v1.0.0 (`Active`)** (`https://dev.shopify.com/dashboard/252415603/apps/456281980929`, App URL `https://cartspec.vespori.com`, Redirect `https://cartspec.vespori.com/api/shopify/callback`, Client ID `55d0e9b7a19f9c0e09499ea34073d921`)
  - Created free development store **`cartspec-dev.myshopify.com`** (`105035235693`, generated test data)
  - Stored `SHOPIFY_API_KEY` and `SHOPIFY_SCOPES` on Vercel `cartspec-web` (`prj_MPIv5jcLQrwwnlfhmPtyaeGLtUCO`).

## Exact Remaining Human-Only Actions
1. **Reveal Shopify App Client Secret (`30 sec`, `$0`):**
   - On the currently open browser tab (`Verify your account to continue` on `admin.shopify.com/challenges/user_verification`), enter your Shopify account password + complete email verification so Shopify loads `https://dev.shopify.com/dashboard/252415603/apps/456281980929/settings`. Tell me once verified (or paste the secret if preferred) and I will store `SHOPIFY_API_SECRET` encrypted on Vercel and implement the `/api/shopify/install` + `/api/shopify/callback` OAuth flow against `cartspec-dev.myshopify.com`.
2. **Optional Tax / Payout Details (Not Required Yet):**
   - Only needed before receiving Shopify App Store payouts or paying the one-time `$19` public Shopify App Store developer registration fee (which remains gated behind Stage-1/Stage-2 revenue traction & Tier-3 approval).
3. **Passive Wait (`~24–48h` Paddle Review):**
   - Wait for Paddle email approving `cartspec.vespori.com` from `In review` -> `Approved`.
