# Kerala, at its own pace

## A connected guide — December 2026

The collections used to stand apart: a place could not be kept or added to a trip, search covered one collection at a time, and there was no shared map. This release joins them without changing existing addresses or the visual style.

- **Food:** 156 dishes instead of 60, a Region filter, clearer course names and related dishes that vary from page to page. Existing filter links still work.
- **Save and plan:** places can be kept on the device without an account at `/saved`. A confirmed place can be added to the current trip from its page. It joins an existing day at the nearest planning base or adds a new day at the end; notes, budgets and earlier edits are kept, and the 21-day and 10-activity limits are explained when reached.
- **Search:** one search across places, dishes, experiences, festivals, stays and stories, opened from the menu, `/` or `Ctrl+K`. The index loads only when search is first opened.
- **Map:** `/map` shows the 269 destinations with confirmed coordinates. Places without a confirmed pin are left out and counted. Destination pages list the three nearest confirmed places in a straight line.
- **This month:** the home page lists festivals usually held in the current month, in Kerala time, and opens the current season.
- **Search engines and sharing:** a sitemap, robots rules, and a distinct title, description and preview image on every page. The nine unverified places and `/saved` are kept out of search results.
- **Removed:** the unlinked `/admin` page, the unused Leaflet component, `jspdf`, `html2canvas` and an unused 8.3 MB icon.

`npm run test:seo` checks the sitemap, titles, previews and every search result address. `test:planner` now covers adding a place to a trip, and `test:catalog-details` checks for duplicate dishes, shared photographs and vegetarian entries that list meat, fish or egg.

## Complete local catalogue guides — 29 October 2026

The 281 destination, 60 dish and 14 experience detail pages now share the guide system with explicit section links, metadata, local related-card navigation, photographic attribution and references. Known routes are generated at build time; unknown slugs return real HTTP 404 responses. Food and experience collection cards render in the initial server response, and all collection cards retain their existing local URLs.

All fourteen experience introductions have been rewritten as original, source-reviewed planning guides. Each has a suggested approach to the day, provider questions, practical notes and related places. The public data no longer promises a Kolukkumalai trail as part of every Munnar walk, guaranteed elephants, a fixed boat-race Saturday, particular package meals/transfers, or Ayurveda treatment outcomes. Festival-related experiences link to the corresponding local festival guide. The Nehru Trophy reference now uses the district administration, avoiding a certificate-chain failure observed when fetching the organiser’s older host.

All sixty dishes have individual kitchen notes about preparation, texture, serving and variations; the pages distinguish a preparation outline from a measured recipe. Ingredients, methods and serving information remain on the page. Related dishes and regional destination links are local. Unconfirmed named-restaurant recommendations are replaced by guidance on finding a kitchen and checking the actual menu. Source labels distinguish exact recipes, related preparations, dining-directory references and culinary background. The legacy Idiyappam and Sukhiyan URLs remain intact while their notes clarify the dishes actually described. Unsupported digestion claims were removed from the public food copy.

Destination pages expose their background and identity references rather than requiring an external handoff for basic information. Photographic-identity records and district background are not represented as independent validation of every inherited historical description. All nine unverified entries retain their warning, labelled context photograph, archived-description disclosure and withheld directions/map pin. Related destination cards now pass their subject keys to the shared Photo component, preserving context labels. Missing entrance information uses a general explanation rather than incorrectly referring to every location as a farm.

Discovery’s “Discover more” control now stores expansion in the URL. Opening a card beyond the first eighteen and using Back restores the expanded results. Filter/search/order changes clear that expansion. Filter controls also have concise accessible names independent of their option text.

### Verification for this pass

- Production build generates 390 static pages, including all 355 catalogue details, and passes lint and TypeScript validation. Editorial, planner, photo-coverage and festival/stay guide checks pass.
- `npm run test:catalog-details -- --http` passes all 355 guides, all 14 expanded district collections, all 60 food cards and all 14 experience cards, section anchors, related local links, source sections, context notices and unknown-slug 404 checks. Report: `.qa/catalog-details-http.json`.
- The full HTTP sweep passes 488 pages/shortcuts, 32 frontend assets, 348 internal link paths and 1,033 image requests. All 348 displayed files separately pass optimized delivery at 640 and 1920 px: 696 requests. Reports: `.qa/site-check.json` and `.qa/complete-photo-delivery.json`.
- Browser checks pass all 355 details at both 390 and 1440 px, plus nine representative long-title, culinary, experience and unverified/context pages at each of 768 and 1280 px: 728 layouts. No overflow, remaining failed/pending visible photographs, missing context labels, unverified map controls, broken section anchors or external related-card handoffs remain. Five cold image decodes were rechecked to completion. Report: `.qa/catalog-details-browser.json`.
- Nineteen interaction checks cover all sixty food cards through expansion, district selection, opening later cards, Back restoring expansion and filters, mobile dietary filtering/search, and galleries on each detail template at phone and desktop widths. Loaded images use contain-fit; Escape closes the lightbox and returns focus. Report: `.qa/catalog-detail-flows.json`.
- The external primary-reference audit reaches 104 of 105 unique references after correcting the organiser-host issue and allowing PDF responses without downloading entire documents. One optional OpenStreetMap identity URL returns HTTP 429 during automated retrieval. This is recorded as an external rate limit, not reported as a successful verification. Public content does not fetch these references at runtime. Report: `.qa/catalog-source-links.json`.

