# BLACK LABEL — Price List + Games (2026)

Static site for BLACK LABEL.

## Pages
- `index.html` — price list + **Lucky Wheel popup** on entry.
  - Free spin once per 24h per device/browser (localStorage + cookie), no ticket needed.
  - House-favored prize weights: mostly nothing, common ₪15 discount, rare bigger prizes.
  - Prizes: ₪15 discount · 5 Slots tickets (auto-credited) · חצי אצבע · ערכת עישון · ₪50 discount · **5 שקיות רפואי (jackpot)**.
  - Every win generates a unique signed win code (`BLW-...`) shown in the result and copied by “העתקת הפרס”.
- `slots.html` — separate **Slots** page. 3 reels, ticket = ₪5 = one spin, code redemption, ticket packages 1/5/10/20 shown for pricing. No online checkout — tickets are prepaid codes supplied by the owner.
- `verify.html` — **owner-only win-code checker** (not linked publicly): validates a win code, shows the prize/date, and marks it as redeemed in localStorage so the same code cannot be reused.

## Notes
- Price list: 12 products, 41 prices, every price has a “העתק” button that copies the exact product + quantity + price.
- No print/PDF, no contact links, no cart, no forms.
- Lucky wheel win codes are signed client-side (`win-codes.js`); used win codes are tracked in the owner browser's localStorage.
- Responsive from 320px phones to 1440px desktop.

Live: https://ezzp024.github.io/black-label/
Slots: https://ezzp024.github.io/black-label/slots.html
Verify (owner): https://ezzp024.github.io/black-label/verify.html
