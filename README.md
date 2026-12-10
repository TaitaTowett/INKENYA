# INKENYA

**Repository description:** Plan your Kenya trip with personalized, budget-aware itineraries, destination discovery, accommodation ideas and downloadable brochures.

**GitHub Pages:** [https://taitatowett.github.io/INKENYA/](https://taitatowett.github.io/INKENYA/)

INKENYA is a travel planning web app for visitors to Kenya. It helps travelers explore destinations and accommodation options, then curate an itinerary around a budget, trip length, group size and interests.

## Features

- Curate trips across Kenya or within Nairobi using budget, days, traveler count and selected interests.
- Browse destination cards and filter destinations by landscape or Nairobi area.
- Review accommodation suggestions, nightly prices, safety and available services.
- View a generated itinerary with estimated costs and remaining or exceeded budget.
- Change display currency and download a trip brochure as a PDF.
- Browse curated experiences spanning wildlife, nature, culture, technology and health travel.

## Software Requirements Specification (SRS)

### 1. Purpose

This specification describes the functional and quality requirements for INKENYA, a browser-based trip planning and destination discovery application focused on travel in Kenya.

### 2. Scope

The application presents a curated catalogue of Kenyan destinations and stays. It creates a suggested itinerary from traveler inputs and provides estimated costs, currency display, and a downloadable brochure. The current release uses curated local data and is a planning aid; it does not make reservations or guarantee live availability or prices.

### 3. Users and operating environment

- **Travelers:** Explore destinations, compare suggested stays, and generate a trip plan.
- **Environment:** Current desktop and mobile browsers with JavaScript enabled and a network connection to load the hosted site and static assets.
- **Deployment:** Static website hosted using GitHub Pages.

### 4. Functional requirements

- **FR-01 Trip inputs:** The system shall let a traveler select Nairobi-only or all-Kenya planning, set a budget from KES 100,000 to KES 5,000,000, choose 1–21 days and 1–8 travelers, and toggle experience interests.
- **FR-02 Itinerary generation:** The system shall create a suggested itinerary from the selected inputs and show destinations, stays, duration and estimated costs.
- **FR-03 Re-curation:** The system shall allow a traveler to request another itinerary using the same trip inputs.
- **FR-04 Destination discovery:** The system shall display destinations and allow filtering by landscape and Nairobi location.
- **FR-05 Stay discovery:** The system shall display curated accommodation ideas with type, tier, nightly price and destination.
- **FR-06 Destination details:** The system shall show additional destination information when a traveler opens a destination card.
- **FR-07 Currency display:** The system shall display prices in a selectable supported currency (KES, USD, GBP, ZAR, CNY or EUR), using configured exchange rates.
- **FR-08 Brochure:** The system shall generate a downloadable PDF brochure for a curated itinerary.
- **FR-09 Responsive interface:** The system shall support trip planning and destination browsing on mobile and desktop viewport sizes.

### 5. Non-functional requirements

- **NFR-01 Usability:** Forms and interactive controls shall have labels or accessible names and provide clear selected states.
- **NFR-02 Performance:** The site shall serve pre-rendered static pages and optimized static assets through GitHub Pages.
- **NFR-03 Compatibility:** The site shall use modern browsers that support the deployed JavaScript and CSS features.
- **NFR-04 Security and privacy:** The static application shall not require account creation or collect traveler trip inputs on a server.
- **NFR-05 Availability:** Site availability depends on GitHub Pages and repository deployment configuration.

### 6. Data and constraints

Destination, accommodation, fees, services, safety ratings and experience descriptions are curated application data. Prices and availability are illustrative planning estimates and should be confirmed with providers before travel. Currency conversion uses configured rates; when live rate retrieval is unavailable, fallback rates are used. Static hosting does not provide server-side booking, user accounts or persistent trip storage.

### 7. Acceptance criteria

- A traveler can submit valid trip inputs and receive an itinerary with costs.
- A traveler can filter destination and accommodation listings and open destination details.
- The displayed currency can be changed, and the itinerary can be downloaded as a PDF.
- The deployed Pages site loads its scripts, styles, icons and images from its project-site URL.

## Run locally

Requires Node.js and pnpm.

```bash
pnpm install
pnpm dev
```

Open `http://localhost:3000`.

## Deploy

The GitHub Actions workflow in `.github/workflows/pages.yml` builds a static export and publishes it to GitHub Pages when changes are pushed to `main`.