## On-site festival and stay guides — 29 October 2026

Festival and accommodation cards now open local detail pages, replacing their former external handoffs. Fifteen festival guides and five stay guides use the existing editorial detail system with section navigation, practical facts, attributed photographs, related destinations and dated primary references. Source links are explicitly labelled and open separately; they are not the card's destination.

Festival guides explain traditions, venues, highlights, seasonal windows, travel and respectful visiting. Current source research corrected Nishagandhi's published 2026 programme to 13–20 February, Parumala to late October–early November, and Arattu's two annual seasons. Month filters support multi-month and cross-year seasons. The Nehru Trophy experience no longer promises a fixed second Saturday in August. Published past programmes are clearly archived rather than presented as upcoming events.

Property guides explain room categories, dining, facilities, access and questions to resolve before booking. Wayanad Wild retains its old URL but is identified as the CGH Earth resort near Lakkidi. Property views and private pools are limited to the named categories. Prices and availability are not fabricated or presented as live. Source summaries are original paraphrases, reviewed on 29 October 2026; these pages do not require an external content API at runtime.

The two collection routes render their cards in the server response. Known detail pages are statically generated, and unknown festival/property slugs return HTTP 404. Context-only photographs remain labelled in heroes, galleries and lightboxes. No unverified location warning or withheld map pin was removed.

Production build, lint and type checks pass. `npm run test:guides -- --http` verifies all 20 guides, their local card links, primary references, month matching, related-place routes and unknown-slug handling. The full HTTP sweep passes 488 pages/shortcuts, 32 frontend assets, 306 internal link paths and 1,033 image requests without failures. Browser checks cover all 20 new detail pages at 390/768/1280/1440 px (80 layouts), with no overflow, failed visible images, placeholders or missing context notices. Mobile month filtering, detail/Back state, local stay navigation, mobile/desktop gallery loading, Escape and focus restoration also pass. Reports: `.qa/local-guides-http.json`, `.qa/local-guides-browser.json`, `.qa/local-guide-interactions.json` and `.qa/site-check.json`.

## District-first destinations — 29 October 2026

`/destinations` now opens a 14-district collection of square-edged photographic tiles, with live destination counts derived from the corrected catalogue. Selecting a tile opens `/destinations?district=<slug>` with that district's heading and places. An “All districts” link returns to the chooser. Existing landscape and search shortcuts retain their filtered result views. Invalid district values return the chooser with a clear notice.

The grid uses four columns on desktop, three on tablets, and two on phones with a wider first tile for the capital's longer name. Keyboard links, visible focus, accurate image captions and reduced-motion preferences are retained. Clearing search/landscape filters stays within the selected district; browser Back restores district and search state after a detail visit.

Production build, lint/type checks, editorial and photo-coverage checks pass. Browser checks verify all 14 district images at 390/768/1280/1440 px, all 14 selected result sets at mobile/desktop widths, keyboard selection, search/detail/Back, district-preserving empty-search reset, the backwaters shortcut, and invalid district handling. No overflow, missing images or incorrect result sets were found. Evidence: `.qa/district-index-layouts.json`, `.qa/district-results-checks.json`, `.qa/district-journey-checks.json`, `.qa/district-extra-checks.json`; previews: `.qa/district-first-desktop.png` and `.qa/district-first-mobile.png`.

## Current delivery — 28 October 2026

The public guide uses a shared editorial system: warm paper, forest, charcoal and brass; Cormorant Garamond and Inter; a vector wordmark; photographic chapters; fine rules; and native scrolling. Existing public route paths are retained.

### Homepage and discovery

