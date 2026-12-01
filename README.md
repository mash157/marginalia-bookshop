









<div align="center"> <h1>Marginalia</h1> <p><strong>An independent bookshop experience, brought to life on the web.</strong></p> <p>A richly interactive storefront inspired by the quiet charm of a thoughtfully curated bookshop.</p> <p> <img src="https://img.shields.io/badge/Next.js-16-000000?style=for-the-badge&logo=nextdotjs&logoColor=white" alt="Next.js 16" /> <img src="https://img.shields.io/badge/React-19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React 19" /> <img src="https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" /> <img src="https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS 4" /> </p> <p> <img src="https://img.shields.io/badge/Stripe-Checkout-635BFF?style=for-the-badge&logo=stripe&logoColor=white" alt="Stripe Checkout" /> <img src="https://img.shields.io/badge/Motion-Scroll--Driven-7C3AED?style=for-the-badge" alt="Scroll-driven motion" /> <img src="https://img.shields.io/badge/3D-CSS_Transforms-5B6B73?style=for-the-badge" alt="CSS 3D transforms" /> <img src="https://img.shields.io/badge/Fonts-Newsreader_%2B_Inter-8A6B50?style=for-the-badge" alt="Newsreader and Inter fonts" /> </p> </div>
The experience
Marginalia is a responsive, editorial-style bookshop concept designed to make browsing feel tactile and unhurried. The interface combines a warm illustrated environment, carefully presented book covers, dimensional interactions, and a Stripe-hosted checkout flow.

Full website walkthrough
Video title: Marginalia — The Independent Bookshop Experience | Full Website Walkthrough (1:21)


<!-- After uploading the MP4 with GitHub's Markdown editor, replace this comment with the generated GitHub user-attachments video URL. Keep the URL in its own paragraph so GitHub can render the player. -->

Highlights
Immersive book-arc hero — a curved 3D arrangement of books set against the illustrated reading room, with arrow, keyboard, pointer-drag, horizontal-wheel, and timeline navigation.
Shelf-by-shelf browsing — Fiction and For quiet evenings shelves with staggered entrances, hover lift/pull-out interactions, book details, and a first-line reader.
Bookseller’s pick — a sticky, scroll-controlled book presentation that turns from spine to front cover and then to the back, accompanied by a progressively revealed note.
New on the table — a responsive book collection with scroll reveals, format selection, first-line previews, and add-to-bag actions.
A closer look — an interactive reader with a hinged cover and book details.
Shopping bag — a local bag drawer, edition/format selection, quantity controls, and animated add-to-bag feedback.
Stripe Checkout — server-created hosted Checkout Sessions with product and price validation against the local catalogue.
Verified checkout return — the success page checks the Checkout Session with Stripe before showing a confirmed payment state and clearing the local bag.
Signed webhook endpoint — validates Stripe signatures against the raw request body and acknowledges Checkout completion, delayed-payment, and expiration events.
Shop visit and editorial footer — illustrated shopfront reveal, newsletter demo feedback, navigation, and an oversized animated wordmark.
Technology
Area	Tools and implementation
Framework	Next.js 16 App Router
UI	React 19, TypeScript 5
Styling	Tailwind CSS 4, custom CSS
3D presentation	CSS 3D transforms, perspective, layered book faces
Scroll and motion	Native IntersectionObserver, requestAnimationFrame, scroll progress, and CSS transitions/keyframes
Payments	Stripe Node SDK and Stripe-hosted Checkout Sessions
Webhook security	Stripe webhook signature verification against the raw request body
Typography	Newsreader and Inter via next/font/google
Animation implementation: the current project uses custom CSS and native browser APIs for its scroll-driven effects. GSAP / ScrollTrigger is not currently a project dependency, so it is intentionally not listed as part of the stack.

Getting started
Requirements
Node.js 20.9 or later (Node.js 22 is recommended)
npm
A Stripe account for checkout testing
Stripe CLI for local webhook forwarding
1. Install dependencies
npm install
2. Configure environment variables
Copy the example environment file:

# macOS / Linux
cp .env.example .env.local

# Windows PowerShell
Copy-Item .env.example .env.local
Add your Stripe test-mode values to .env.local:

STRIPE_SECRET_KEY=sk_test_your_test_secret_key
STRIPE_WEBHOOK_SECRET=whsec_your_webhook_signing_secret
NEXT_PUBLIC_SITE_URL=http://localhost:3000
Keep .env.local private. Never commit Stripe secret keys or put them in a NEXT_PUBLIC_ variable.

3. Start the development server
npm run dev
Open http://localhost:3000.

4. Forward Stripe webhooks locally
In a second terminal, run:

stripe listen --events checkout.session.completed,checkout.session.async_payment_succeeded,checkout.session.async_payment_failed,checkout.session.expired --forward-to http://localhost:3000/api/webhooks/stripe
Copy the fresh whsec_... value printed by Stripe CLI into .env.local as STRIPE_WEBHOOK_SECRET, then restart the Next.js development server.

For a card test payment, use Stripe's standard test card 4242 4242 4242 4242, a future expiry date, and any CVC. Test-mode payments do not move real money.

5. Production build
npm run lint
npm run build
npm start
Set NEXT_PUBLIC_SITE_URL to your deployed site URL when configuring a hosted environment. Configure a Stripe webhook endpoint for that environment and use its corresponding signing secret.

Project structure
src/
├── app/
│   ├── api/
│   │   ├── checkout/route.ts
│   │   └── webhooks/stripe/route.ts
│   ├── checkout/
│   │   ├── cancel/page.tsx
│   │   └── success/page.tsx
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── ArcHero.tsx
│   ├── Bag.tsx
│   ├── BooksellerPick.tsx
│   ├── CheckoutSuccess.tsx
│   ├── Footer.tsx
│   ├── GenreShelves.tsx
│   ├── Header.tsx
│   ├── Motion.tsx
│   ├── NewOnTable.tsx
│   ├── Reader.tsx
│   ├── Skip.tsx
│   └── Visit.tsx
├── data/
│   ├── books.ts
│   └── site.ts
└── lib/
    ├── asset.ts
    ├── cart.ts
    └── marginalia.ts

public/
└── images/               # Local book covers, backs, reading room and shopfront artwork
Payment-flow notes
The bag is stored locally in the browser; there is no application database in this version.
The checkout route validates requested book variants and calculates prices from the server-side catalogue rather than trusting browser-submitted prices.
The success page retrieves the Checkout Session from Stripe and confirms payment_status=paid before showing success.
The webhook verifies Stripe's signature and logs relevant event information. It does not currently save orders, implement a persistent order history, or trigger fulfilment.
Before accepting live orders, add durable order storage, idempotent event processing, shipping/fulfilment workflows, and appropriate operational monitoring.
Notes on assets
The book covers, back covers, reading-room illustration, and shopfront artwork are stored locally in public/images. Ensure you have the necessary rights or permission for all artwork, fonts, and reference assets before using the project in a public or commercial deployment.

##Developed by
@mash157❤️ follow me for more nextjs animations and projects
---

<div align="center"> <strong>Made for readers, book lovers, and the joy of getting lost in a good story.</strong> <br /> <sub>Marginalia · An independent bookshop concept</sub> </div>