- Official Kerala Tourism Athirappilly and Human by Nature films replace the unrelated Pexels footage. Both remain hosted by their publisher on YouTube. Desktop requests muted playback when allowed; phone and reduced-motion visitors start with a poster and choose playback. The player exposes play/pause, sound controls, and the official source link.
- Landscape chapters, the actual Kerala geographic outline with fourteen projected district pins, district previews, seasonal tabs, three journey handoffs, food, and three original editorial stories.
- Grouped navigation; native dialog mobile menu, filters, and gallery; Escape and restored focus; URL-backed discovery state, search, sorting, reset, and clear empty results.
- Destination, experience, food, and journal detail layouts, practical information, related places, and deferred OpenStreetMap embeds.
- Long names wrap inside constrained grid tracks. The district selector and preview no longer widen the phone layout.

### The journey notebook

- 1–21 days, sixteen real planning bases, ordered stops, interests, pace, travellers, and car/public transport choices. Three homepage journeys open editable seeds.
- Exact day counts; editable daily bases, activities, and notes; custom activities; day ordering; an explanation when there are more stops than days.
- Date input responds to native input/change events and immediately updates the notebook, forecast matching, and calendar without rebuilding or losing day edits. Arbitrary 2026–2035 picker limits were removed.
- Browser autosave, eight named saved trips, compact share links, validated JSON import/export, browser print/PDF, and all-day RFC 5545 calendar export. Oversized shared trips fall back to JSON transfer.
- Calendar downloads use an attached anchor for browser compatibility. Exports contain stable trip-specific UIDs, exclusive end dates, escaped text, UTF-8, CRLF, and folded content lines.
- Budgets calculate the visitor’s own quotes, rooms, nights, food, group transport, activities, and per-person subtotals. They do not claim to be live prices.
- Place references point to tourism offices or operators. The bounded `/api/travel` endpoint retrieves OSRM/OpenStreetMap driving estimates and Open-Meteo forecasts. It rejects arbitrary locations/endpoints and returns clear provider-failure states. Forecast retrieval times are explicitly displayed in Asia/Kolkata. Road estimates have no live traffic/closures; public transport schedules are not supplied.

### Real imagery and sources

- The public render uses local, attributed Commons, photographer-published CC, government-policy and publisher royalty-free media rather than inherited unrelated stock URLs. The attribution archive contains 355 local files; 348 distinct photographs are used across the displayed listings. Sources, creators, reuse terms, references and resizing/cropping are recorded in `public/media/manifest.json` and `/credits`; detail pages expose source/licence links beside their image captions.
- Known mismatches were rejected, including foreign landmarks, different dishes, regional variants, and scenery presented as a specific hotel. Food galleries no longer mix different dishes. Since the 29 October coverage pass, unresolved subjects show user-approved, explicitly labelled area/venue context; these are kept separate from exact photographs and have no misleading attraction-gallery buttons.
- A shared `Photo` component safely handles missing, empty, or failed image sources. This fixed detail-page crashes after unverified images were removed.
- The first homepage journey now uses an Alappuzha photograph, matching its actual route. An inherited article about a Philippines shopping mall was replaced with a sourced S. M. Street guide; its old URL redirects to the correction. The source is DTPC Kozhikode: https://www.dtpckozhikode.com/destination/mittayitheruvu-sm-street.
- Every public listing is now illustrated: 465 listings have 440 subject photographs and 25 clearly labelled area/venue/activity contexts. All 281 destination pages have a displayed image; 13 of these are explicitly contextual. Nine unverified identities retain their warnings and withheld pins. All 60 foods have reviewed photographs. Property photos identify the actual property, with two missing property subjects represented only by named area context. Do not describe contextual imagery as an exact attraction/property photograph or the whole archive as independently fact-checked in every detail.
- Sharp is installed for production image optimization. The fallback processor timed out on several cold, large variants; the native processor resolved those failures. The gallery requests its selected full-size photograph eagerly when the lightbox opens, while ordinary offscreen images remain lazy-loaded.
- The follow-up review of all 18 outstanding locations confirms nine destinations and marks nine attraction identities as unverified, retaining their names and URLs as requested. Unverified collection cards/detail pages display the status; precise pins and directions are withheld, and original descriptions remain in a labelled archive disclosure. New photographs resolve Kappil near Bekal, Aralam Farm nursery, Vallikkunnu Beach (archive survey) and Charalkunnu (annotated archive view). Evidence and map precision are recorded in `src/data/destination-locations.ts`.
- The reviewed additions include local descriptive alt text, crop positions and contextual captions for archive views or approach photographs. District corrections place Thattekkad in Ernakulam and Beypore in Kozhikode; the southern Kappil is labelled Varkala, Anjarakkandy's spelling is corrected, and Kava is described as a reservoir viewpoint. Route paths are preserved.
- Curated planning facts were checked on 26 October 2026. Unsupported prices and numerical confidence scores were removed. The 29 October guide pass replaces external event/property card handoffs with detailed on-site guides, dated source references and clear annual-programme/current-quote notes.
- The boundary is geoBoundaries gbOpen India ADM1 / DataMeet, CC BY 2.5 India, representing the source’s 2011 state boundary. `public/maps/kerala.geojson` is checked in; `node scripts/build-kerala-map.cjs` regenerates its SVG projection. Sources and adaptations are linked on `/credits#kerala-map`.

## Verification

- Production build succeeds, including lint and TypeScript validation. Standalone lint has no warnings or errors. The current build reports approximately 145 kB homepage and 127 kB planner first-load JavaScript.
- Editorial checks pass for routes, journey handoffs, slugs, district references, geographic boundary detail, and pin positions.
- Planner checks pass for 1–21 days, input validation, year/leap-day rollover, budgets, serialization/import schema, calendar escaping and folding, base links, and media references.
- Travel API tests cover invalid input, no arbitrary endpoints, provider errors, missing road routes, and forecast/road response handling.
- The production HTTP sweep on `http://localhost:3000` renders all 440 catalog routes plus 28 URL-backed discovery/planner shortcuts, validates 30 JavaScript/CSS assets and internal paths, and fetches 521 image/optimized-image requests with **zero failures**. Unknown detail slugs produce the not-found state; the legacy `/foods` and corrected archive redirects work. Report: `.qa/site-check.json`.
- After the earlier destination photo additions, the sweep checked 468 pages/shortcuts, 30 frontend assets, 81 internal paths and **906 image requests**, with zero failures. The dedicated provenance and delivery test checked **258 distinct destination covers at 640 px and 1920 px: 516 successful responses**. All 314 attribution files in that pass decoded. The current reports are described in the final photo pass below.
- The photo pass includes 54 browser layout checks across 390, 768, 1280 and 1440 px, covering every public collection template, new portrait/waterfall/landscape images, archive/context captions, district corrections and missing-photo states. No horizontal overflow, failed visible images, or route error screens were found. Report: `.qa/destination-browser.json`.
- The follow-up adds 48 browser layout checks at 390, 768, 1280 and 1440 px across all 18 location reviews, plus search/Back and credited gallery checks. No overflow, failed visible images, route errors or unverified map pins were found. Reports: `.qa/location-photo-browser.json`, `.qa/location-search-checks.json` and `.qa/location-gallery-checks.json`.
- Newly added portrait photography was checked inside the lightbox at desktop and phone widths: it loads, fits without cropping, closes with Escape and returns focus to its gallery button. Report: `.qa/destination-gallery.json`.
- The user's backwaters tab retained development scripts after the server changed to a production build. A document reload restored all 22 results. The error page now offers a document reload and a native home link, so recovery also fetches current scripts instead of reusing the failed client. Desktop and phone browser checks on the actual localhost origin cover the homepage shortcut, all 22 results, detail navigation, district filtering, and browser Back. Screenshots: `.qa/backwaters-desktop-fixed.png` and `.qa/backwaters-mobile-fixed.png`.
- Responsive browser checks cover each public page template, all collection pages, utility pages, legacy admin, redirects, not-found, long names, and missing-photo states at 390 px and 1440 px. Representative homepage, planner, discovery, food, and long-title checks also cover 768 px and 1280 px. Final measured document widths fit their client viewports. This is browser viewport testing, not a claim of physical iOS/Android device testing.
- Both official films were observed playing with advancing media time at desktop and phone widths in the production build. Mobile poster-first behavior, film switching, pause, and sound controls were checked.
- The native date field, calendar download, custom activities, autosave/reload, JSON download/import, sharing, budget arithmetic, impossible-route feedback, menu/filter Escape/focus restoration, gallery arrows/Escape, map keyboard selection, and seasonal tabs were exercised in the browser.
- Downloaded calendars were inspected from disk: a three-day trip across 30 December–1 January and a seven-day trip across 28 December–3 January. Both have the correct exclusive end date; the seven-day export retains a custom activity. Copies: `.qa/calendar-export-verified.ics` and `.qa/calendar-export-production.ics`.
- The final localhost browser regression records 18 representative pages at each of 390, 1280, and 1440 px, without overflow, loaded-image failures, or route error screens. The backwaters flow and both official films were separately exercised at desktop and phone widths. Report: `.qa/localhost-final.json`. A further actual localhost calendar download spans 30 December–1 January with the correct exclusive end date; the prior draft date was restored after testing. Copy: `.qa/calendar-export-localhost-final.ics`.
- The legacy admin’s server/client number-format mismatch was fixed by specifying `en-IN`; its analytics remain explicitly labelled sample data.

## Practical limits

- No deployment, push, booking backend, or AI service was added. The legacy admin is a demonstration, not a production CMS.
- Navigation retains four language choices; new editorial text remains English and declares that language for assistive technology.
- Video playback depends on YouTube availability and browser policies; a source link is available if playback fails. Road/weather services can be unavailable and never substitute fabricated data.
- Current production Lighthouse targets have not been re-established. The earlier local field-guide audit reported performance 78, accessibility 100, SEO 100, LCP 5.3 s, and CLS 0; those are historical results from before the new local-media/video/planner changes, with antivirus injection affecting the local browser. Repeat a hosted performance audit before claiming the original performance target is met.

QA screenshots and reports are in ignored `.qa/`. The checked-in `scripts/check-site.cjs`, `scripts/check-planner.cjs`, `scripts/check-travel-api.cjs`, and `scripts/check-editorial.cjs` make the data and HTTP checks repeatable.

## Food and final-place photo pass — 28 October 2026

- Added Alumkadavu's village waterfront from Kerala Tourism's explicitly labelled royalty-free collection, item 888. Its caption distinguishes the waterfront from a working boatyard. The other four confirmed photo gaps remain explicit; no bridge, plant macro or general forest view was passed off as the missing attraction.
- Reviewed all 60 dishes. Added 33 missing images, replaced the egg-curry image on the vegetarian Idiyappam page, and paired Appam with a source-identified vegetable stew. Creator, source, subject evidence, contextual captions and licence remain attached to each selected file in `scripts/food-photos.json`.
- Build, lint, TypeScript, editorial and planner checks pass. All 350 attributed files decode; optimized delivery at 640/1920 px passes for 259 destination covers and all 60 food covers (638 requests). The full HTTP sweep passes 468 routes/shortcuts, 30 frontend assets, 81 internal paths and 1,010 image requests without failures. Report: `.qa/site-check.json`.
- Browser checks cover all 60 dishes, all 18 location-review pages and both relevant collections at 390 and 1440 px, plus eight representative pages at 768/1280 px: 176 layouts. Correct image sources, decoded images, fitting widths, retained unverified notices and withheld pins were verified. Cold image decodes were rechecked to completion.
- Eight galleries at phone/desktop widths pass 16 checks for decoded images, contain-fit, arrows, Escape and restored focus. Reports: `.qa/food-destination-responsive.json`, `.qa/food-gallery-checks.json`, `.qa/food-images.json`, and `.qa/destination-images.json`. The earlier QA entries above describe previous passes.

The follow-up also replaces unsupported visitor copy for the nine documented locations. This corrects the southern Kappil sandbar/swimming description on the Kasaragod page, the nonexistent Pathanamthitta railway-station reference on Charalkunnu, unsupported Elathur kayak services, and unverified Lions Park fountain shows. Transport references now use confirmed place names and avoid unsupported exact distances.

## Complete photo coverage — 29 October 2026

Every public listing now has a real photo. The user approved named area-context photography for unresolved subjects; this is visibly labelled and retained separately from exact subject photos. New source-reviewed images cover Nishagandhi, the Nehru Trophy and Aranmula races, Kumarakom Lake Resort, Tea County and a Kerala Ayurveda retreat context. Missing stories reuse matching named-subject images. Silent Valley's erroneous Tamil Nadu image is replaced by an identified Kerala forest view, and Thoovanam/Kozhippara district classifications are corrected against Kerala Tourism.

The complete audit passes 465 listings, with 25 explicit contexts and no absent display photos. Production build and lint/type/editorial/planner checks pass. All 355 attributed files decode; 348 displayed files pass 696 responsive optimizer requests. The HTTP sweep passes 468 pages/shortcuts and 1,016 image requests. The browser pass checks 926 layouts with no remaining route errors, failed/pending visible photos, placeholders, missing context notices, guessed unverified pins or horizontal overflow. The pass also fixes long URLs and place-name headings in mobile stories. Gallery fitting, Escape and restored focus pass on mobile/desktop. See `PHOTO_REVIEW.md` for the current coverage and evidence limits.
