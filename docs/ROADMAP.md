# Mosaïque Web Roadmap

Last full verification against code and git history: 2026-09-17. Menus track verified locally: 2026-10-06.

This document is the source of truth for implementation status. The existence of a module in `src/content/home/` does not mean its section has been implemented.

## Completed

### Foundation

- **Implementation: complete.** Astro static site foundation, React integration, Tailwind token consumption, linting, type checking, and production build are configured.
- **Validation: complete for the current implemented surface.** Build, lint, typecheck, and diff-check have passed during completed phases.

### Design System

- **Implementation: complete for the current foundation.** Primitive and semantic color, typography, spacing, layout, z-index, and motion tokens exist in `src/styles/tokens/`.
- **Web Theme System V1 implemented.** The public Web surface now resolves `light` or `dark` before
  first paint from the scoped `mosaique-web-theme` preference with a
  `prefers-color-scheme` fallback. One Web-specific `data-web-theme` attribute controls semantic
  page, editorial, brand, text, border, control, Footer, and navigation roles without React state,
  hydration, or a theming dependency. Tree Link remains isolated on its existing attribute and
  storage contract, and the Web resolver is omitted from all localized Tree Link routes.
- **Theme distribution complete for current routes.** Light keeps Home Hero cinematic, Home
  Projects and FAQ ivory, Home Services/Process/Marquee/CTA green, About/Gallery/Event
  Detail/Contact ivory, Service Detail ivory, Service contact marquees green, and every Footer
  green. Dark maps structural regions and Footer to Black while retaining intentional image and
  lightbox treatments. Form controls, adaptive navigation contrast, and localized desktop/mobile
  theme toggles follow the same semantic contract without changing existing layouts or content.
- Standard textual CTAs now render through one `Button.tsx` primitive with two inverse capsule variants and one transform-based vertical fill interaction: transparent to light, and light to transparent. Hero, Services, Final CTA, the quote form, and venue-dialog actions preserve their existing destinations, handlers, data attributes, disabled behavior, and contextual sizing. CTA labels use the display family; icon-only and low-chrome controls preserve their established contracts.
- **Button glyph clipping fixed locally.** The filled label's `clip-path: inset(0)` previously clipped font ink outside its `line-height: 1` box. The shared `action-button.css` now gives only that masked layer a `0.25em` paint allowance with compensating negative margins, preserving button/text geometry, wrapping, typography, and transition duration/easing. Chromium before/after checks on venue-partnership and logistics CTAs passed at 320, 390, 430, 768, and 1280px in ES/EN/FR (30 cases): glyph pixels match an unclipped reference, with unchanged layout and no page overflow. Multiline P/p/Q/q/g/j/y, accents, both variants, hover/focus, hidden masks, and runtime reduced motion also passed. Native iOS Safari remains unverified. Scoped Prettier, build, lint, typecheck, and diff-check passed; no test script, dependency, commit, or push was added.
- **Theme-aware Service and Gallery button interactions refined locally.** Service Detail header CTAs now map the existing filled wipe to semantic page foreground/background roles, producing a Black default with an Ivory interaction in Light while retaining the inverse Dark treatment. Gallery category filters use the same adaptive roles so Dark interactions reveal Ivory instead of Black. Hover, focus-visible, and press reuse the existing wipe and keep the 1 px stroke and control geometry unchanged. Chromium checks passed for two Service routes and Gallery in both themes, reduced motion, and 390, 430, 768, 1024, 1280, and 1600 px viewports without horizontal overflow.
- **Service Detail CTA color regression corrected locally.** The Service header selector now takes precedence over the shared button defaults in the production CSS cascade, restoring the filled button and its hover/focus wipe in both themes without changing its link or dimensions.
- CSS and TypeScript runtime motion tokens are documented and synchronized.
- UI primitives exist for Button, Container, Grid, Heading, Media, Section, Stack, and Text.
- Iconoir is the shared interface-icon source for navigation, disclosures, directional controls, quote-flow states, editorial actions, and the four-icon “¿Por qué elegir MOSAÏQUE?” proof band; decorative media geometry and required-field marks remain outside that icon contract.
- Motion primitives exist for Reveal, StaggerText, MediaCrossfade, StickyScene, and PanelReveal.
- **Production asset completion: deferred.** Approved self-hosted Cinzel and Montserrat files are still pending.

### Content Foundation

- **Implementation: complete.** `base_content.txt` is the business input; typed executable content lives in `src/content/home/`.
- Content modules exist for navigation, hero, about, milestones, metrics, why choose us, marquee, services, projects, process, testimonials, values, FAQ, final CTA, and footer.
- Only implemented sections consume their modules. Content-only modules are not treated as rendered product work.

### Navigation

- **Implementation: complete.** The approved leading logo and four-link desktop and responsive navigation render Nosotros, Servicios, Galería, and Contacto. Galería opens `/gallery`; Contacto opens the dedicated `/contact` page. Tablet and mobile retain the shared native-dialog fullscreen navigation, and no obsolete quote-trigger attributes remain.
- **Services Navigation: complete locally.** The eight canonical Service records own stable semantic slugs and derive one shared navigation model from `servicesContent.items`. Inline desktop navigation renders a compact start-aligned Services dropdown above the existing blur and sticky content; tablet and mobile reuse the fullscreen menu with a natural-flow Services accordion. The desktop panel uses content-sized geometry, `40px` link targets, token-driven `8px` vertical travel, symmetric open/close motion, hover continuity, outside-click cleanup, Escape, Arrow Down, and visible keyboard focus. Links derive the implemented `/services/[slug]` routes from each Service slug.
- The topbar keeps its progressively masked blur and adaptive foreground on overlay pages; event detail and contact retain their approved solid treatment. The shared `--site-navigation-height` value now also supplies exact sticky offsets to page-level navigation such as Gallery categories.
- **Fidelity Pass: complete.** Desktop, tablet, mobile, fullscreen-menu behavior, adaptive contrast, and active-route treatment were compared in-browser against the supplied references. The responsive dialog now follows the approved light editorial reference with the Mosaïque logo and unframed close control in its header, four centered primary links, and verified contact metadata anchored at the bottom. Runtime reduced-motion emulation remains pending; the CSS media paths passed code review.
- **Mobile Services accordion rhythm refined locally.** Its internal vertical padding now exists only while expanded, so the four primary navigation options retain uniform spacing when Services is collapsed. The established 68% subordinate-link tone remains unchanged, together with keyboard access, inert collapsed content, and the existing disclosure transition.
- **Mobile trigger refinement complete.** Below 48 rem, the menu trigger presents only its existing menu glyph while retaining the full 44 px interactive target, accessible name, active feedback, and visible keyboard focus treatment.

### Quote / Contact Flow

- **Implementation: complete for the available contact infrastructure.** The inline form at `/contact` now has one capture stage containing Contacto and Información del evento. Información adicional and the step indicator are no longer rendered. The former main quote dialog and its global trigger interception have been removed.
- Form validation runs only when opening review, focuses the first invalid control, and preserves every value through review edits. Review remains a separate confirmation state rather than a second form step.
- The phone control keeps a fixed, accessible `+1` prefix outside the editable value, accepts only decimal digits up to the existing 10-digit limit, and normalizes the submitted value to the `+1<digits>` contract.
- The existing cancellable `quote:submit-request` event now connects the form to the production `POST /functions/v1/leads` endpoint through typed validator, Zustand, hook, service, and repository layers. Only an HTTP 201 response completes the flow; validation, network, and backend errors preserve the form for retry. Venue-file transport remains outside the current inline form.
- All approved quote and contact actions now navigate to `/contact`; no homepage CTA opens an overlay, drawer, sheet, or dialog for the main form.
- Mobile uses natural page scroll, one-column fields, a full-width primary action, and media after the form. Tablet and desktop use the dedicated split form/media composition.
- **Implementation: complete.** Desktop uses the approved `logo_topbar.png` asset at the leading edge and a focused inline navigation containing Nosotros, Servicios, Galería, and Contacto without a hamburger. Contacto owns the centralized Quote Flow trigger; the former “Cotizar un evento” topbar action was removed. At the existing `xl` breakpoint (80 rem), tablet and mobile switch to one shared native-dialog fullscreen navigation whose Contacto item opens that same flow.
- The topbar uses one background-free, progressively masked backdrop-blur layer that extends visually below its fixed height without a divider, tint, shadow, layout space, or interaction interception. Its foreground switches between the existing light and dark text tokens according to the explicitly declared surface currently beneath its centerline across the entire page; solid event-detail navigation remains fixed to its approved dark foreground. The white transparent logo is applied as a current-color mask so it follows the same contrast state without introducing a duplicate asset.
- The fullscreen menu uses `100dvh` with a viewport fallback, safe-area padding, internal overflow, document scroll locking with exact restoration, native modal focus containment, Escape and close-button handling, link-close behavior, and focus return to the trigger.
- **Fidelity Pass: complete.** The desktop underline interaction and compact circular mobile control were reinterpreted from the supplied David Tutera references in Mosaïque tokens. The new composition was compared in-browser at 1440 px, the 1280 px desktop threshold, tablet landscape and portrait, 430 px and 390 px mobile, and 320 px narrow mobile. Runtime reduced-motion emulation remains pending; the CSS media path and immediate JavaScript close path passed code review.

### Contact Page

- **Implementation and Fidelity Pass: complete.** The static `/contact` route reuses Navigation, Footer, the two-tab QuoteForm, approved quote labels, and the verified contact email from the existing content foundation.
- **Cinematic surface refinement: complete locally.** `/contact` now selects the reusable `BaseLayout` cinematic surface and remaps its page-local form text, borders, placeholders, controls, focus ring, and action-button contrast to white over black. Navigation receives the existing light-contrast signal, the supporting media and Footer inherit the black handoff, and the shared QuoteForm remains unchanged for other consumers. Desktop `1440 × 900` and mobile `390 × 844` passed rendered contrast, zero-overflow, and console checks.
- Desktop follows the supplied reference with an approximately 40/60 form-media split, compact form density, pill-shaped token-driven fields, existing select contracts, a strong full-width action, and large sticky supporting video. The single-stage form begins directly with its content and retains a visually hidden accessible heading without a redundant page title or step indicator. Below the existing 64 rem breakpoint, tablet and mobile hide the supporting media and show only the form without reserving a media column.
- The supporting video is isolated in `ContactMedia.astro`, reusing the approved Hero video. Its source and playback configuration remain unchanged; compact-screen visibility is controlled by Contact CSS only.
- The page introduces no complex motion. Labels, fieldsets, validation errors, keyboard navigation, focus states, loading status, review editing, auxiliary dialogs, and the accessible success toast remain available.
- **Production submission behavior restored locally.** The primary action again follows the original validate → review → production-endpoint flow: incomplete fields and request failures remain inline for correction, while the accessible toast appears only after a confirmed successful response. Its manual and timed dismissal behavior remains unchanged.
- **Form exit navigation added locally.** A compact, accessible left-arrow control now belongs to the form's normal flow at the upper-left, immediately above the `Contacto` heading, so it cannot cover fields or create a sticky black band while scrolling. It returns to the previous page with a locale-aware homepage fallback for direct entries; the lower action area retains one full-width primary action while form values and review behavior remain unchanged.
- **Primary contact action validation moved to intent locally.** The CTA now remains visually active and keyboard-operable before completion, retaining `disabled` only during a real submission. Clicking an incomplete form runs the existing global validation, renders every field-specific error, and focuses plus conditionally smooth-scrolls to the first invalid visible control; invalid review submissions reopen the form before moving focus, with all entered values preserved.
- **Canadian phone prefix restored locally.** The Contact phone field again uses a fixed Canada flag and `+1` prefix with a 7–10 digit national number; review and submission prepend the verified Canadian calling code without exposing a country selector.
- **Quote dropdown primitive implemented locally.** Every native selector visible in the quote form—preferred language, service, event type, and guest range—now renders through the shared `CustomSelect.astro` primitive. Its button/listbox UI preserves the existing typed option sources and hidden native form contract while adding selected checks, keyboard navigation, Escape/outside dismissal, internal list scrolling, responsive touch targets, subtle reduced-motion-safe chevron feedback, and Mosaïque's cinematic treatment.
- **Quote dropdown open-state restyled locally.** Open listboxes now follow the supplied dark editorial reference with a translucent cinematic surface, restrained backdrop blur, fine neutral border, cream text, generous option rhythm, subtle Champagne hover/selection feedback, and no light SaaS-style card treatment.
- **Quote dropdown density refined locally.** Open listboxes now match the Services navbar dropdown's `78%` cinematic transparency, `24%` inverse border, and shared blur strength. Their option rhythm is tightened further to the minimum accessible touch target, with a shorter internal viewport and scrolling retained for long lists.
- **Event calendar moved inline locally.** The date trigger now opens its existing calendar as an anchored panel directly beneath the field instead of invoking a modal dialog. Month navigation, day selection, keyboard movement, Escape and outside-click dismissal remain intact without a backdrop or page interruption.
- **Inline calendar density and period controls refined locally.** The anchored calendar now uses a compact 22 rem surface, tighter day grid, and the shared custom dropdown primitive for localized month and year selection. Past periods clamp to the current month while previous/next controls and the existing date-selection contract remain available.
- **Contact toast surface refinement complete locally.** The success notification uses the system's larger restrained radius and inherits a dark, inverse-text treatment on the cinematic Contact surface without introducing a light card that conflicts with the page background.
- **Inline contact-email row removed locally.** The redundant centered `Email / info@mosaique-events.com` line no longer renders beneath the form; the verified address remains available through the shared Footer contact block.

### Hero

- **Hero video delivery optimized locally.** The preserved `src/assets/video/hero.mp4` master (4K HEVC, 30 fps, 9.633 seconds, 43,146,092 bytes) now supplies `public/media/video/hero.webm` (VP9 CRF 31, 16,926,406 bytes), `hero.mp4` (H.264 slow/CRF 23, faststart, 13,489,799 bytes), and `hero-poster.avif` (frame at 1 second, Sharp quality 65/effort 6, 284,438 bytes). Both videos are uncropped 1920 x 1080, yuv420p, 30 fps, and audio-free. The Hero content module owns the public URLs; its existing media wrapper now renders WebM first, H.264 fallback, and the AVIF poster with muted inline autoplay, loop, and metadata preload. Only the existing media sizing selector was extended to video; overlay, caption script, sticky geometry, typography, CTA, and reduced-motion rules remain unchanged. Inspection found no active Hero media zoom to alter. Browser checks at 1280 x 720, 900 x 900, 390 x 844, and 320 x 800 confirmed cover framing, playback, zero horizontal overflow, and a clean console; desktop title/CTA geometry matches the placeholder baseline exactly. WebM loop, standalone H.264 playback, and AVIF decoding passed. Native Safari/iOS and runtime reduced-motion emulation were not tested. ffprobe, scoped Prettier, build, lint, typecheck, master SHA-256 preservation, and diff-check passed; no dependencies, commit, or push.
- **Implementation: complete.** Full-viewport media scene, initial title and CTA, replaceable media contract, and a CSS-only PanelReveal handoff into About. The former oversized Mosaïque brand and its scroll-linked morph were removed, together with the extra 45svh used to stage that animation.
- **Editorial emphasis refinement complete locally.** The approved Hero sentence remains unchanged while `viven`, `recuerdan`, and `comparten` render as semantic italic segments from the typed content source. Browser checks at `1440 × 900` and `375 × 844` confirmed exactly three italic segments, the unchanged accessible sentence, retained display-family inheritance, complete mobile wrapping, zero horizontal overflow, and no console warnings or errors. The heading level, CTA, scroll behavior, and media contract remain unchanged.
- **Hero copy width refinement complete locally.** The centered title measure increases from `18ch` to `24ch` so the approved sentence occupies a wider editorial block while retaining intrinsic wrapping and the existing responsive container boundary. Browser checks measured approximately `400px` at `1440 × 900` and `335px` at `375 × 844`, with the three italic segments intact, zero horizontal overflow, and no console warnings or errors.
- **Desktop Hero measure expanded and validated locally.** From the existing `lg` breakpoint, the title measure increases independently to `32ch`; compact viewports retain the validated `24ch` measure. Browser checks measured approximately `534px` at `1440 × 900` while mobile remained `335px` at `375 × 844`, with zero horizontal overflow and no console warnings or errors.
- **Hero phrase wrapping refined and validated locally.** A semantic non-breaking space keeps the roman `se` attached to italic `recuerdan`, so both words move together instead of splitting across lines. Browser geometry at `1280 × 720` confirmed both fragments share the exact line top, with unchanged accessible text, zero horizontal overflow, and no console warnings or errors.
- **Fidelity Pass: complete.** Initial, intermediate, final, and section-handoff states were compared against screenshots and recordings.
- Desktop, tablet, mobile, and reduced-motion states were validated.

### About

- **Homepage status corrected against code.** `AboutMilestones.astro` and its typed content remain available, but the section is currently commented out of the homepage composition and is not a rendered homepage surface.
- **Dedicated page implementation: complete locally.** `/about` reuses the shared Navigation and Footer, presents the approved About copy as a cinematic CSS-only line reveal, and follows it with a full-bleed, deterministic masonry mosaic sourced from a typed editorial selection of 31 available event photographs. The same media item supports future animated GIFs without sending them through static optimization.
- **About mosaic desktop base aligned locally.** The media mosaic now preserves the content-owned
  editorial columns as explicit desktop columns from 80 rem upward, equalizes their shared block
  height, and lets each approved image crop with `object-fit: cover`, producing a straight bottom
  edge. The shared desktop height was then increased further to give each image container more room and
  reduce visible cropping without changing the image set, labels, hover caption contract, mobile
  multi-column flow, hero, team section, navigation, or footer.
- The hero preserves the `2420 / 1080` desktop reference proportion from `lg` upward; tablet and mobile use `100svh` so the editorial title remains readable. The mosaic uses the existing `sm`, `md`, `lg`, and `xl` breakpoints to progress from two through six columns with no gutters, captions, frames, hydration, listener, or new dependency.
- **Fidelity and responsive validation: complete for the supplied references and local implementation.** Chrome measurements at `375`, `430`, `768`, `1024`, `1440`, and `1920px` confirmed the responsive mosaic progression and zero horizontal overflow. Desktop captures preserve the `2420 / 1080` hero proportion and full-bleed mosaic handoff; compact layouts retain the title in a readable `100svh` composition. Runtime reduced-motion validation exposes the complete final title and caption with no reveal or drift.
- **Media hover refinement implemented locally.** Fine-pointer hover now applies a restrained zoom and contrast treatment, fades in a cinematic lower shade, and reveals an approved event or neutral category label through a masked vertical entrance. The unassigned K&T wedding photography deliberately uses `Boda` rather than being attributed to Wedding R&R. Touch layouts keep the photography unobstructed, reduced motion removes every transition, and no interactive semantics, runtime JavaScript, asset duplication, or new dependency was added.
- **Compact-title and mosaic-spacing refinement complete locally.** The About title now follows Gallery's word-safe wrapping contract with inline-block words, `1.08` line height, intrinsic height, and no clipping mask, while retaining its line-stagger reveal. The mobile caption receives an explicit `16px` internal inline inset so it cannot touch the viewport edges. The full-bleed mosaic keeps zero page-edge gutters and adds only a `2px` inter-item column/row separation. In-browser validation at `375`, `430`, and `1440px` confirmed complete title glyphs, the caption inset, exact viewport-width surfaces, zero outer mosaic gutters, exact `2px` internal gaps, the expected two/six columns, and no horizontal overflow.
- **Hero-to-mosaic scroll and title-motion alignment complete locally.** About now reuses the same shared `PanelReveal` composition as Home's Hero-to-Events handoff: its `145svh` lead contains one native `100svh` sticky scene while the full-bleed mosaic advances above it in document flow. The former automatic line reveal, caption fade, and perpetual drift are removed. The title now follows Gallery Archive's observed, one-time character reveal with word-safe spans, `22ms` stagger, shared motion tokens, and immediate final state under reduced motion. In-browser checks at `1440 × 900` and `375 × 844` confirmed the exact `145svh` / `100svh` geometry, sticky lead, progressive panel overlap, one-time 47-character reveal, complete mobile title, retained two/six-column mosaic, zero horizontal overflow, and no console warnings or errors. The current in-app browser cannot emulate reduced motion; the compiled immediate-state branch passed code inspection but fresh runtime emulation remains pending.
- **Mosaic scope refined locally.** The About surface now renders exactly 31 approved photographs from the supplied visual span instead of the complete 91-asset inventory. Six explicit editorial groups preserve that desktop composition at the validated six-column breakpoint, while compact and ultra-wide layouts retain their existing natural responsive column flow.
- **Team implementation and reference-layout refinement complete locally.** The dedicated About page now follows its media mosaic with a data-driven seven-member selector ordered by surname and one shared live profile panel. Six supplied portraits are connected through Astro Assets, while Christopher Salgado retains the explicit branded placeholder because no matching photograph is available. Desktop reproduces the supplied borderless, full-bleed horizontal editorial reference with previous portrait, dominant active portrait, integrated profile panel, and next portrait; tablet preserves that three-portrait rhythm above the panel, while mobile moves through active portrait, profile, paired adjacent portraits, and a compact horizontal roster. The roster identifies entries by localized role rather than repeating member names, and portrait changes use the shared cinematic duration with a linear crossfade so outgoing and incoming images overlap gradually. Native buttons, `aria-pressed`, circular previous/next navigation, arrow/Home/End keyboard support, one polite status, grayscale-to-active treatment, and reduced-motion fallbacks are included. Browser checks at `1496 × 761`, `900 × 900`, `390 × 844`, and `320 × 720` confirmed edge-to-edge geometry, all seven selections, wraparound navigation, isolated final portrait states, localized ES/EN/FR content, zero page-level horizontal overflow, and a clean console. The current browser cannot emulate reduced motion; the compiled no-animation branch passed code inspection.

### Milestones

- **Implementation: complete.** Five semantic timeline items render from `src/content/home/milestones.ts`.
- **Fidelity Pass: complete.** Desktop label/description rows, sticky-media relationship, tablet split, and mobile linear flow were validated.

### Services

- **Mobile intro gutters aligned.** Below the existing `48rem` breakpoint, the Home Services intro explicitly uses `--space-page-gutter` (20px at tested mobile widths), with a full-width heading inside that inset. This bypasses the base shorthand's unresolved `--space-28` token without changing desktop geometry. Before/after browser checks passed at 320, 390, and 430px, plus ES/EN/FR at 390px; 768px and 1280px geometry is unchanged. Scene media, motion, and vertical padding remain untouched. Build, lint, typecheck, scoped Prettier, and diff-check passed.

- **Home cinematic refactor: implemented locally.** The former `28/72` React scene was replaced
  by an Astro-only intro followed by eight Service preview scenes copied from the validated Event
  Detail “Más experiencias” pattern. Event components and CSS remain unchanged.
- The sequence consumes the canonical eight-Service catalog in editorial `index` order. Every
  scene renders Service index, title, description, “Ideal para” copy, `Ver más` to
  `/services/{slug}`, and `Cotizar` to the record's preselected Contact route.
- Desktop/tablet and mobile retain the Event preview geometry: first seven scenes use `250svh`,
  the final scene `150svh`, sticky surfaces use `100svh`, and consecutive scenes overlap by
  `-100svh`. Frame/media scale, copy travel, and outgoing overlay `0.12 → 0.80` use independent,
  production-safe Home Services timelines.
- Reduced motion restores eight `100svh` natural-flow scenes with no overlap, sticky takeover,
  scaling, copy motion, or scroll-linked darkening.
- The eight canonical `featuredMedia` records remain honestly `pending`; the copied media branch
  already supports the existing image/video pipeline and currently renders deterministic,
  token-driven placeholders at the final geometry. Asset 1–8 assignment remains pending delivery.
- The old `StickyServices`, `ServicesScene`, `ServicesIntro`, `services-spike.css`, and now-unused
  `ScrollLinkedScene` implementation were removed after confirming no remaining consumers.
- **Fidelity and responsive validation: complete for dev and optimized preview.** At
  `1280 × 720`, Home Services matches Event “Más experiencias” with `1800px` initial scenes,
  `1080px` final scenes, `720px` sticky surfaces, active reciprocal media animations, and the
  same outgoing overlay timeline. `900 × 900`, `390 × 844`, and `320 × 800` preserve all eight
  scenes, sixteen CTA links, full copy, and zero horizontal overflow. The optimized preview
  reports the same animation names/timelines and no console warnings or errors. Compiled reduced-
  motion CSS retains the natural-flow override; runtime media emulation is unavailable in the
  integrated browser.
- **Home Service photography darkened locally.** Every Service preview now begins with a `0.32`
  inverse overlay instead of `0.12`, producing the requested 20-percentage-point darker image
  treatment while retaining the existing outgoing `0.80` endpoint, scroll timeline, copy and CTA
  contrast, and the same static `0.32` treatment under reduced motion.

### Projects / Experiences

- **Implementation: complete for approved content.** The section presents a data-driven carousel of canonical Events through `getLocalizedEventGalleryItems`.
- Eight approved records share the typed `eventDetails` source with Gallery Archive and Event Detail. Clients, venues, and dates are not invented.
- **🟢 Latino Fake Mariage added locally after Amante o Amigo with supplied photography.** Its
  title, Event Detail route, Home card, and Gallery Archive row use one canonical record. The
  user-selected `DSC_portada.jpg` serves as the cover and the remaining ten form the gallery;
  the completed detail routes are indexable. The user limited this event to Mosaïque Web, so
  AOA Event Link remains unchanged. The approved Spanish description and localized EN/FR
  versions render in Home and Event Detail. The new set includes `DSC_3941.jpg` and `LFM-.jpg`
  in the gallery. The cover crop was reviewed in Home and Event Detail at desktop and mobile;
  tablet and narrow-mobile geometry have no horizontal overflow, all ten gallery controls render,
  the final photograph opens in the lightbox, and the browser console is clear.
- **Fidelity Pass: complete.** The Movra editorial split, divider, typography, portrait media, and desktop controls remain unchanged; responsive controls were aligned with the CTA row against the supplied mobile reference.
- The desktop carousel uses native horizontal scrolling, scroll snap, touch/keyboard scrolling, and accessible previous/next controls. Arrow navigation advances in derived two-event pages (`1–2`, `3–4`, `5–6`, `7–8`) without an isolated final card; the live status announces the first event in the visible pair with the current eight-event total.
- Tablet and mobile use the same data-driven carousel in a single-event mode: one complete event card is visible at a time, navigation advances by one, and the finite previous/next controls share the CTA row above the active card. Mobile keeps the full-width editorial heading clear of the navigation and uses one tokenized grid gap between that control row and the media; tablet retains its wider spacing. Approved featured photography is delivered through the shared Astro responsive-image contract.
- The original six-item carousel passed desktop, tablet, mobile, breakpoint resize, reduced-motion, overflow, and navigation validation. The current eight-item order, localized copy, and horizontal overflow were rechecked at 320–1600 px; the full navigation and reduced-motion matrix has not been rerun for the added record.
- **Carousel control refinement complete.** Previous and next controls now present only their arrow glyphs without a surrounding border or fill, while preserving the 44 px target, disabled state, accessible labels, focus visibility, and existing finite navigation behavior.

### Gallery / Eventos realizados

- **Implementation: Phase 4 structural build complete.** `/gallery` renders the `All` archive and static `/gallery/[category]` routes render each derived category. All routes compose the existing Navigation and Footer around `GalleryArchive.astro`, use `eventGalleryItems` as their only event source, and keep every row linked to its existing `/events/[slug]` detail route with approved featured media, category, and event title visible.
- `All` is selected by default. The remaining filter links and URL-safe route IDs derive from the categories present in the event records without React, duplicated records, or a parallel category list. Desktop and tablet portrait use the approved two-column composition with a sticky vertical sidebar; mobile uses wrapped category links and stacked event rows in natural flow.
- **Motion & Interactions: Phase 5 complete.** Filter hover, keyboard focus, and active state use the shared action-button fill behavior in Mosaïque colors. Ordinary same-tab category changes preserve their real link destinations while adding a short list exit and destination entrance; modifier clicks and reduced-motion navigation remain native and immediate. Event titles reveal once by character as their rows enter the viewport, with no invented row or media hover. Reduced motion reveals every title immediately and removes all Gallery animation and transition delays.
- **Shared button integration complete.** Gallery category links now render through the existing static `Button` contract, inheriting the same display typography, responsive label size, pill geometry, fill transition, active feedback, focus treatment, and reduced-motion behavior used by the site's other actions while preserving their real routes and active-category semantics.
- **Responsive Fidelity: Phase 6 complete.** Desktop and tablet landscape retain the wide two-column archive, tablet portrait now matches the audited compact proportions with a 9 rem sticky sidebar, 2.75 rem filters, narrow gutters, a reference-scale 331:200 media column, and restrained title sizing, while mobile switches below 48 rem to the audited wrapped filter composition and stacked 1.9:1 rows. The existing Mosaïque fullscreen navigation remains the intentional brand adaptation at tablet and mobile sizes. Browser comparison covered 1280, 1024, 768, 430, 390, and 320 px with no horizontal overflow.
- **Mosaïque Content Integration: Phase 7 complete.** The six approved names, categories, descriptions, slugs, detail destinations, status flags, and featured-media records remain centralized in `eventGalleryItems`; the Home gallery, archive, category routes, and detail pages consume that collection without parallel event data. Archive category routes derive from the source categories and visible copy remains limited to category and title. No clients, venues, dates, locations, or future destinations were invented.
- **Visual Fidelity Pass: Phase 8 complete.** Five browser passes covered macro proportions, typography/spacing, interactions/motion, responsive transformation, and polish. The archive remains fluid beyond 90 rem like the reference, with 1 vw outer/grid gutters, a 38% media column, 331:200 media, a 2 vw copy inset, uncapped reference-scale title growth through 8 rem, continuous character staggering, and section-owned sticky boundaries. Gallery filters intentionally follow the shared site button system rather than retaining reference-only dimensions and motion. Desktop, tablet, mobile, narrow mobile, scroll reveal, sticky stop, footer handoff, active navigation, and horizontal overflow were rechecked without console errors.
- **Title clipping regression corrected.** Gallery event headings retain their fluid scale and opacity/transform character reveal without a word-level overflow mask, so the display font's ascenders, accents, and descenders remain fully visible at every breakpoint.
- **Final QA: Phase 9 complete for the available browser environment.** The final matrix covered 2048, 1440, 1280, 1024, 768, 430, 390, and 320 px; `All` plus every derived category route; expected filtered counts; event-detail destinations; pointer/touch activation; filter hover; character reveal; sticky start, active state, stop, and footer handoff; mobile-dialog scroll lock, close control, and focus return; active navigation; console output; and horizontal overflow. Every generated route also passed the production build. The Gallery remains static Astro with no hydrated island. Native links/buttons and visible `:focus-visible` rules were reviewed for keyboard access, while this browser-control surface could not dispatch Tab/Escape or emulate `prefers-reduced-motion`; the native dialog cancel path and both reduced-motion CSS/JavaScript branches passed code review, but those two runtime checks remain an explicit environment limitation.
- **Controlled gallery roadmap:** Phase 1 Reference Audit, Phase 2 Mosaïque Audit, Phase 3 Architecture / Technical Plan, Phase 4 Structural Build, Phase 5 Motion & Interactions, Phase 6 Responsive Fidelity, Phase 7 Mosaïque Content Integration, Phase 8 Visual Fidelity Pass, and Phase 9 Final QA are complete.

### Event Detail

- **Implementation: complete for the approved event copy and supplied photography.** One Astro dynamic route at `/events/[slug]` composes the existing Navigation and Footer around an editorial event header, a data-driven gallery, and a reusable native-dialog lightbox. Approved records, including Latino Fake Mariage, link to generated detail routes without duplicating page templates.
- Event detail content is derived from the same typed event collection and adds only a slug, title, description, featured image, and curated gallery. No client, venue, date, location, or other unverified business metadata was introduced; the category used by `/gallery` remains in the shared source record and is not rendered as extra detail metadata.
- The gallery remains server-rendered Astro and follows the approved strict editorial composition: a constrained three-column 2:3 grid with a hairline gap on desktop, two columns on tablet, and one full-width column on mobile. Gallery crops use `object-fit: cover`; the lightbox preserves each complete asset without squashing. Approved local images use Astro Assets with responsive widths, sizes, intrinsic metadata, and selective loading priority; no gallery dependency or additional React island was introduced.
- **Baseline implementation retained; David Tutera reference-fidelity program complete.** The dynamic Astro route at `/events/[slug]`, its six stable Project / Experience records, Navigation, Footer, and typed media contract remain the foundation rather than being rebuilt.
- Reference Diagnostic, Current Mosaïque Diagnostic, and Page Shell + Routing + Content Model are complete: the existing route uses the shared overlay Navigation, a dark semantic event chapter, and separate typed contracts for featured media and gallery media without inventing location, category, client, venue, date, or approved assets.
- **Event Info Rail implementation and Fidelity Pass are complete for approved content.** Event Detail now begins directly with the visible Gallery Detail composition from the supplied asset; the previously proposed intro/entrance is explicitly outside scope and was removed before release. Desktop and tablet use a proportional 28/72 rail/media foundation with Mosaïque display hierarchy, restrained narrative placement, and a lower divider. Mobile returns the rail to natural flow. Desktop, tablet, mobile, narrow-mobile overflow, and browser-console behavior were validated against the supplied reference.
- No location, category, client, venue, or date is rendered because none is approved in the Content Foundation. The rail can receive verified metadata later without changing its composition.
- **Featured Media implementation is complete for the available content contract.** `EventFeaturedMedia.astro` owns a proportion-aware pending state plus approved image and captioned-video variants. All current events use approved Astro image assets; a future approved video would remain user-initiated, require captions in the typed model, and receive a control only when an actual source exists. Desktop, tablet, mobile, narrow-mobile geometry, overflow, and browser-console behavior were validated with the supplied photography.
- **Sticky Desktop Composition implementation and Fidelity Pass are complete.** From the existing `lg` breakpoint, the full-viewport Event Info Rail uses native CSS sticky positioning with a zero top offset, remains bounded by the real Event Detail chapter height, and releases progressively when that parent reaches its end. The gallery keeps native document scroll; Navigation remains above the rail without overlap. Tablet and mobile intentionally remain in normal flow. No listener, artificial scroll distance, fixed-position hack, or additional runtime was introduced.
- **Editorial Gallery implementation and Fidelity Pass are complete for the six available media slots.** The Content Foundation assigns explicit `pair-landscape`, `pair-portrait`, and `full-landscape` roles, and Astro renders the measured reference sequence as centered media inside two-column and full-width editorial rows rather than a generic masonry grid. Desktop media geometry, row spacing, responsive flow, six-slot order, lightbox indexing, expanded sticky duration, overflow, and browser-console behavior were validated. Approved local images continue to use Astro Assets; no gallery dependency or React island was introduced.
- **Sticky Release / End of Chapter implementation and Fidelity Pass are complete.** The final gallery row and the Event Detail chapter boundary now share the same tokenized editorial gap: `14px` at the measured desktop viewport and `8px` on compact viewports. The native sticky rail remains governed by the chapter boundary, releases progressively with its parent, and hands directly to the following content without a spacer, fade, listener, or fixed-position override. The wider negative space before the reference's More Galleries heading belongs to that next section and remains deferred to its own phase.
- **More Galleries / Next Gallery Preview implementation and Fidelity Pass are complete with approved featured media.** A dedicated Astro section uses the established event order to link each detail page to one next event, including the final-to-first boundary, without a carousel or related-content runtime. At `1440 × 900`, the rendered comparison reproduces the reference's `144px` chapter-to-heading gap, `144px / 122.4px` heading geometry, `130px` heading-to-preview gap, centered `70% → 100%` frame expansion with a compensating `130% → 100%` media contraction, `750svh` desktop chapter, full-viewport sticky state, and natural Footer release. Tablet, mobile, and narrow mobile return the preview to normal flow and passed overflow and console validation. Browsers without scroll-driven animation support receive a static `100svh` preview; reduced motion removes both scales and the additional sticky scroll distance. Static output confirms all six generated links, labels, and responsive images.
- **Responsive Fidelity is complete.** Laptop, desktop-threshold, tablet, mobile, and `320px` useful-width states preserve one semantic render tree, readable rail copy, the editorial gallery sequence, normal-flow compact previews, and a full-viewport responsive lightbox without horizontal overflow. All six current and next-event titles were exercised at compact widths. The tablet title scale now responds to the rail's actual width so the longest approved event name does not collide with media; desktop and mobile geometry remain unchanged.
- **Viewport-entry media reveal implementation and accessibility validation are complete.** The featured-media and gallery contracts now use nested, non-semantic visual wrappers to reproduce the measured reference behavior: each entering gallery frame progresses from `80% → 100%` while its media compensates from `120% → 100%`, with no opacity gate, listener, observer, hydration, or changed interactive target. Unsupported browsers retain fully visible media. Desktop, tablet, mobile, and `320px` useful-width geometry, six-control completeness, overflow, and browser-console behavior passed rendered validation.
- The accessibility tree preserves one `h1`, the labelled gallery region, all six descriptive image buttons, the labelled next-event region, and the existing heading order. The lightbox still moves focus to Close, reports its live position, updates finite boundaries, locks document scroll, and returns focus to the originating image control. The new visual wrappers do not add roles, names, focus stops, or reading-order changes.
- The `prefers-reduced-motion` branch removes both reveal transforms and animations, preserves every media item at full scale, disables hover enlargement and dialog entry motion, and collapses the long next-preview chapter back to `100svh` normal flow. Static CSS review passed, but runtime media-query emulation remains pending because the available in-app browser exposes neither media emulation nor CDP and no connected Chrome browser is available. This limitation is recorded rather than treating code inspection as runtime acceptance.
- **Full Fidelity Audit is complete for the approved media contract.** At `1440 × 900`, initial load, early scroll, normalized mid and late sticky-gallery states, chapter release, More Galleries entry, next-gallery preview, and Footer release were compared with the live reference. The audit corrected the gallery reveal to use the reference's full viewport-entry interval and added the preview's reciprocal inner-media contraction. The final checks align the first entering row within roughly one percentage point (`91.6%` local versus `90.7%` reference), the next entering row (`83.9%` versus `84.2%`), sticky release (`-199.7px` rail top in both), heading and preview gaps, and preview entry scales (`94.1% / 105.9%` local versus `94.0% / 106.0%` reference). A later real-media regression reconfirmed the geometry without changing the motion contract. The environment-limited reduced-motion exception is not recorded as runtime emulation.
- **Performance + Final QA are complete for the supplied photography.** The production Event Detail route emits approximately `5.5 KB` gzip of HTML and `2.8 KB` gzip of route CSS, creates no Astro/React island, and adds no route-specific gallery scroll listener. All six generated routes, variable gallery counts, cyclic next-event links, heading structures, landmarks, and Footer handoffs passed runtime checks. Only the featured image is eager; gallery, lightbox, and next-event media remain lazy. Laptop, mobile, and narrow-mobile states passed rendered overflow, long-title, natural-flow, preview, and menu checks. Final field LCP conclusions remain deployment acceptance work.
- The live reference contains seventeen visible gallery images while supplied Mosaïque galleries currently range from two to seven curated images. Exact photographic sequence and total scroll duration therefore remain event-specific rather than being padded with duplicated or unrelated media. The live event did not expose a three-column or asymmetric desktop row, so neither was invented in the current render.
- Runtime reduced-motion verification remains a separate production-acceptance item because the available browser cannot emulate the media feature.
- The finite native-dialog lightbox opens from the selected image, supports previous/next controls, Arrow keys, Escape, close control, appropriate outside-media close, document scroll locking, live position status, visible focus, disabled boundary states, and focus return to the originating image. Motion is token-driven and the reduced-motion media query removes decorative transitions without changing access to content or controls.
- The previous strict-grid validation remains historical baseline evidence, not acceptance of the new reference. Each new fidelity phase requires its own rendered desktop, tablet, mobile, scroll-state, and reduced-motion validation.

### Why Choose Us

- **Implementation: complete.** Four numbered reasons render from `src/content/home/whyChooseUs.ts` in a static Astro section positioned after About/Milestones according to the Content Foundation.
- The section uses a quiet editorial proof band with semantic articles, four columns on desktop, two columns on tablet, and a linear mobile flow.
- **Fidelity Pass: complete.** Desktop uses the Movra proof-band hierarchy with centered icon-led items, compact utility labels, body-led descriptions, lower vertical density, and vertical dividers between four columns without a visible section title.
- Compact desktop and tablet retain the two-column divided layout; mobile remains linear for readability.
- Desktop, desktop-minimum, tablet, mobile, overflow, content completeness, and the motion-free reduced-motion state were validated.

### Marquee

- **Implementation: complete.** A full-viewport Astro scene renders content from `src/features/home/content/marquee.ts` after Process in the current Home panel sequence.
- **Fidelity Pass: complete.** The scene enters through a three-step media reveal and remains sticky for a bounded scroll interval, while its oversized ticker runs independently as a token-driven CSS autoplay loop.
- The bounded reveal uses one passive scroll listener only while the scene is near the viewport, batches updates with requestAnimationFrame, and writes only transform and opacity styles without React hydration.
- **Photography integrated locally.** The full-bleed media contract now uses `src/assets/images/services/celebrations/main.jpg`, selected through Home Marquee content and delivered responsively through Astro Assets with its original overlay preserving text contrast. The sticky reveal, ticker, and reduced-motion contracts remain unchanged.
- **Scroll-driven depth transition implemented locally.** During the existing bounded sticky interval, the approved photography now performs a reversible `1 → 1.18` desktop dolly-in with a subtle upward focal drift and smoothstep progress; compact viewports use a restrained `1 → 1.10` range. The independent horizontal ticker, copy, curtain reveal, native scrolling, and section geometry remain unchanged. The passive, requestAnimationFrame-batched controller writes only compositor-friendly transforms and opacity, and responds to live reduced-motion preference changes without per-frame framework state.
- **Stepped reveal pacing aligned locally with Movra.** The desktop/tablet track increases from `260svh` to `310svh`: `12svh` of pre-entry leads into a `138svh` staggered curtain reveal that completes `50svh` into the sticky interval, then hands off to the original `160svh` motion range. Compact screens use a bounded `235svh` track with `8svh` pre-entry, `107svh` reveal, and the original `120svh` motion range. Curtain delays now overlap at `0.28 / 0.14 / 0` desktop and `0.18 / 0.09 / 0` compact so all three levels remain distinguishable without changing the existing depth values, smoothstep easing, copy timing, marquee loop, content, media, or neighboring sections.
- **Responsive browser and reference validation complete.** The supplied recording and live Movra page were compared against the local pre-entry, intermediate stair, full-media handoff, and first depth checkpoint. Desktop preserves an identity media transform until the reveal completes and reproduces the previous `1.03588` depth scale at the equivalent internal progress. `1440 × 900`, `900 × 900`, `390 × 844`, and `320 × 800` retain the `100svh` sticky surface, clear stepped geometry, zero horizontal overflow, and a clean browser console. Runtime reduced-motion emulation remains unavailable in the current browser; the unchanged live media-query reset and compiled natural-flow CSS passed code inspection.
- Reduced motion removes the sticky scroll distance and staged reveal, hides the visual duplicate, and presents the statement and ticker as a static full-viewport composition.
- Desktop, tablet, mobile, document overflow, scroll-linked stability, section handoff, and content duplication semantics were validated.

### Process

- **Implementation: complete.** Five semantic steps render from `src/content/home/process.ts` after Projects / Experiences.
- **Fidelity Pass: complete.** Desktop follows the Movra editorial split with a bounded sticky media contract on the left, compact process rows on the right, and a quiet central divider.
- The Testimonials collection is integrated directly below the process steps in the right column, so the sticky Process media accompanies both content groups as one continuous composition.
- Tablet preserves the split while stacking each row's title and description; mobile removes the placeholder media and uses a single-column reading flow.
- The section remains Astro-only with CSS sticky and no React, JavaScript, scroll listeners, or active-state machinery.
- Reduced motion returns the media to normal document flow. Desktop, tablet, mobile, sticky boundaries, content completeness, and document overflow were validated.

### Testimonials

- **Implementation: complete.** Five semantic blockquotes render from `src/content/home/testimonials.ts` inside Process, immediately below its final step rather than as a standalone page section.
- **Fidelity Pass: complete.** Five alternating media/testimonial rows follow the supplied Movra composition, with a compact name above each quote.
- Desktop and tablet alternate one-third media and two-thirds testimonial panels; mobile preserves a consistent media-then-testimonial reading order.
- The section remains Astro-only and motion-free. Replaceable CSS media placeholders are used while approved photography is pending.
- Names, quotes, and the explicit content status remain provisional; the internal editorial note is not rendered to visitors.

### FAQ

- **Implementation: complete.** Eight native disclosure items render from `src/content/home/faq.ts` after Process.
- The section uses semantic `details` and `summary` elements grouped by the native `name` attribute, so pointer and keyboard interaction work without React, custom JavaScript, or event listeners while only one answer remains open at a time.
- **Fidelity Pass: complete.** A centered editorial header leads into two independent, balanced question columns on desktop; tablet and mobile use one linear column. Each item remains a low-chrome row with a subtle divider, full-row interaction, a plus-to-close state, and an inline answer without cards or shadows.
- Questions are divided from the data source with a derived `ceil(total / 2)` split, so expanded content changes only its own column without forcing artificial height into the opposite column.
- A quiet closing CTA routes to the dedicated `/contact` form without duplicating form logic.
- Supporting browsers receive a token-driven CSS open/close transition through `::details-content`; other browsers retain immediate native disclosure behavior without JavaScript. Reduced motion removes the disclosure and icon transitions while preserving immediate state changes.

### Final CTA

- **Implementation: complete.** The closing section renders its title, concise supporting copy, and one quote-flow action from `src/content/home/finalCta.ts` after FAQ. The action uses an editorial line-arrow treatment, the title has a wider reading measure, and the former partnership action and closing statement have been removed.
- The CTA now uses a full-bleed green stage with container-bound content, subtle internal grid lines, and responsive CSS-only halftone clusters built from individually visible token-derived dots and radial masks. Fine pointers reveal a larger champagne dot layer around the cursor and apply compositor-only micro-parallax through requestAnimationFrame-batched custom properties; mobile remains static and reduced motion removes the reactive layer.
- Services, Hero, and Final CTA now consume the shared two-variant `Button` primitive. Its token-driven capsule, synchronized bottom-up surface and label wipe, title typography, line-arrow geometry, focus behavior, loading/disabled states, and reduced-motion treatment live in one component stylesheet; section styles retain only placement responsibilities. Final CTA no longer renders lateral grid lines, and its reactive dots use a brighter ivory–champagne mix with stronger hover opacity.
- **Fidelity Pass: complete.** The composition follows Movra's closing rhythm with centered copy and actions above a continuously moving gallery at the lower edge.
- The gallery is a CSS-only infinite loop driven by the existing `--motion-marquee-duration` token, with two identical visual groups and no hover pause, JavaScript, listeners, or React hydration.
- The strip now uses 12 existing event photographs selected in `src/features/home/content/final-cta-gallery.ts`, with fixed 9:16 portrait panels and Astro-generated AVIF/WebP thumbnails. The two identical groups retain the existing CSS loop and decorative accessibility treatment. Small thumbnails load eagerly to avoid blank panels when transformed into view; no runtime or dependency was added. The quote stage and action remain unchanged. The follow-up size adjustment increases strip height to `clamp(20rem, 29vw, 29rem)` on desktop/tablet and `18rem` on mobile, retaining 9:16 panels and no horizontal page overflow at 1280, 900, 390, and 320px. Reduced motion keeps the existing three-panel static treatment with portrait geometry (runtime emulation not available).
- Contact now reuses the optimized Hero WebM/MP4 and poster through the shared asset manifest `src/assets/video/delivery.ts`; Hero consumes that same manifest without changing its output. Only the media element and its sizing selector changed: the existing Contact panel dimensions, sticky behavior, cover crop, form, and localized copy remain intact. Video uses muted inline autoplay, loop, and metadata preload. Desktop Chromium playback and desktop/mobile panel geometry were checked; native iOS autoplay and runtime reduced motion remain unverified. Scoped Prettier, build, lint, typecheck, and diff-check passed.
- Reduced motion stops the animation, removes the duplicate group, and presents three static media panels without changing content or actions.
- Desktop, tablet, mobile, loop movement, action constraints, content completeness, document overflow, and reduced-motion code paths were validated.

### Footer

- **Footer green surface restored locally.** The shared Footer now uses the approved historical
  Mosaïque dark green (`#0b241c`) through a dedicated semantic footer background token, so every
  page that renders the global Footer receives the green surface without changing global primary,
  inverse backgrounds, content, layout, or interactions.

- Legal copy now composes the invariant copyright and company name from `footerContent.legal` with the existing localized `footerLegal` key: Spanish, English, and French rights-reserved text. Footer structure and styling remain unchanged.

- **Implementation: complete.** A semantic footer landmark renders the brand, seven navigation
  links, eight linked Service entries, contact details, closing statement, and legal copy from
  `src/features/site-shell/content/footer.ts` after `main`.
- **Route and action audit complete locally.** Inicio, Nosotros, Servicios, Eventos, Proceso,
  FAQ, and Contacto now resolve to the implemented root page, About route, Home sections, Gallery
  route, and Contact route in the active locale from every page that renders the Footer. The eight
  Service options derive their destinations from the canonical Service catalog and are now real
  links with current-page semantics. The superseded seven-label manual list remains commented in
  its content source instead of being deleted.
- **Footer action rhythm aligned locally.** Company, Resource, and Service links now reuse the
  topbar's left-origin Champagne underline for hover and keyboard focus. Hover also shifts the
  label to Champagne, while current-page semantics remain available through `aria-current`
  without a persistent visual selection. Their vertical list rhythm is compacted by one spacing
  step on desktop and mobile, while the native disclosure headers and their pointer targets remain
  unchanged. Reduced motion keeps every interaction state immediate.
- **Same-page Footer actions are immediate.** Root and section links now reuse the topbar logo's
  instant reset behavior whenever their destination belongs to the current document, temporarily
  overriding the global smooth-scroll rule without changing native cross-page, modifier-click, or
  missing-target behavior.
- **Email action surface refinement complete locally.** The framed Footer email CTA now uses the existing restrained medium radius while retaining its dimensions, arrow, verified destination, focus behavior, and responsive layout.
- **Collaborator mosaic complete locally.** A localized secondary heading now introduces four
  configurable collaborator records in a balanced 2 × 2 grid. The frame retains the Footer email
  action's medium radius and clipped internal dividers; all four verified destinations remain
  interactive, including Latinova's approved site link. A compact follow-up
  reduces the heading gap and grid height by roughly one spacing step without changing logo scale
  or cell equality.
- On mobile, Compañía, Recursos, and Servicios use collapsed native disclosures to reduce scroll length; tablet and desktop keep all three groups expanded in the established grid.
- **Fidelity Pass: complete.** Final CTA now hands off through a compact edge-padded visual strip into Movra's two-row footer composition: aligned 50/50 desktop grids, inset vertical dividers, full-width horizontal dividers, three navigation groups, the framed four-collaborator mosaic, contact CTA and verified contact details, an eight-item service grid, and the closing copy at opposite lower edges.
- Desktop uses paired information bands, tablet stacks those bands, and mobile follows a linear reading order without introducing reference-only newsletter, social links, or legal destinations. The four approved transparent collaborator assets are centered in equal 2 × 2 framed tiles with uninterrupted dividers, contained without cropping, normalized to the footer's light monochrome treatment, and sourced from one typed collaborators module; records with approved destinations open their sites in separate, isolated tabs.
- The footer is Astro-only; its only runtime behavior synchronizes the native mobile disclosures with the existing compact breakpoint. Reduced motion removes the collaborators' decorative hover transition without changing their links or content.
- Handoff color, link destinations, mail link, content completeness, desktop, tablet, mobile, long-copy constraints, and document overflow were validated.

### QA - Full Regression

- **Status: complete.** The approved page surface was validated on the production build across desktop, tablet, and mobile.
- Section anchors, unique IDs, landmarks, horizontal overflow, Navigation focus containment and Escape behavior, Projects controls, FAQ disclosure semantics, Services hydration, Footer constraints, and runtime console output passed.
- Reduced-motion CSS and JavaScript paths were reviewed across every animated section; static sections remain motion-free.
- Values / Spotlights remains outside the approved regression scope pending business review.

### Performance - Audit

- **WEB-PERF-01 implementation complete locally; network certification pending.** The current Home build prerenders its navigation, hero, title, CTA, and Astro-only Services scenes. An earlier React/Motion `client:visible` Services audit no longer describes the rendered code.
- All 24 formerly eager Home images belonged to the two decorative Final CTA gallery groups below the fold; they now load lazily. The only eager Home image is the hero poster. Home preloads that poster at high priority and serves a 960 px AVIF variant to compact viewports while retaining the 1920 px original for larger displays.
- The Home hero keeps a poster-first visual and its video sources. Video preload is `none`; playback starts only after the poster resolves and a paint opportunity, and is skipped for reduced motion, Save-Data, reported 2G/3G, or an estimated downlink below 10 Mbps when the browser exposes Network Information. A failed video leaves the poster visible. No global loader or new dependency was added.
- Build, lint, typecheck, tests, and local mobile browser checks passed. FCP, LCP, CLS, cold-cache Fast 3G/Slow 4G, and native Safari behavior remain unmeasured or unverified; do not treat implementation completion as field performance acceptance.
- WEB-PERF-02 should assess broader asset delivery, CDN/cache behavior, CMS/Storage options, and image transformation without assuming a CMS improves critical loading.

### Accessibility - Audit

- **Status: complete for the current implemented surface.** Document language, landmarks, heading hierarchy, accessible names, references, unique IDs, image alternatives, and hidden-content focus safety passed semantic review.
- A keyboard-visible skip link now targets the main content, the title-less Why Choose Us proof band retains a visually hidden section heading, and the Navigation menu preserves focus containment and Escape close behavior.
- Small accent text on light surfaces and the global focus indicator now use a dedicated contrast-safe semantic token; key Navigation actions meet a 44 px minimum target height.
- Services uses one dedicated polite live region for state changes instead of two competing announcements.
- Desktop, tablet, mobile, 320 px reflow, menu-open containment, document overflow, and reduced-motion code paths were validated. Final assistive-technology testing with real users remains part of production acceptance.

### SEO / Metadata

- **Implementation: complete for the current public surface.** Spanish document language, descriptive titles and descriptions, robots directives, Open Graph metadata, Twitter card metadata, favicons, and Organization JSON-LD are present.
- `SITE_URL` is the single production URL source. Canonical, `og:url`, the Organization URL, and hreflang targets are relative without it and absolute when configured. Sitemap generation and the sitemap reference in robots require it; production must configure the approved domain so metadata does not retain relative URLs.
- The official Astro sitemap integration generates the sitemap index and page sitemap. `robots.txt` remains valid without a configured domain and adds the absolute sitemap URL when one exists.
- Social image tags remain intentionally absent until an approved production image is available.

## Current

### Menus V1

- **✅ Bocaditos menu and Tree entry implemented locally (2026-12-03).** Tree links open
  the Spanish Noche Velitas menu at `/es/menu/noche-velitas/` from each locale.
  The former Bocaditos URLs redirect to the new menu in their respective languages.
  The page reuses the
  existing menu sections, items, and dish dialogs. The Tree appearance shares the brand
  header, card styling, section labels, and theme preference with `/tree`.
  The cards display the final CAD price in a chip and open the dish details from the full row.
  The combos cost 28, 15, and 8 CAD, the three-piece portions cost 8 CAD, the three tacos
  cost 10 CAD, and the Colombian salchipapa costs 12 CAD.
  Each item has an illustrative food photo in its card and dish dialog. The dialogs label
  the illustrations in all three languages.
  Supplier orders, costs, and sales projections stay outside the customer-facing menu.

- **✅ Alfajores Fleur menu redesign and dish details: implemented locally (2026-11-05).**
  Menu-owned contracts are separated into theme (including logo/typography), social, provider
  (including related-event identity), content, and translation modules, with stable barrel
  exports. `config` and `eventConfig` retain the same complete `MenuThemeConfig` contract and
  full-replacement resolution; no Events-domain or core abstraction was introduced.
  The user's revised event menu supersedes the earlier seven-product set: tacos 25 CAD,
  Colombian empanadas 16 CAD, chicken chaufa rice 20 CAD, tiramisu 8 CAD, and tres leches 8 CAD.
  Canonical section items supply EN/ES/FR names and approved descriptions, three supplied
  main-dish photos, and two generated dessert illustrations identified in localized alt text.
  The optional `imageId` is validated against the typed local asset registry. The supplied
  `fleur_causa.jpeg` is stored as `arroz-chaufa-de-pollo.jpeg`.
  The menu has a centered hero, a single dark Instagram link, horizontal main-dish cards and
  vertical dessert cards in two columns when there is sufficient room. The original
  two-column footer links the Mosaïque text and logo to the Mosaïque website and the
  Amante o Amigo text and logo to the localized event page, with a divider between them.
  Each full-row button opens a native dialog. The full-width dish photo carries the event logo
  and a floating close button. An overlapping cream panel contains the localized category,
  description, and CAD price. The panel scrolls within the modal on short viewports while the
  close button remains reachable. Images use responsive WebP via Astro Assets. No hydration
  or new dependency was introduced.
  Visual and responsive checks cover mobile through desktop. At 320 px the dessert cards stack
  to preserve legibility. The dialog fades only when the browser supports discrete transitions
  and the user allows motion. The reduced-motion preference was not emulated in the browser.
  Build (87 pages), typecheck (220 files), all 29 Menu tests, source lint, formatting, and
  diff-check pass. The global suite retains two pre-existing Event Link failures (gallery
  directory metadata/time formatting and localized shell SEO), with 48 of 50 tests passing;
  global lint retains the 2521 generated `.vercel/output` errors.

- **✅ MENUS-00 through MENUS-02.1: complete.** The feature has a canonical provider contract,
  localized EN/ES/FR content and routes, CAD formatting, language-routing support, and optional
  canonical provider social links. The production provider registry remained empty through
  MENUS-04.
- **✅ MENUS-03 reusable UI: implemented locally.** A standalone Astro page now composes a
  localized provider header, linked language selector, optional social profiles, authored menu
  sections and items, formatted prices, and restrained Mosaïque attribution. Feature-local CSS
  provides mobile-first layout with a narrow-width price fallback; no React hydration, real
  provider, or new dependency was added. Typecheck, 27 tests, build,
  scoped lint, formatting, and diff-check pass. Global lint retains its known generated
  `.vercel/output` errors.
- **✅ MENUS-04 provider theme: implemented locally.** The existing Menus resolver projects
  either the complete restaurant config or its complete event override onto `.menu-page` only.
  MENUS-05 subsequently extended that shared contract with an optional secondary color, logo,
  and display/body font stacks. Page, item surface, primary and muted text, interactions, and
  attribution consume scoped roles without provider-specific selectors or global token changes.
  Typecheck, 29 tests, build, scoped lint, formatting, and diff-check passed for the original
  five-color phase; global lint retains its known generated `.vercel/output` errors.
- **✅ MENUS-05 first provider: implemented locally.** Alfajores Fleur is the sole production
  provider with stable `/menu/alfajores-fleur` identity, one canonical Instagram profile, five
  food items and two desserts at the supplied numeric CAD prices, and EN/ES/FR labels without
  invented descriptions or quantity data. Its neutral restaurant config remains provisional.
  A complete AOA event override now supplies the approved six-color palette, the supplied AOA
  SVG as the primary menu logo, and the original TAN Ashford/Quicksand font intentions with
  project fallbacks (superseded by MENUS-07C below).
  The resolver uses full replacement, with a typed asset registry and generic Menu rendering;
  Mosaïque attribution remains below the content. Font files were absent at this phase;
  MENUS-07C resolves the final Menu typography decision and body-font delivery.
  The static build emits exactly three provider routes; tests and HTML inspection cover all
  seven items, locale links, social handle, attribution, scoped palette, logo order, and absence
  of provider-specific Menu UI logic. Build, typecheck, tests, scoped lint, formatting, and
  diff-check pass; global lint retains its known generated `.vercel/output` errors.
- **✅ MENUS-06 event override: certified locally.** The real Alfajores Fleur provider resolves
  its complete AOA `eventConfig`; an otherwise identical test copy without `eventConfig` resolves
  the provisional base config. A distinguishable base fixture confirms that all six color roles,
  logo, display font, and body font come from the event override; a separate fixture proves an
  omitted optional role cannot leak from the base. Resolution and projection leave provider data and localized content
  unchanged. The generated EN/ES/FR pages retain the AOA logo above seven products, the scoped
  palette and font stacks, Instagram, and the bottom Mosaïque attribution. Routes, identity,
  prices, localization, and accessible structure remain unchanged; Menus has no Events-domain
  import or provider-specific presentation branch. No production code or dependency changed.
  Warm black on cream is 13.72:1, dark red on cream 8.78:1, and warm black on vanilla 13.49:1.
  Mustard on cream is 2.16:1 and serves only as a decorative active-link underline; dark text,
  weight, and `aria-current` identify the active language. The global lint baseline remains in
  generated `.vercel/output`.
- **✅ MENUS-07A high-fidelity UI: implemented and validated locally.** The supplied mockup now
  drives a centered 640 px cream sheet, dark atmospheric background, CSS halftone and perforated
  paper decorations, floating locale pill from 1024 px, dark social CTA, inset section panels,
  decorative section icons, dotted item leaders, and the existing official Mosaïque logo.
  Inspection confirmed that `aoa_logo.svg` already contains the requested red engraved cherub;
  the generic resolved logo slot renders that asset at up to 304 px without cropping. Palette,
  fonts, logo, canonical social data, prices, and route identity remain config/data-driven.
  No unapproved marketing copy, new dependency, Events-domain coupling, or hydration was added.
  The approved Mosaïque location comes from the existing site-shell content source.
  Two visual refinement rounds adjusted accent contrast, borders, rhythm, tablet title scale,
  and language placement after comparison with the reference. Price text derives a darker
  warm accent from approved colors (4.79:1 against the base cream); base hex values are unchanged.
  Built-preview inspection covers 320, 375, 430, 768, 1024, 1280, and 1440 CSS px. At true 320 px
  and 100% browser zoom, `clientWidth` and `scrollWidth` both measure 305 px with the 15 px
  vertical scrollbar; the `html` minimum override is scoped to documents containing Menu.
  EN/ES/FR narrow layouts retain all products and prices. Keyboard focus, 44 px locale targets,
  80 px social target, query/hash preservation, and a clean browser console were verified.
  Menu elements have no computed animation or transition; reduced-motion emulation remains
  unavailable in this browser tool, and no motion-specific rendering branch was introduced.
  Typecheck (189 files), 37 tests, the 78-page build, source lint, formatting, and diff-check
  pass. Global lint retains exactly 2521 known errors exclusively in generated `.vercel/output`.
- **✅ MENUS-07B visual polish: complete locally.** Two screenshot comparison passes refined
  the existing generic CSS composition without changing markup, assets, canonical data, routes,
  replacement overrides, dependencies, or hydration. The sheet maximum grows from 640 to 680 px;
  its content-driven desktop height decreases from about 1253 to 1196 px. The complete cherub
  asset remains centered and uncropped at 288 px (previously 304 px), with tighter hero spacing.
  Desktop item names/prices grow from 16 to 18 px, section headings from 32 to 36 px, and social
  copy from 15.2 to 17 px; narrow-screen typography retains its existing sizes. Attribution
  spacing is reduced while preserving the official logo. The existing right paper moves upward
  and outward, upper-right halftone fills the empty region, and tablet decoration is quieter.
  Visual and overflow checks pass at 320, 375, 430, 1024, 1280, and 1440 CSS px, plus both 767
  and 769 px around the tablet target. This session's browser zoom is 80%; viewport rounding
  prevents exactly 768 px, and exported screenshot pixels differ from CSS viewport dimensions.
  Every measured `scrollWidth` equals `clientWidth`; EN/ES/FR content, keyboard focus, heading
  order, accessible labels, and touch targets remain usable. Mobile footer access was verified
  by scrolling separately because the full-page screenshot tool truncates its bottom at this zoom.
  No animation or transition was added; reduced-motion emulation and cross-browser QA remain
  unverified. Typecheck (189 files), 37 tests, 78-page build, source lint, scoped formatting, and
  diff-check pass. Global lint retains the same 2521 generated `.vercel/output` errors.
- **✅ MENUS-07C final typography: integrated and certified locally.** Menu display typography
  now resolves directly to Web's canonical `var(--font-family-display)` token, which aliases
  the existing Cinzel/editorial fallback stack. This reuses Web's current loading state;
  Cinzel itself remains unbundled under the separate site-wide font contract.
  Body/UI uses `"Quicksand Variable"` from `@fontsource-variable/quicksand` 5.3.0, imported only
  by the Menu page. The dependency and lockfile were already committed at this phase's clean
  starting HEAD; `pnpm add` confirmed the installation without changing those files.
  The build emits three subset WOFF2 files and includes their font-face CSS on Menu routes,
  while Home does not import it. Browser font checking confirms the configured Quicksand face
  is loaded; computed dish/price typography uses that family and headings use the Web stack.
  MENUS-07B geometry and sizing require no correction. Desktop sheet height remains about
  1196 px. Visual comparison covers 375, tablet 769 (closest practical to 768), and 1440 px;
  overflow measurements pass at 320, 375, 430, 767/769, 1024/1025, 1280, and 1440 CSS px.
  EN/ES/FR retain all products, localized prices, and controls, including narrow 320 px.
  Existing full-replacement tests remain intact; updated typography expectations pass with all
  37 tests. Typecheck (189 files), 78-page build, source lint, scoped formatting, and diff-check
  pass. Global lint retains the known 2521 errors in generated `.vercel/output`.
  TAN Ashford is no longer approved or required; the Menu typography asset blocker is resolved.
- **✅ Menu currency label: explicit CAD in every locale.** The shared price formatter uses
  currency-code display while retaining locale decimal separators and placement. EN renders
  `CAD 20.00`; ES/FR render `20,00 CAD`. All seven canonical amounts remain unchanged.
  Existing formatter and built-route tests pass (37 total); typecheck, build, scoped lint,
  formatting, and diff-check pass. Browser checks retain zero horizontal overflow from 320
  through 1440 CSS px (tablet sampled at 767), including ES/FR at 320 px.
- **⏳ MENUS-07 final visual acceptance remains pending.** No approved botanical artwork exists, so
  the literal flower is omitted while CSS atmosphere supplies the surrounding balance.
  The official stacked Mosaïque asset and taller cherub produce different proportions from
  the mockup; unapproved taglines are intentionally absent and prices retain locale-aware CAD
  formatting. Literal botanical fidelity, cross-browser and assistive-technology
  acceptance remain open; MENUS-07A does not certify pixel-perfect identity or close all of MENUS-07.

### Amante o Amigo Event Link Page V1

- **✅ Step 1 — typed data and i18n foundation complete locally.** The feature owns its AOA
  configuration, canonical `event-slot-07` relationship, approved destinations, EN/ES/FR copy,
  and empty past-edition and sponsor collections. None of the later actions render yet.
- **✅ Step 2 — routes and visual shell complete locally.** `/amante-o-amigo`,
  `/es/amante-o-amigo`, and `/fr/amante-o-amigo` render one static Astro page composition using
  BaseLayout metadata and the existing locale registry. The shell derives Alfajores Fleur's
  six visual roles, 680 px paper surface, dark print atmosphere, and existing Cinzel/Quicksand
  typography without changing Menu, Tree, Event Detail, or the global theme. At this phase it
  rendered only the AOA logo, canonical event name, localized slogan, and landing description.
- **✅ Step 3 — Brand + Reusable Language Control** is complete locally.
  The brand is a feature-owned Astro component. A separate Event Link language control uses
  core locale helpers, ordinary EN/ES/FR links, localized accessible names, and Alfajores-derived
  presentation without changing Menu, Tree, Event Detail, or the six semantic visual roles.
  V1 accepts that static language links do not preserve query strings or fragments added after
  build; the core helper still preserves them when supplied in its URL input. No Event Link client
  JavaScript is added. At this phase no upcoming-event, ticket, social, menu, gallery, producer,
  or sponsor UI was rendered.
- **✅ Step 4 — Upcoming Event Card + JassPass CTA is complete locally.** A reusable Astro card
  receives a locale-prepared view model from Event Link, reusing the canonical Event title and
  approved AVIF/WebP cover, Events descriptions and image alternatives, and the existing AOA
  edition and ticket data. It renders localized date and time, Lola Bar and Montréal, and a
  localized external ticket link without hydration or new dependencies. The six requested
  viewport widths passed overflow checks; EN/ES/FR content, keyboard focus, and Menu, Event
  Detail, and Tree routes passed browser checks. The live Paula page no longer exposes its
  upcoming card, so visual comparison is limited to the supplied information pattern. Runtime
  reduced-motion emulation remains unverified; this card introduces no animation. At this phase,
  share, social, menu, gallery, producer, and sponsor UI remained deferred.
- **✅ Step 5 — Existing Menu Entry is complete locally.** A reusable Event Link action row
  receives the approved absolute Spanish Alfajores URL and localized EN/ES/FR labels from the
  selector, and navigates in the same tab. It follows the ticket card as a quieter secondary
  action, reusing AOA visual roles and Iconoir icons without client JavaScript or dependencies.
  Browser checks at 320, 390, 430, 768, 1024, 1280, and 1600 px passed overflow, French copy,
  spacing, and keyboard-focus checks; Menu, Event Detail, and Tree remain unchanged. Share,
  social, gallery, producer, and sponsor UI remain deferred.
- **✅ Step 6 — Social Networks is complete locally.** Event Link now renders the approved
  Instagram profile after the menu as a feature-owned Astro section. The selector passes the
  canonical profile and display handle to a reusable component with typed platform-to-Iconoir
  mapping, localized section heading and new-tab notice, and an empty-collection guard. The
  action remains secondary to JassPass and uses AOA's existing visual roles. Browser checks of
  EN/ES/FR content, keyboard focus, accessible new-tab notice, and the neighboring Menu, Event
  Detail, and Tree routes pass. Overflow checks pass at 320, 390, 430, 768, both sides of 1024,
  1280, and 1600 CSS px. The browser's 80% zoom limits full-frame screenshot comparison at narrow
  widths; runtime reduced-motion emulation remains unverified, though this step adds no animation.
  No share, gallery, producer, sponsor, client JavaScript, dependency, or route was added; Step 7
  remains deferred.
- **✅ Step 7 — Reusable Share Infrastructure + Event and Global Share is complete locally.**
  One feature-owned Astro share component and a small scoped script render two independent,
  deterministic dialog instances. The Upcoming Event card shares its approved localized edition
  details and JassPass destination; the brand area shares the recurring AOA experience at the
  current locale's canonical landing path. Both offer copy-link, X, Facebook, WhatsApp, LinkedIn,
  email, and optional native Web Share from an accessible dialog. The script handles focus return,
  Escape/backdrop dismissal, scroll restoration, and clipboard fallback without hydration or new
  dependencies. Tree's established share implementation remains untouched. EN/ES/FR payloads and
  generated DOM pass tests, and browser checks cover both actions, Tree regression, and 320–1600 px
  widths including a 320 × 480 scrollable dialog. OS clipboard contents and the native share sheet
  could not be independently inspected; runtime reduced-motion emulation remains unverified, though
  Step 7 introduces no motion. Gallery, producer, and sponsors remain deferred.
- **✅ Step 8 — Gallery Directory / Past Editions architecture is complete locally.** A
  feature-owned Astro component consumes a localized selector view and uses native
  `<details>/<summary>` with direct edition links, optional formatted dates, and a singular/plural
  gallery count derived from the record collection. Root-relative gallery destinations use the
  locale-aware helper; off-site destinations open in a new tab with an accessible notice. The
  approved production `pastEditions: []` rendered no section at that checkpoint; the later
  section-hierarchy addendum supersedes this empty-state behavior. Test-only one- and
  three-edition fixtures exercised the populated component, including long French labels,
  keyboard disclosure, link targets, and 320/390/430 px widths; the temporary fixture route was
  removed before the final 84-page build. Production AOA passed overflow checks at 390, 430, 768,
  1024, 1280, and 1600 px, with both share actions, Instagram, Menu, Event Detail, Tree, and
  language routes intact. The component adds no gallery images, lightbox, client JavaScript,
  dependency, motion, producer, or sponsors. Runtime reduced-motion emulation remains unverified;
  there was no Gallery Directory animation to vary at that checkpoint.
- **✅ Photo Gallery accordion adapted from PC React `/tree` locally.** The historical
  `EventGroupCard` in `EventAccordionList.tsx` (before PC React commit `7f9f762`) informed the
  rounded card, icon, count, chevron, and expanding panel. `EventLinkAccordion.astro` uses native
  disclosure for Photo Gallery, which starts collapsed with the Amante o Amigo logo.
  The Menu link shares the gallery card’s surface, icon tile, and typography.
  Events uses the full event card. Supported browsers animate the gallery panel when
  reduced motion is off.
- **✅ Step 9 — Produced by MOSAÏQUE attribution is complete locally.** The Event Link
  selector prepares the existing producer identity and approved EN/ES/FR label for one
  feature-owned Astro attribution component. It uses the registered official MOSAÏQUE logo,
  locale-aware same-tab home link, and a decorative logo alternative because the visible label
  already names the producer. Its centered proportions and microcopy derive from the Alfajores
  Menu attribution, which remains untouched. The optional location is omitted because it is not
  part of the producer contract. EN/ES/FR static output, keyboard focus, 320–1600 px overflow,
  and visual-family comparison pass. No sponsor, gallery record, schema, route, client script,
  dependency, or shared Menu change was added. Runtime reduced-motion emulation remains
  unverified; this step adds no animation.
- **✅ Step 10 — Sponsors foundation / empty-no-render verification is complete locally.**
  The existing `EventLinkSponsor` contract remains limited to stable ID, name, logo asset ID,
  and optional HTTPS URL. AOA's approved `sponsors: []` produces no sponsor heading, container,
  list, logo, placeholder, accessible landmark, or schema in EN/ES/FR static output. Focused
  tests protect this behavior and the separate MOSAÏQUE producer attribution. Sponsor labels,
  projection, and visual components remain deferred until real records and design requirements
  are approved; no client JavaScript, dependency, route, or production content was added.
- **✅ Step 11 — Final responsive, accessibility, and functional QA is complete locally.**
  EN/ES/FR content, locale links, canonical event data, both independent share dialogs, copy
  destinations and announcements, provider URLs, focus return, keyboard order, empty gallery and
  sponsor states, image loading, and neighboring Menu, Event Detail, and Tree routes passed browser
  checks. All nine requested viewport and short-height cases passed page and dialog overflow,
  touch-target, and scrollability checks. A localized CSS fix restores the intended 14 px provider
  label size after the inherited-font shorthand had overridden it and caused slight text overflow
  in the 320 px French share dialog. Native OS share-sheet completion and runtime reduced-motion
  emulation were unavailable; the fallback actions remain usable, and Step 11 adds no animation.
  No product content, route, dependency, sponsor UI, or gallery record changed.
- **✅ Step 12.1 — Share bfcache lifecycle closure is complete locally.** `pagehide` now retains
  each Share instance's listeners when the document is eligible for bfcache, while clearing its
  status timer and closing an open dialog with scroll state restored. A non-persisted pagehide
  still aborts listeners. Chrome back-navigation checks exercised both Share payloads, Copy,
  Escape, backdrop, focus return, repeated navigation, and an open-dialog departure; 320, 390,
  and 1280 px checks passed, including French provider labels at 320 px. The browser tooling did
  not expose `pageshow.persisted`, so actual bfcache restoration was not independently confirmed.
  The static lifecycle defect is closed; no Tree, SEO, route, content, CSS, or dependency changed.
- **✅ AOA reference-driven visual restructure implemented locally.** The landing now opens with a
  small global Share control, localized Events heading, open Social events category, and a closed
  event row showing approved venue/date/time. Two native disclosures reveal the existing cover,
  description, metadata, and a JassPass-plus-icon-Share action row without changing routes,
  payloads, provider logic, or product data. EN/ES/FR browser checks, keyboard open/close,
  Share dialogs, and collapsed/expanded overflow checks at 320–1600 px passed. The supplied
  Paula captures were unavailable as inspectable image files, so direct pixel-fidelity comparison
  remains pending review; the described three-state hierarchy was verified visually.
- **✅ AOA three-section hierarchy addendum implemented locally.** Events, Photo gallery, and
  Social media now share one centered heading rule and section rhythm in that order. The Gallery
  selector always prepares a view: an empty approved `pastEditions: []` renders a localized,
  non-interactive mini-card without fake links or editions; real editions retain the existing
  native disclosure, derived singular/plural count, and localized direct links. Menu remains a
  separate approved action after the three sections; empty sponsors remain hidden. EN/ES/FR
  output, responsive layout, and keyboard behavior were revalidated without new client code or
  dependencies. Direct comparison with the unavailable Paula image files remains pending.
- **✅ AOA share-modal visual update implemented locally.** Both Share dialogs now use a centered
  AOA mini preview card, a prominent full-width Copy action, and circular provider icons with
  labels. Event Share shows the approved localized date/time, Lola Bar, Montréal, and JassPass
  destination; Global Share keeps its landing destination and slogan. The existing payloads,
  provider links, copy behavior, focus return, and dialog script remain intact. EN/ES/FR output,
  320–1280 px layout, short-height scrolling, and Escape/focus behavior were checked locally.
  Pixel comparison with Paula's second screenshot remains pending because the image file was not
  available to inspect in this task.
- **✅ AOA main-card glass treatment implemented locally.** The existing paper gradient on the
  Event Link sheet now uses a mostly opaque cream base, subtle translucent border and shadow,
  and a soft backdrop blur. Card geometry, nested surfaces, content, Share dialogs, routes, and
  interactions remain unchanged. Browser checks at 320–1280 px found no horizontal overflow;
  expanded-event and Share focus behavior passed at 320 px. The earlier reference screenshots
  were not available as image files for direct pixel comparison.
- **✅ AOA Share glass styling implemented locally.** Both existing Share dialogs now use a
  translucent warm panel with backdrop blur, a lighter frosted preview, a softer page overlay,
  translucent close and provider controls, and the unchanged solid Copy action. The dialog
  structure, payloads, providers, and script remain unchanged. Local browser checks cover
  320 × 480 through desktop, short-height keyboard scrolling, Global and Event Share, Copy
  feedback, Escape, and focus return. Direct pixel matching remains unverified because the two
  referenced screenshots were not available as inspectable image files in this task.
- **✅ AOA section order and icon refinement implemented locally.** Events, Menu, Photo gallery,
  Social media, and the Mosaïque attribution now render in that order. The Events category uses
  the existing Iconoir calendar; the compact event row uses the approved AOA logo. Menu has a
  localized heading and Iconoir cutlery; Gallery uses Iconoir media-image in both populated and
  empty states. Existing destinations, content, disclosures, Share, and SEO remain unchanged.
  EN/ES/FR output tests and visual checks at 320, 390, 430, 768, and 1280 px passed without
  horizontal overflow; the expanded event, JassPass, Event Share, Escape/focus return, and empty
  gallery were checked locally. Direct screenshot matching remains pending because the cited
  reference images were not available as inspectable files for this refinement.

- **🟡 AOA hero typography refinement: description complete; title font pending.** Only the
  intro description now uses a 14–15 px responsive size, 38 rem maximum measure, unchanged 1.6
  line height, and balanced natural wrapping. EN/ES/FR render two description lines at 768,
  1024, and 1280 px, with readable natural wrapping at 320, 390, and 430 px and no horizontal
  overflow. The slogan and 24 px gap before Events remain unchanged. TAN ASHFORD has no local
  asset, font-face declaration, or approved import in the repository; the existing title class
  retains its current display font until an approved font file is supplied. No substitute,
  external download, font dependency, or speculative asset path was introduced. Share opening,
  Escape, focus return, and the browser console passed local checks. Title-font visual acceptance
  remains pending; this refinement adds no motion.

- **✅ AOA Alfajores postcard background implemented locally.** The existing Menu's three CSS
  paper stamps are reproduced within Event Link's decorative atmosphere, preserving its exact
  wine gradient, perforated edges, inset texture, sizes, offsets, rotations, and tablet/mobile
  opacity rules. No raster asset exists or was added. The dark dotted backdrop and cream sheet
  styles remain unchanged; the clipped, aria-hidden, pointer-inert layer stays behind the sheet
  and native Share dialogs. Comparison with the published Alfajores page confirms the same
  decorative family. Overflow checks pass at 320, 390, 430, 768, 1024, 1280, 1440, and 1600 px;
  visual checks include mobile, tablet, and wide desktop. Both Share dialogs, Escape/focus return,
  and event disclosure pass locally. The generated Spanish Alfajores HTML is byte-identical to
  the pre-change build, with no Menu source changes. No client JavaScript, dependency, or motion
  was introduced.

- **✅ AOA static event / Gallery-only disclosure implemented locally.** Events now contains one
  immediately rendered, named article with its canonical cover, localized Social events eyebrow,
  title, description, date/time, venue, JassPass CTA, and compact Event Share. Both former event
  disclosures, compact row, chevrons, count labels, and their unused styles were removed; there
  was no event-toggle JavaScript. Gallery retains its non-interactive empty state and native
  disclosure only when editions exist. A temporary two-edition fixture verified rendered links,
  counts, Enter open/close, visible keyboard focus, and narrow layout without inline photos; its
  route was removed before the final build. EN/ES/FR passed 320, 390, 430, 768, 1024, and 1280 px
  checks without horizontal overflow; cover ratio and CTA/Share alignment are preserved. Both
  Share dialogs and focus return pass; their generated markup and the Menu/Tree HTML match the
  pre-change output. Reference image files remain unavailable for exact screenshot matching.
  No dependencies, hydration, or motion were added. This supersedes the earlier nested-event
  disclosure and compact-row decisions above.

- **✅ AOA compact event card implemented and visually compared locally.** The supplied Paula
  screenshot now guides a compact, static event preview: the existing AOA angel sits centered in
  a short ivory visual panel; the approved localized slogan replaces the long event description.
  Smaller type, padding, and metadata spacing reduce the Spanish card to approximately 370–396 px
  across the requested widths. Venue and city share one line; Spanish time uses the requested
  12-hour format. The wine JassPass CTA remains dominant beside a secondary 44 × 44 px icon-only
  Share button. AOA typography, palette, and the existing sheet width remain intentional brand
  differences from the reference. This supersedes the cover-photo treatment in the preceding step.
  EN/ES/FR pass 320, 390, 430, 768, and 1024 px overflow checks; screenshots were also reviewed at
  desktop 1280 px. Keyboard Share opening, Escape, visible focus return, and console checks pass.
  Share payloads, other sections, routing, and SEO remain unchanged. No motion was introduced;
  runtime reduced-motion emulation remains unavailable in the in-app browser. Build, 45 tests,
  lint, typecheck, scoped formatter, and diff-check pass. Changes remain local, without commit/push.

- **✅ AOA Gallery first-edition link complete locally.** The native `details`/`summary`
  card shows a collection-derived singular count, a localized description, and one compact nested
  row with the existing AOA angel logo and localized First Edition label. The owner-confirmed
  first-edition details now render as a compact title with ordinal, followed by Lola Bar Montréal,
  Friday 9 October 2026, and the 19:00 start time, localized for EN/ES/FR. Its approved Pixieset
  `galleryUrl` makes the full row a one-click external link with the directional arrow and
  localized new-tab notice. Enter/Space disclosure, focus, EN/ES/FR content, and 320–1280 px open-state
  overflow checks pass. Events remains an always-visible static card; Menu, Social, Share, and
  producer sections are unchanged.

- **✅ AOA official TikTok profile added locally.** The existing typed social collection now
  lists Instagram followed by the approved TikTok `@amanteoamigo.mtl` profile with the clean
  `https://www.tiktok.com/@amanteoamigo.mtl` URL. The existing selector, social card, Iconoir
  icon mapping, localized new-tab notice, and Share providers remain unchanged. EN/ES/FR browser
  checks at 320, 390, 430, 768, 1024, and 1280 px found equal card heights and aligned arrows,
  no horizontal overflow, and a clean console. TikTok keyboard focus, visible outline, 44 px+
  target, semantic link, and decorative icon passed. Static tests protect profile order, exact
  clean destination, and absence of other official networks. No dependency or motion was added;
  changes remain uncommitted.

- **✅ AOA inner event-information glass treatment implemented locally.** The compact event card
  now groups its existing logo, category, title, slogan, date/time, and venue in a rounded inner
  surface that shares the live Share preview's translucent ivory-to-paper gradient, fine light
  border, 8 px backdrop blur, and restrained shadow. Centered information and a smaller logo
  bring the two surfaces into the same visual family without increasing card height; the wine
  ticket CTA and secondary Share control remain outside the new inner surface. Browser comparison
  covered the open Event Share preview and main card at narrow mobile, mobile, and desktop. All
  EN/ES/FR layouts pass 320, 390, 430, 768, 1024, and 1280 px without horizontal overflow;
  French 320 px keeps the two actions vertically centered. Generated event copy, CTA markup, both
  Share dialogs, and Share trigger markup match the pre-change output. Both dialogs still open
  with Enter and close with Escape while returning visible focus. No data, routing, dependency,
  or motion changed; runtime reduced-motion emulation remains unavailable.

- **✅ AOA single-surface event card refinement implemented locally.** The former paper outer
  border/background and inset glass wrapper were removed. The existing warm translucent glass
  gradient now belongs to the semantic event article itself, enclosing the logo, localized event
  information, metadata, wine JassPass CTA, and compact Share trigger within one rounded silhouette.
  Two restrained wine-tinted internal rules separate the slogan, metadata, and actions without
  adding another card. EN/ES/FR browser review at 320, 390, 430, 768, 1024, and 1280 px found no
  horizontal overflow; mobile and desktop screenshots confirm the unified composition. Event and
  global Share still open by keyboard and close with Escape, event focus returns visibly, Gallery
  disclosure remains native, and the browser console is clear. The AOA logo, content, destinations,
  Share payloads/modal, other sections, and motion remain unchanged. This supersedes the preceding
  nested inner-glass treatment while preserving its approved visual palette.

- **✅ AOA Share triggers use the reference's connected-node icon.** Both global and event-card
  Share buttons now render the existing Iconoir `ShareAndroid` shape in place of the upload-style
  `ShareIos` glyph. Their accessible labels, controls, dialogs, destinations, focus behavior, and
  button treatments remain unchanged; the Tree Link Share control is outside this local change.

- **✅ AOA producer location added below the Mosaïque logo.** The Event Link attribution now
  repeats the Menu's small Iconoir location line and the canonical `Montréal, Québec` business
  location beneath its existing linked logo. The same type scale, tracking, and icon size are
  retained with AOA's wine color; the logo link and all other sections remain unchanged.

### Tree Link V1

- The Instagram, TikTok, and Facebook cards now link to the approved Mosaïque destinations
  in all three locales.

- **QR entry.** The printed `/tree` URL redirects to `/es/tree/`. English Tree content
  lives at `/tree/en/`, which preserves the separate English version for links and metadata.

- **✅ Step 1 — diagnostic complete.** The public link-in-bio surface was scoped against the
  supplied Paula references, the existing Mosaïque architecture, confirmed business content,
  locale routing, and native sharing/accessibility contracts before implementation.
- **✅ Step 2 — implementation and sample reconciliation complete locally.** `/tree`, `/en/tree`,
  and `/fr/tree` now render one feature-owned Astro composition with localized metadata and copy,
  no shared Navigation or Footer, no React island, no `client:*` directive, and no hydrated runtime
  dependency. The former temporary migration sample informed the product reconciliation without
  becoming a production dependency and was removed in Step 4.
- The implementation translates the sample's centered profile shell, prominent share trigger,
  section hierarchy, disclosure, vertical action cards, and share preview into Mosaïque's semantic
  cream/black/tan palette, Cinzel/Montserrat type roles, restrained radii, and approved logo. It
  does not reuse Paula photography, social destinations, event claims, color system, React state,
  or glassmorphism.
- Step 2 initially limited Tree Link collaborators to Latinova. Step 3 supersedes that assumption;
  Tree Link now consumes the Footer's complete canonical collaborator collection without copying
  names, URLs, logo declarations, or identifiers.
- Sharing uses one native modal `dialog`, canonical localized URLs, Clipboard API with a legacy
  local fallback, Web Share with a copy fallback, and valid X, Facebook, WhatsApp, LinkedIn, and
  email targets. Native focus containment, Escape/backdrop/close-button dismissal, scroll locking,
  focus restoration, status announcements, and translated accessible names are preserved.
- **✅ Step 3 — Content & Constants complete locally.** Structural configuration owns the
  three pending event-slot IDs and the Instagram, TikTok, and Facebook IDs with explicit `null`
  destinations. Feature i18n owns every localized heading, description, label, pending state,
  sharing message, accessibility label, and metadata string for ES / EN-CA / FR-CA. Mosaïque
  identity and location remain stable configuration, while Tree Link references the exact
  `collaborators` collection used by Footer. The four current records—Hey PC, Pharus Creative,
  Microverse Solution, and Latinova—retain their canonical logos and approved external URLs.
  No real event, date, venue, media, ticket link, social URL, campaign copy, production domain, or
  OG image was invented.
- **✅ Step 4 — Visual Fidelity + UX/Performance Audit + Sample Cleanup + V1 Freeze complete
  locally.** The final fidelity pass corrected narrow-mobile action-card density, collaborator list
  semantics, vertical-logo containment, optimized collaborator delivery through Astro Assets,
  active/hover feedback, copy-status reset, and natural EN-CA / FR-CA phrasing while preserving
  the sample's composition, hierarchy, disclosure, card anatomy, and sharing model in Mosaïque's
  visual language. The temporary sample and its ESLint/TypeScript exclusions are removed with zero
  residual reference or production import.
- **Post-freeze local theme enhancement complete.** Tree Link now keeps its approved light surface
  on a dedicated night-green canvas and adds a mirrored 44 px light/dark control opposite Share.
  Dark mode remaps the feature's semantic colors to the established Contact black/white treatment,
  including cards, agenda, collaborators, and the share dialog. The system color-scheme preference
  supplies the initial theme and remains live until the visitor makes an explicit choice; that
  choice then persists through a local browser key. A minimal head script applies the resolved
  theme before the Tree Link paints, and all three locales retain translated action labels with no
  island or duplicated render tree.
- **Post-freeze card and brand-icon refinement complete.** Social cards now render the official
  Instagram, TikTok, and Facebook paths from the data-only `simple-icons` package; Instagram keeps
  the approved brand gradient, Facebook its canonical blue, and TikTok a recognizable light/dark
  treatment. Social marks and canonical collaborator logos sit on transparent wells. Collaborator
  cards reuse the action-card column proportions, spacing, typography, trailing control, surface,
  and border language, while a lower-amplitude standard-duration hover preserves clear feedback
  without an abrupt lift. The website card is now the hierarchy's single warm-gradient highlight,
  while the redundant Discover heading and its localization keys are removed without leaving an
  orphaned labelled region.
- Post-cleanup production-preview validation passed at `320 × 800`, `390 × 844`, `768 × 1024`,
  `1440 × 900`, and `1920 × 1080` with zero measured horizontal overflow. ES / EN-CA / FR-CA,
  agenda keyboard operation, modal sizing and scrolling, copy feedback and reset, backdrop and
  Escape dismissal, focus restoration, Web Share cancellation, localized canonical sharing URLs,
  touch targets, four optimized collaborator logos, and clean browser console passed. Runtime
  reduced-motion emulation remains unavailable in the current browser; the compiled global and
  feature media-query resets plus the immediate JavaScript close path passed source inspection.
- Final scoped Prettier, tests (8/8), lint, typecheck, production build (75 pages / 1,213 optimized
  image outputs), and diff-check pass. Tree Link V1 is frozen locally; official social URLs, real
  event records, an approved OG image, and final `SITE_URL` remain honest non-blocking content or
  deployment inputs.

### UI 0.2.0 Web Migration (UI-14)

- Web now pins the GitHub Packages release `@mosaique-evenements-inc/ui@0.2.0` and
  continues to consume only its public `tokens.css` export. The package's optional
  foundation and recipes remain unimported because Web already owns its reset, forms,
  controls, and cinematic CTA behavior.
- Shared sans, body, and caption contracts back equivalent Web roles. Cinzel/display,
  editorial scale, navigation, compact labels, and marketing CTA typography remain
  Web-owned. No font files or external delivery were added; actual rendering continues
  through platform fallbacks until approved assets exist.
- Quote controls identify their existing 60px minimum as shared `comfortable` density.
  Validation borders and messages use shared error semantics with a dark-surface
  contrast adaptation; form markup, validation, focus, and submission behavior are
  unchanged.

### Registry Consumption (EP-07)

- UI 0.1.0 is published on GitHub Packages; Web pins the registry version and no
  longer resolves a sibling tarball. All nine CSS files match the approved artifact.
- Actions read access was confirmed. A clean install with an empty store and frozen
  lockfile passed, along with lint, typecheck, build (72 pages), and diff-check.
- Integration is being completed on `temp/pre-library` by explicit user decision;
  `main` and its existing design history remain unchanged. Earlier EP-05/06 entries
  describe historical preparation states, superseded by this registry integration.
- Registry runtime sanity passed on Home, About, Contact, Gallery, Event Detail
  and Service Detail at 390/1440px. About gutters, Footer 160ms/standard easing,
  Contact overrides, 12px/16px navigation blur and 16px form surface blur are intact;
  `--space-28` remains undefined and no horizontal overflow was observed.

### Shared Foundation Release Preparation (EP-06)

- Release configuration and runbooks prepared; no publication, registry migration,
  version change, commit, or push. Web retains its validated tarball dependency.
- Both repositories route the organization scope through credential-free `.npmrc`
  files. UI has a manual, main-only publish workflow; Web's future read-authenticated
  CI setup and exact-version migration are documented in `SHARED_FOUNDATION.md`.
- No CSS or token integration changes in this phase. EP-05's Chrome computed-style,
  visual, and interaction evidence remains applicable; Safari/WebKit remains unverified.
- Remote package visibility, version availability, and Actions access must be
  verified during the authorized publication phase before switching Web to registry.

### Shared Foundation Package Integration (EP-05)

- **Implementation and local validation: complete.** EP-06 is not implemented.
- Web consumes the real local `@mosaique-evenements-inc/ui@0.1.0` tarball through
  `tokens.css`. Shared colors/focus, spacing, radii, layers, non-cinematic motion,
  blur, and max-reading now come from the package. A reference-only Tailwind
  adapter preserves utility names without runtime token duplication.
- Typography, the existing reset, cinematic vocabulary, section rhythm,
  max-content/grid/sticky geometry, and Contact overrides remain Web-owned.
  Known unresolved `--space-28` and `--font-weight-regular` references are unchanged.
- Chrome baseline/final validation covers Home, About, Contact, Gallery, Event
  Detail, and Service Detail in ES/EN/FR at 390, 768, and 1440px (54 cases).
  All 16,473 sampled elements preserve the measured computed styles, with no
  runtime errors, broken loaded images, or horizontal overflow. Forty-five
  screenshots match immediately; the nine video/entrance-sensitive cases also
  match exactly with synchronized media and reduced motion enabled from load.
- About gutters remain 20px / 30.72px / 57.6px. The installed package and build
  retain Tailwind utility generation. Lint, typecheck, production build (72 pages),
  and diff-check pass. WebKit is unavailable in the local Playwright installation.
- Before/after interaction checks pass at all three widths: mobile menu/Escape,
  custom select, calendar, Contact colors, footer timing, optical blur, reduced
  motion, and sampled Home scroll states. Topbar blur remains 12px below 768px
  and 16px at 768/1440px; select/calendar/toast remain 16px. No external form
  submission was performed.
- The dependency and lockfile intentionally reference a temporary sibling `.tgz`;
  this is not a release-ready registry dependency. See
  [Shared Foundation Integration](SHARED_FOUNDATION.md) for reproduction and release
  handoff. No package source changes, version changes, publication, commit, or push.

### Service Detail Fluid Desktop

- **Implemented and validated locally.** Only the existing Service-owned `min-width: 64rem`
  rules change. The editorial rail now varies between 26% and the original 28%, with fluid
  inline padding and a remaining-space media track. The title follows its actual content
  container through `cqi`, retaining the wide type-to-column ratio and height-aware ceiling.
- The fixed-height narrative previously sent all remaining space above the CTA through
  `margin-block-start: auto`. A bounded, fluid narrative end margin now shares that space below
  the action on compact desktops, while preserving the 1920px baseline. Title-to-description
  spacing also follows the content width. At 1280px, the French organization CTA gap falls from
  261px to 153px and featured media gains 26px; the title remains three lines. At 1920px,
  media changes by less than 4px, title height by less than 2px, and CTA geometry is unchanged.
- Chromium before/after comparison covered 108 cases across ES/EN/FR, long/short/medium service
  titles, and 1920, 1680, 1536, 1440, 1366, 1280, 1024, 1023, 900, 768, 390, and 320px.
  All 45 tablet/mobile cases preserve measured header, title, description, CTA, divider, and
  media geometry exactly. A further 114 progressive resize checks from 1920 to 1024px at
  900px/720px heights keep the French stress-test title on three lines without collisions.
- All eight services passed 72 additional locale/desktop checks, including loaded featured
  images and accessible CTA placement. Sticky scroll states, keyboard focus, gallery lightbox,
  reduced motion, and browser console checks passed. Visual captures were compared at wide,
  compact, tablet, and mobile sizes; native Safari/device testing remains unverified.
- Existing breakpoints, 16:9 media framing, `object-fit: cover`, animation rules, assets,
  content, translations, routing, Header, Footer, Home, and Event Detail remain unchanged.
  Scoped Prettier, lint, typecheck, build (72 pages), and diff-check passed. No automated test
  script is configured. No commit or push.

### Localized Event Names and Collaboration

- Events `event-slot-01` / `nossa-copa` and `event-slot-02` / `baila-da-zaza` now expose
  localized public titles in ES, EN-CA, and FR-CA, including Home, Gallery, related previews,
  About captions, media descriptions, accessibility labels, and inherited SEO/Open Graph titles.
- Those two canonical records keep the `collaborator` relationship. Amante o Amigo and Latino
  Fake Mariage now declare `producer`; all other events omit a relationship. Event Detail renders
  either localized label in one informational Text badge between the title and description, using
  the same icon, caption, spacing, and accent tokens.
- **Collaboration mark UI refinement complete locally:** the previous full-column rules are
  replaced by a fit-content, thin accent outline with an existing Iconoir Sparks icon, caption
  uppercase text, black surface, and the same rounded radius as action buttons (`--space-16`). The icon is decorative;
  the mark has no interaction, hover treatment, or focus stop. Data and translations are unchanged.
- Before/after Chromium checks passed for both collaborations and Baby Shower in ES/EN/FR at
  1280, 900, 768, 390, and 320px. French wraps without reducing its caption size. Titles and media
  dimensions are unchanged; the non-collaboration header geometry is identical. Reduced motion,
  static hover appearance, and contrast were also verified. Structural dividers remain intact.
- Chromium checks passed across 1280, 900, 390, and 320px widths in all three locales, plus
  short-desktop/reduced-motion checks. Captures confirmed readable titles/notices without horizontal
  overflow; Baby Shower header, title, and narrative geometry match the pre-change measurements.
- The static build contains six collaborator and six producer notices (two events per role across
  three locales),
  with no old public event names remaining in `src/` or generated output. Technical slugs, IDs,
  asset names, relationships, images, routing, global styles, and motion remain unchanged.
- Scoped Prettier, lint, typecheck, build (72 pages), and diff-check passed. No automated test
  script is configured; native Safari/device testing remains unverified. No commit or push.

### Home Service Contrast

- Home service-preview media now uses `brightness(0.85)` for 15% additional darkening behind
  titles. Text, controls, source assets, overlay animation, zoom, and layout remain unchanged.

### Testimonials Visibility

- **Temporarily hidden at the user's request.** The Testimonials import and render in Home
  Process are commented out. The component, content, translations, and styles remain intact
  for later reactivation; testimonials are not rendered in any Home locale.

### Process Photography

- **Implementation and local validation: complete.** Home Process replaces its decorative
  placeholder with `services/custom-packages/04.jpg`, owned by Home content and rendered through
  Astro Assets. Existing frame dimensions, overlay, sticky behavior, copy, and mobile hiding
  remain unchanged. The image is decorative and does not duplicate localized text.
- Scoped CSS adds 2.5% hover zoom and up to 4% scroll-linked zoom on separate image layers.
  Scroll zoom uses the existing native view-timeline pattern, with a static fallback in browsers
  without support; reduced motion disables both effects. Chromium verified progressive scroll
  scaling, hover reversal, unchanged frame geometry at 1280/900px, and unchanged hidden-media
  behavior at 390/320px. ES/EN/FR rendering and reduced motion passed. Native Safari is unverified.
- Scoped Prettier, lint, typecheck, build, and diff-check passed. No dependency, commit, or push.

### Black Primary Palette

- **Implementation and local visual validation: complete.** `--color-primary` now resolves to
  the existing `--color-black` (`#000000`) primitive. Secondary text, inverse backgrounds,
  accent foreground, and default/strong borders derive from primary rather than the removed,
  unused green primitive. Warm Tan remains the independent accent; no validation-state rules
  or media assets changed. No old green hex/RGB value, token consumer, or component hardcode
  remains in `src/`.
- Chromium before/after checks passed Home, About, Gallery, Service Detail, Event Detail,
  Contact, and an unknown 404 route at 1280×720, 900×900, 390×844, and 320×800. Sampled layout
  dimensions and visible labels are identical, with no horizontal overflow or runtime errors.
  Mobile navigation, footer, CTAs, and form validation remain legible. Five shared-button
  contexts pass resting/hover/keyboard-focus text contrast (18.7:1 or 21:1); focus outlines
  remain visible. No component foreground adjustment was needed. ES/EN/FR primary propagation
  and reduced-motion rendering passed. Physical devices and Safari remain unverified.
- Only color tokens and palette documentation changed; layout, typography, content, routing,
  assets, animation definitions, zoom, scroll behavior, and responsive rules remain untouched.
  Scoped Prettier, lint, typecheck, build, and diff-check passed. No automated test script is
  configured; no commit or push was performed.

### Service Image Integration

- **Implementation and local responsive validation: complete.** Seven service collections now
  import their existing JPG sources through Astro Assets from `organization`, `weddings`,
  `celebrations`, `venues`, `setup-and-logistics`, `furniture`, and `custom-packages`.
  Four approved cover renames standardize `main.jpg`; all 49 source-image hashes are unchanged.
- Canonical Service media feeds Home exclusively from each collection's `main.jpg`. Existing
  Service Detail galleries consume the 42 numbered secondary images in natural order, excluding
  the cover, through the existing gallery layouts and lightbox. Media labels reuse existing
  localized service titles; no translation dictionary or business copy changed.
- All eight IDs, slugs, ordering, descriptions, and CTAs remain unchanged. Corporate Events
  retains its exact legacy `events/fan-fest-club/main.jpg` media and empty gallery. No component,
  CSS, animation, zoom, sticky behavior, routing, Header, Footer, Hero, or Marquee was edited.
- Chromium checks passed Home and all eight details at 1280×720, 900×900, 390×844, and 320×800:
  image decoding, cover mapping, gallery order/counts, no horizontal overflow, and lightbox
  navigation/Escape/focus restoration. ES/EN/FR route smoke and reduced-motion Home smoke passed.
  Native Safari and physical-device validation remain unverified.
- Scoped Prettier, lint, typecheck, build (72 pages with Astro-generated AVIF/WebP derivatives),
  and diff-check passed. No stale cover names, obsolete folder references, or broken imports
  remain. No test script, dependency, commit, or push was added.

### Custom 404

- **Implementation and local visual validation: complete.** The thin `src/pages/404.astro`
  route renders Site Shell's `NotFoundPage.astro` through the existing cinematic BaseLayout,
  Navigation, Footer, and shared Button. The supplied transparent `404_not_found.png` remains
  unchanged, with intrinsic dimensions, natural aspect ratio, and a 704px maximum display
  width (90% of the content width on compact screens), reduced at the user's request.
  Localized message, CTA, alt text, and metadata live in the Site Shell dictionary.
  No new runtime, hydration, dependency, animation, or global style was introduced.
- **Reference comparison:** centered image, message, and capsule CTA follow the supplied
  composition. The supplied asset differs from the mockup illustration; the real Navigation
  and Footer intentionally retain their existing appearance and content rather than copying
  the mockup's alternative shell.
- **HTTP and localization boundary:** development and static preview return HTTP 404 without
  redirects for `/lostpage`, `/random-path-that-does-not-exist`, `/en/lostpage`, and
  `/fr/lostpage`. Development resolves the requested locale, but the static preview uses the
  single Spanish `404.html` fallback for all unknown paths, consistent with Vercel's static
  error-page contract. `/en/404/` and `/fr/404/` are localized static pages with their respective
  home CTAs and `noindex, nofollow`; direct requests to those existing pages return HTTP 200.
  Automatic locale-specific fallback in production remains pending hosting-level authorization.
  Vercel configuration, existing routing helpers, and shared metadata were not changed; no
  canonical points to Home. No deployed Vercel test was performed.
- **Validation:** Chrome dev/production screenshots and geometry checked at 320, 390, 430,
  768, 900, 1122, and 1440px in ES/EN-CA/FR-CA: full image, unchanged aspect ratio, zero
  horizontal overflow. Production checks passed for all three home CTAs, desktop language
  switching, mobile menu open/Escape-close, footer disclosure, visible keyboard focus,
  semantic landmarks, localized image alternatives, zero measured layout shift, and no
  JavaScript errors. Reduced motion preserves all content and the shared button's reduced
  transition. Native iOS Safari and Lighthouse were not run. Baseline and final build, lint,
  typecheck, scoped Prettier, and diff-check passed. No test script exists. No commit or push.

### Active Scope

- **Home:** `Eventos que ya tomaron forma` and the Astro-only cinematic Services sequence.
- **About:** the dedicated `/about` route, its animated typography hero, and full-bleed media mosaic.
- **Gallery:** `/gallery` and its generated category routes.
- **Event Detail:** the six generated `/events/[slug]` routes.
- **Service Detail:** Responsibilities 1–4 are implemented and validated locally in dev and the
  optimized preview build.
- **Domain normalization:** Responsibilities 1–3 of 3 are complete locally. The normalized
  Service, Event, category, media, selector, and integrity contracts are the only active domain
  source of truth; every current product surface remains behaviorally unchanged.
- Shared Navigation, Footer, layout, tokens, metadata, and asset infrastructure count only when a change is required to support or validate these scoped surfaces.
- Every other homepage section, absent section, deferred content concept, Storybook initiative, and unrelated business-asset request is outside the active roadmap and does not block acceptance or completion.

### Service Detail Domain

- **Responsibility 1 — Data Layer / Service Model: superseded by domain normalization.** The
  original seven-record Service Detail baseline and manually stored `relatedEvents` collection
  have been replaced by the canonical eight-Service model and derived Event relationships
  documented below.
- Service CTAs encode the handoff as `/contact?service={service.slug}`. Contact consumes only
  valid service slugs and leaves the default option selected for absent, empty, or invalid
  parameters.
- The closing Service Detail contact marquee now uses that same service-specific handoff as
  the header CTA, so either action preselects the current service in the Contact form.
- **Responsibility 2 — Service Detail Domain + Route: complete locally.** The independent
  `src/pages/services/[slug].astro` route resolves services by slug, uses the shared BaseLayout,
  Navigation, Footer, Heading, Text, and Button primitives, and renders a dedicated
  `ServiceHeader` with title, description, and the prepared Contact CTA. It does not import or
  branch Event Detail.
- **Responsibility 3 — Gallery + Related Events: complete locally.** `ServiceGallery` renders the
  explicit Service `featuredMedia` separately from its `gallery`, and
  `ServiceRelatedEvents` receives the Event records derived from canonical `Event.serviceId`
  relationships. Celebraciones resolves five approved Events, Bodas resolves Wedding R&R, and
  Services without Events render no related heading or spacing.
- **Responsibility 3 correction — Event Detail visual baseline: complete locally.** Service Detail
  now uses physically duplicated Service-owned copies of the Event Detail header, featured media,
  gallery/lightbox, related-event preview, and section CSS. The copies preserve the Event Detail
  grid, sticky boundaries, media geometry, spacing, lightbox behavior, and scroll-linked motion;
  only Service data, CTA, gallery source, and related-event responsibility differ. Event files,
  Event CSS, Navigation, Footer, Contact, and Home remain untouched.
- **Responsibility 4 — Service Detail Fidelity + Contact preselection: implemented locally.**
  Service Detail remains physically separate from Event Detail: `ServiceHeader`,
  `ServiceFeaturedMedia`, `ServiceGallery`, `ServiceLightbox`, `ServiceRelatedEventPreview`,
  `ServiceRelatedEvents`, `src/pages/services/[slug].astro`, and
  `src/styles/sections/service-detail.css` are Service-owned copies of the Event Detail
  composition with only service content, CTA, gallery source, and related-event responsibility
  adapted. Event components, Event CSS, Event data, Navigation, Footer, Contact layout, and Home
  remain unchanged. The Service route now preserves the copied chapter wrapper and overlay
  Navigation surface required by the Event `28/72` composition. The empty related-events branch
  renders no heading or spacing.
- Contact preselection derives option metadata from `servicesContent.items`: `/contact?service=`
  matches the service slug while the submitted option value remains the existing stable service
  ID, preserving the payload and submit transport. Empty, missing, and invalid values fall back
  to `Selecciona una opción`.
- **R4 visual and responsive validation:** browser comparison against `/events/nossa-copa`
  confirmed the same desktop `28/72` rail, `100svh` chapter/header, `16:9` featured media,
  sticky desktop header, mobile natural-flow switch, and compiled scroll-linked frame/media
  timelines. At `1280 × 720`, both pages resolve columns to approximately `354.19 / 910.80px`
  and featured media to `907.59 × 510.52px`; `900 × 900`, `390 × 844`, and `320 × 800` preserve
  the corresponding Event geometry without horizontal overflow. Differences in title wrapping,
  header height on compact screens, and final chapter length are authorized consequences of the
  longer Service title, CTA, pending featured media, empty gallery data, and derived related-event
  content.
- **R4 Contact validation:** `/contact?service=eventos-corporativos` selects “Eventos
  corporativos” while retaining `service-03` as the submitted value. Missing, empty, and invalid
  query values retain `Selecciona una opción`. Dev and optimized preview return equivalent
  results.
- **R4 technical validation:** `pnpm build`, `pnpm lint`, `pnpm typecheck`, and `git diff --check`
  pass; the current build emits all eight Service Detail routes and preview reports no console warnings or
  errors. The optimized CSS retains the copied reduced-motion branch that removes media/gallery
  transforms, timelines, sticky takeover, and hover/lightbox motion; runtime media emulation was
  unavailable in the integrated browser, so that specific state is verified from compiled CSS
  rather than claimed as a runtime screenshot.
- **Service header constraints refined locally.** The Service-owned desktop and tablet header now
  constrains localized titles to its `28%` rail with width- and height-aware type scaling plus a
  defensive wrapping boundary. Its narrative uses a smaller description scale and reserves the
  remaining header space for the commercial CTA, keeping that action anchored above the bottom
  divider without expanding the `100svh` chapter. Mobile retains natural-flow stacking.
- **Visual roadmap:** Responsibility 4 is complete. The separate domain-normalization roadmap
  below now owns the next Service/Event data work.

### Service / Event Domain Normalization

- **Responsibility 1 — Shared Contracts: complete locally.** `src/content/media.ts` owns the
  reusable `FeaturedMedia`, `GalleryImage`, and `GalleryLayout` contracts. Responsibility 3
  migrated the final Event consumers to those shared types and removed the temporary
  `EventDetailFeaturedMedia`, `EventDetailImage`, and `EventGalleryLayout` aliases.
- `src/content/services/types.ts` defines `SERVICE_IDS` as the canonical const object and infers
  `ServiceId` from its values. Responsibility 2 now consumes this contract in every Service and
  Event record.
- `src/content/events/categories.ts` defines the stable `EventCategoryId` registry with separate
  `label` and routing `slug` values. Responsibility 2 now stores the stable category ID in Events
  while Gallery and preview consumers resolve its presentation metadata from the registry.
- **Canonical relationship decision:** `Event.serviceId → ServiceId` is implemented. Service does
  not store an event ID/slug array; Service → Events is derived by a selector. Slugs remain routing
  identifiers and IDs remain internal relationship identifiers.
- **Business relationship approval: resolved in Responsibility 2.** The six current Events now
  carry their approved `serviceId`; no relationship was inferred.
- **Technical validation:** formatter, `pnpm build`, `pnpm lint`, `pnpm typecheck`, and
  `git diff --check` pass for the final shared-contract change. No product component, page,
  stylesheet, content record, route, or asset changed.
- **Responsibility 2 — Service / Event Normalization: complete locally.** The catalog now contains
  eight Services. Celebraciones retains existing identity `service-02`; Bodas receives the new
  stable identity `service-08`; `service-01` and `service-03…07` retain their prior identities.
  Editorial `index` values provide the visible `01…08` order independently from IDs.
- The canonical Event model now stores required `serviceId: ServiceId` and stable `categoryId`.
  Event route `href` was removed because every current route is safely derived from its slug.
  Service removed both `media` and stored `relatedEvents`, and now owns explicit shared-contract
  `featuredMedia` plus `gallery`. The current pending featured placeholders preserve the previous
  Service Detail geometry while empty gallery collections avoid duplicating featured media.
- Approved relationships are explicit: Nossa Copa, Baila da Zaza, Baby Shower, Cumpleaños Ana
  Paula, and Fan Fest Club point to Celebraciones; Wedding R&R points to Bodas. Event category IDs
  remain editorial classifications independent from commercial Services.
- `getServiceById`, `getServiceBySlug`, `getEventsByServiceId`, and `getEventBySlug` own domain
  lookup. `getEventCategory` resolves category metadata and `getEventHref` derives the internal
  Event route. Service Detail no longer performs component/page-level Event `find`/`filter` work.
- Module-load integrity checks reject duplicate Service IDs/slugs, missing or extra `SERVICE_IDS`
  records, duplicate Event IDs/slugs, invalid Event → Service references, and unknown Event
  category IDs. `satisfies` and `astro check` enforce the shared FeaturedMedia/Gallery contracts.
- Navigation, Contact options, Homepage Services, Footer service labels, Service routes, and
  Gallery category routing consume the normalized data with no component redesign or stylesheet
  change. The optimized build emits 23 pages: eight Service Detail, six Event Detail, and the
  existing Gallery/category/public routes.
- **Technical validation:** scoped Prettier, `pnpm build`, `pnpm lint`, `pnpm typecheck`, and
  `git diff --check` pass. Generated output confirms five Celebraciones Event links, one Bodas
  Event link, all eight Contact options, all eight Service routes, and unchanged Gallery routes.
- **Responsibility 3 — Migration + Validation: complete locally.** The final consumer audit found
  temporary `ServiceContentItem`, Event media/category aliases, and the page-specific
  `EventDetail` domain name. Components now consume `Service`, `Event`, `FeaturedMedia`,
  `GalleryImage`, `EventCategoryId`, and `EventCategoryLabel` directly. No compatibility alias
  remains in the active domain exports.
- Valid audit hits were retained intentionally: `event.href` exists only on the derived Home /
  Gallery presentation model and is populated by `getEventHref`; `media` remains a presentation
  field in that model and in unrelated Hero content; Event/Service ownership `find`/`filter`
  calls live only in selectors. Other collection queries belong to UI state, category filtering,
  navigation, or integrity checks and do not resolve domain ownership.
- Integrity now also rejects duplicate Event-category route slugs and the obsolete combined
  `bodas-celebraciones-privadas` Service slug. Existing checks still reject duplicate Service and
  Event IDs/slugs, missing or extra `SERVICE_IDS`, invalid Event → Service references, and unknown
  Event categories.
- Optimized-build browser smoke passed `/events/wedding-r-r`, `/services/bodas`,
  `/services/celebraciones`, `/contact?service=bodas`, `/gallery`, and `/gallery/boda`. Bodas
  resolves only Wedding R&R; Celebraciones resolves Nossa Copa, Baila da Zaza, Baby Shower,
  Cumpleaños Ana Paula, and Fan Fest Club; Contact exposes all eight Services and selects
  `service-08`; Gallery retains all five derived category routes with no console warning/error.
- **Final technical validation:** scoped Prettier, `pnpm build`, `pnpm lint`, `pnpm typecheck`,
  and `git diff --check` pass. Domain normalization is complete; no UI, stylesheet, asset, or
  feature redesign was introduced by Responsibility 3.

### Production Asset Pipeline

1. **Raw Assets + Preparation Pipeline — complete.** Original event deliveries live under the Git-ignored `assets-raw/events/` tree. `pnpm images:prepare` recursively prepares versioned masters under `src/assets/images/events/`, preserves event subfolders, corrects EXIF orientation, strips unnecessary metadata, limits the longest edge to `3600px`, retains transparent PNGs, normalizes opaque sources to high-quality JPG, and refuses silent overwrites unless `--force` is supplied. Sharp is an explicit development dependency because pnpm does not expose Astro's transitive copy to project scripts.
2. **Event Content + Asset Curation — complete for the supplied event delivery.** All six event modules now import approved prepared masters through `src/assets/images/events/index.ts` and own their featured image, curated gallery order, layout roles, and explicit Spanish alternative text. Projects and Gallery derive their listing media from the same event records. The mixed Wedding raw delivery was reviewed: only the `_EB`/`DSC08265` R&R series is published as Wedding R&R; the unrelated K&T series remains available as an unassigned prepared source and is not rendered under that event.
3. **Astro Media Delivery — complete for Event surfaces.** Homepage Projects, Gallery Archive, featured media, detail galleries, lightbox panels, and next-event previews render through Astro `Picture`. One shared responsive contract generates five widths from 480–1920 px, AVIF sources, and WebP fallback during development/build; eager loading remains limited to immediately relevant detail media while below-fold and dialog media stay lazy. Desktop and mobile rendering, entry animation, lightbox loading/focus, crops, broken-image state, console output, and horizontal overflow passed browser validation. A clean build generates 407 active event derivatives totaling approximately 57 MB, down from the initial 664-variant configuration.
4. **Documentation + Guardrails — complete.** `docs/CONTENT.md` records raw ingestion, preparation, typed exports, manual event curation, build-time AVIF/WebP generation, and visual acceptance. Raw deliveries remain ignored; prepared masters and their semantic selection remain versioned.
5. **Real-media Final Regression — complete.** Homepage Projects, Gallery Archive, all six Event Detail routes, gallery counts, cyclic next-event links, AVIF/WebP contracts, image loading, and horizontal overflow passed at desktop and mobile widths with no broken images. Only the featured Event image is eager; gallery and lightbox images remain lazy so they do not compete with the LCP candidate. Runtime console checks reported no warnings or errors on the representative Home, Gallery, and Event Detail states.

### Event Detail Reference Fidelity

- **Current phase: Contact cinematic surface and Event Detail gallery-gap refinement complete locally.** The previous Event Detail motion and mobile QA remain accepted; the latest authorized changes are limited to page contrast and editorial media spacing.
- **Event header constraints aligned locally.** Event Detail now mirrors the Service-owned header
  organization while remaining physically separate: desktop and tablet titles stay inside the
  `28%` rail through width- and height-aware scaling, the description uses the same smaller
  reading scale, and the header remains bounded to its `100svh` chapter. Mobile keeps its existing
  natural-flow stack, and gallery, lightbox, related-event motion, Navigation, and Footer remain
  unchanged.
- **Responsibility 1 — Diagnostic: complete.** At the measured desktop state, the reference uses the existing `28/72` rail/media split, a `16:9` featured frame, and one editorial gap as the media inset. The local production build preserved the correct outer row geometry but rendered source-ratio featured media, undersized gallery triggers, and no viewport-entry transform. The absent production motion was isolated to CSS optimization producing an invalid `animation` shorthand; it is not a Vercel, hydration, asset, or deployment issue.
- **Responsibility 2 — Gallery Layout Fidelity: complete.** The featured frame now keeps the measured `16:9` editorial role and the featured, full-row, and paired gallery media share the same one-gap inset and leading alignment. At `1440 × 900`, rendered geometry measures `1022.39 × 575.09px` for the featured frame, `1022.39px` for full-row media, and approximately `504px` per paired medium inside the unchanged `28/72` composition. Tablet validation at `900 × 900` preserved the same proportional language with `639px` full media and `315px` paired media, no horizontal overflow, and no console warnings or errors.
- **Responsibility 3 — Production-safe Viewport-entry Motion: complete.** The frame and compensating media animations retain their original named view timelines, ranges, and `0.8 → 1` / `1.2 → 1` transforms. Their animation shorthands now resolve through a local custom property so Astro's CSS optimizer cannot merge the timeline into an invalid shorthand. The production preview reports the expected animation names and named timelines; at `1280 × 720`, the first entering frame progressed `0.828 → 0.913 → 1.000` while its media progressed reciprocally `1.172 → 1.087 → 1.000`, and the next row entered from the same contract. Tablet retained the accepted geometry, no horizontal overflow, and a clean console. No listener, observer, hydration, dependency, asset, or layout change was introduced.
- **Responsibility 4 — Final Component Fidelity Audit: complete for the local production build.** At the shared `1280 × 720`, DPR 1 viewport, the reference and local build align on the `28/72` rail/media split, approximately `908.8 × 512px` featured frame, one-gap media inset, role-based `3:2` / `2:3` geometry, dense background exposure, reciprocal entry transforms, and chapter-bounded sticky release. A clear medium discrepancy was corrected by replacing the light reveal-wrapper backing with Mosaïque's semantic dark background. The normalized release state measured rail tops at approximately `-98px` and chapter bottoms at approximately `622px` in both implementations. Tablet `900 × 900`, mobile `390 × 844`, and narrow mobile `320 × 800` preserve the intended responsive flow without horizontal overflow or console errors.
- **Difference classification:** the local build has no remaining critical, high, or clear medium system-fidelity gap. The roughly `1.6` percentage-point frame-scale difference sampled at one equivalent landscape entry is low and does not change pacing or final state. The reference's seventeen media items and longer gallery duration versus Nossa Copa's six approved items, plus photography, ordering, color, and typography, are deliberate content/brand differences and are not padded or copied. Vercel production remains a high deployment-sync difference because it still serves the previous source-ratio featured frame, reduced media widths, light wrapper backing, and inactive viewport-entry animation; no deployment was authorized in this phase.
- The available in-app browser cannot emulate `prefers-reduced-motion`, and no connected Chrome browser is available. The compiled production CSS keeps the existing `animation: none` and `transform: none` override after the new custom-property declaration, but a fresh runtime emulation of this exact build remains deployment acceptance work rather than being claimed from code inspection.
- **Next Events Responsibility 1 — Diagnostic: complete.** Direct browser inspection at `1280 × 720` confirmed that the reference uses five `100vh` sticky scenes, `250vh` parent pacing for the first four scenes, a `150vh` final release, `100vh` overlaps, an initial `91%` media frame, and a progressive expansion to full bleed. The current production page exposed one `750vh` next-event scene with an inactive compiled timeline and no event-to-event handoff.
- **Next Events Responsibility 2 — Fidelity implementation: complete for the local production build.** Every Event Detail route now derives the other five approved events in cyclic order from `eventDetails`. The Astro-only sequence renders one linked scene per event with its existing category, title, featured media, status, and route; no event data is duplicated. Desktop reproduces the measured `250svh` / `-100svh` stacked pacing, `150svh` final release, `0.91 → 1` frame expansion, reciprocal media compensation, subtle copy travel, 12% overlay, and later-scene stacking. The animation shorthand uses the production-safe custom-property pattern so the named view timeline remains active after build optimization.
- Desktop `1280 × 720` production preview confirmed five scenes, exact `1164.8 × 655.2px` entry geometry, full-viewport dominant states, sequential sticky release, clean Footer handoff, and zero horizontal overflow. The original tablet/mobile natural-flow fallback recorded during this desktop phase was subsequently superseded by the approved Mobile Responsibilities below. Reduced motion retains that natural-flow contract in compiled CSS.
- **Next Events Responsibility 3 — Contact Marquee implementation and fidelity pass complete for the local production build.** A dedicated Astro section now follows the five-scene sequence and reuses the approved Final CTA description, label, and `/contact` destination without duplicating business content. The Mosaïque-owned composition preserves the reference's dark handoff, centered lead-in, oversized repeated display text, and independent `20s` continuous horizontal loop while keeping one semantic link and no hydration, listener, observer, dependency, or scroll interception. At `1280 × 720`, the section measured `442px` high, its lead rendered at `24px / 32.4px`, and the ticker moved continuously without horizontal overflow. Tablet `900 × 900`, mobile `390 × 844`, and narrow mobile `320 × 800` retain the same hierarchy at `302–319px` high with natural page flow, readable wrapping, and no clipping or console warnings/errors. Reduced motion stops the loop and presents one centered label in compiled CSS; runtime emulation remains pending for the environment limitation recorded above. Footer and global Navigation remain unchanged.
- **Next Events Mobile Responsibility 1 — Diagnostic: complete.** Live-reference and local inspection at `390 × 844` confirmed that mobile retains the cinematic scene system rather than a flat stack: the first four reference scenes use `250svh`, the final scene uses `150svh`, every visual surface stays sticky for `100svh`, and consecutive scenes overlap by `100svh`. The reference expands each mobile frame from approximately `0.70 → 1`, contracts its inner media from approximately `1.30 → 1`, shifts copy subtly, and progressively darkens the outgoing scene from approximately `0.12 → 0.80`. Local mobile previously overrode this system with independent `100svh` relative scenes and a constant 12% overlay.
- **Next Events Mobile Responsibility 2 — Structure and motion fidelity: complete for dev and local production preview.** The existing Astro DOM and event data now retain the measured `250svh` / `150svh` pacing, `-100svh` overlap, `100svh` sticky surface, `0.70 → 1` mobile frame, reciprocal `1.30 → 1` inner-media compensation, and subtle copy travel through responsive CSS only. Outgoing scenes use a real view-timeline opacity interpolation from `0.12 → 0.80` over `contain 0% → contain 85%`; the final scene remains at the base 12% overlay so its release into Contact is not artificially darkened. Explicit `animation-*`, `animation-timeline`, and `animation-range` declarations survive Astro's optimized CSS build and report the same computed contracts in preview. `390 × 844`, `320 × 800`, `900 × 900`, and `1280 × 720` passed geometry, overflow, console, sticky-release, and dev-versus-preview checks.
- **Next Events Mobile Responsibility 3 — Post-implementation QA: complete for dev and local production preview.** Live-reference checkpoints A–F at `390 × 844` confirmed matching scene pacing and focus transfer: local outgoing opacity progressed approximately `0.34 → 0.55 → 0.66 → 0.80`, compared with reference samples `0.27 → 0.51 → 0.65 → 0.80`; incoming frame/inner-media samples stayed within roughly `0.4` percentage points at the 25–50% checkpoints, and the final scene released cleanly into unchanged Contact. No critical or high differences remain; sampled normal-motion differences are low. Runtime reduced-motion QA exposed one clear medium specificity gap that left the overlay timeline active; the reduced-motion selector now matches the production selector's specificity. The optimized preview reports five natural-flow `100svh` scenes, zero overlap, relative surfaces, no transforms or animation names, and the preserved `0.12` base overlay. Normal-motion mobile and desktop timelines remain active after the correction. No DOM, content, component, asset, dependency, or JavaScript changed.
- **Contact Marquee surface refinement: complete locally.** `BaseLayout` now exposes a reusable `default` / `cinematic` page-surface contract backed by semantic tokens; Event Detail alone selects the cinematic black surface, which flows through its existing inverse sections and Footer without duplicating component trees. The closing marquee keeps its single `/contact` link, accessible label, `20s` CSS loop, and content source while removing generated line separators and adding reference-aligned vertical space. At `1552 × 960` it measures approximately `538px` high; at `390 × 844` it measures approximately `334px`, with a continuous black handoff, zero horizontal overflow, and no console warnings or errors. Home retains its default cream page and green Footer.
- **Editorial gallery minimum-gap refinement: complete locally.** The existing shared `--event-gallery-gap` now ranges from `2–4px` instead of `8–16px`, preserving the same grid, media roles, insets, scroll-linked entry scales, and timeline ranges while making the fully entered separation nearly imperceptible. At `1280 × 720`, paired media and row gaps resolve to `3.2px`; mobile resolves to the `2px` minimum. No DOM, content, image, lightbox, or motion contract changed.

#### Mobile Fidelity Handoff

- **Status:** Responsibilities 1–3 are implemented and validated locally. The mobile fidelity pass is complete; no subsequent responsibility is authorized.
- **Implementation decisions:** preserve the existing `EventMoreGalleries` / `EventPreviewScene` DOM, event data, links, media, and component ownership; implement the responsive scene contract entirely in `src/styles/sections/event-detail.css`; use CSS view timelines with explicit `animation-name`, `animation-duration`, `animation-timing-function`, `animation-fill-mode`, `animation-timeline`, and `animation-range`; introduce no JavaScript, React, dependency, content, asset, Contact Marquee, Navigation, Footer, or Main Event Gallery change.
- **Final behavior:** mobile and eligible tablet use four `250svh` scenes, one `150svh` final scene, `100svh` sticky surfaces, `-100svh` overlap, `0.70 → 1` frame expansion, `1.30 → 1` inner-media compensation, and subtle copy travel. Desktop retains its approved `0.91 → 1` / `1.10 → 1` geometry and now shares the progressive outgoing-scene darkening. Non-final overlays interpolate from `0.12 → 0.80` over `contain 0% → contain 85%`; the final overlay stays at `0.12` and releases directly into the unchanged Contact section.
- **Affected files:** product implementation remains limited to `src/styles/sections/event-detail.css`; Responsibility 3 changed only the reduced-motion overlay selector. Phase status and QA evidence live in `docs/ROADMAP.md`. No Astro component or content module changed.
- **Validation evidence:** live reference, local dev, and optimized preview were compared at entering, dominant, 25–50% next-scene visibility, almost-dominant, and final-release checkpoints. `390 × 844`, `320 × 800`, `900 × 900`, and `1280 × 720` passed without horizontal overflow or browser console warnings/errors. Dev and preview reported equivalent geometry, timelines, ranges, transforms, opacity progression, and Contact release. Chrome runtime emulation at `390 × 844` confirmed the complete reduced-motion natural-flow contract after the specificity correction. `pnpm build`, `pnpm lint`, `pnpm typecheck`, and `git diff --check` passed.

### Scoped Final QA

- **Status: complete for the current Home Projects, Gallery, and Event Detail revision.** Normal-motion checks at `1440 × 900` and `390 × 844` confirmed all scoped media, headings, controls, responsive layouts, and navigation without broken images, horizontal overflow, warnings, or errors.
- Runtime reduced motion was validated in Chrome headless with `prefers-reduced-motion: reduce` forced at desktop and mobile viewports. Home Projects uses immediate carousel scrolling; Gallery removes its motion attribute, reveals all six records, and keeps every title fully visible; Event Detail reports no featured, gallery, or next-preview animation or transform, collapses the desktop preview chapter to `100svh`, and returns the preview link to normal flow.
- The normal-motion Event Detail lightbox opens with focus on Close, locks document scroll, closes cleanly, restores scrolling, and returns focus to the originating image. Gallery category navigation reached the generated Festival route with the expected active filter and records.
- Desktop and mobile screenshots were inspected for Home Projects, Gallery, and Event Detail. The reduced-motion and normal-motion branches retain the intended composition, readable content, complete controls, and stable media crops.

### Deployment Sync / Verification

- **Status: current application revision deployed and scoped route acceptance complete.** `https://mosaique-web.vercel.app` serves the merged Home Projects media, Gallery, and Event Detail revision over HTTPS.
- Home Projects, `/gallery`, all generated Gallery categories, and all six Event Detail routes passed a production browser sweep with no route-level 404, broken image, horizontal overflow, warning, or error. The scoped surfaces deliver generated AVIF media; WebP remains the configured fallback.
- The warm Vercel build reused all 407 image-cache entries, completed Astro's build in approximately 4 seconds, and completed the full Vercel build in approximately 8 seconds.
- **Local production preflight: complete.** A temporary build with `SITE_URL=https://mosaique-web.vercel.app` emits the 14 static pages, 407 responsive image derivatives, canonical URLs for the audited routes, `robots.txt`, `sitemap-index.xml`, and its page sitemap. The value was supplied only to the build process; no environment file or production setting was created.
- **Remaining deployment configuration:** production does not currently expose canonical URLs and `/sitemap-index.xml` returns `404: NOT_FOUND`, confirming that `SITE_URL` is not configured in the deployed build. Confirm the definitive domain, add `SITE_URL` to Vercel, redeploy with the existing build cache, and verify canonical, `og:url`, JSON-LD URL, robots sitemap reference, and both sitemap files.

## Next

### Home Services Media + Service CTA Handoff

- **Complete locally.** Each canonical Service now owns one approved existing repository image
  through `featuredMedia`; these are provisional editorial assignments and can be replaced in the
  Service constants without changing Home or Service Detail composition.
- Home Services keeps the cinematic eight-scene contract while its intro uses a wider reading
  measure and shorter viewport footprint so the first service enters sooner. `Ver más` remains
  transparent-first and `Cotizar` now uses the light-to-transparent button variant.
- Mobile keeps the sticky scene rhythm but fixes each service media surface at its fully expanded
  `scale(1)` state. This prevents the longer Service copy from exposing and colliding with the
  outgoing scene through the smaller Event-preview entry frame.
- Service Detail applies the same light-to-transparent treatment to its commercial header CTA and
  now closes with a Service-owned physical copy of the Event Detail contact marquee structure,
  reusing the approved Final CTA content and existing Service Detail marquee styles.

### Architecture Audit

- **Architecture Audit: complete.** The approved migration uses a pragmatic feature-first
  structure with `core/`, Astro composition roots, feature-owned data/selectors, and no
  repositories for static catalogs.
- **Clean Architecture Responsibility 1 — Core + Feature Boundaries: complete locally.** Event
  types, category registry, catalog records, selectors, and public API now live under
  `src/features/events/`; Service types, IDs, catalog records, selectors, and public API live under
  `src/features/services/`. All consumers import those public feature APIs or explicit shared
  contracts; the former `src/content/events/` and `src/content/services/` compatibility paths were
  removed after repository-wide consumer verification.
- Shared `ContentLink`, media contracts, and unique-value integrity utility now live under
  `src/core/common/`. `StaticImageSource` replaces the former direct Astro `ImageMetadata` import
  with a framework-free structural contract that remains assignable to Astro Assets. Event and
  Service catalogs still import approved frontend assets because they are local static data, not
  pure domain persistence.
- **Clean Architecture Responsibility 2 — Quote + Infrastructure: complete locally.** The complete
  Quote ownership now lives under `src/features/quote/`: typed contracts, validation, Zustand
  state, React hook/transport, application service, repository port, HTTP repository adapter,
  reviewed form content, Astro UI, and feature-owned CSS. `/contact` remains a thin composition
  root and imports only the feature UI entry components.
- The preserved flow is `UI -> validation -> submit composition -> service -> repository port ->
HTTP adapter`. The service receives the repository contract, while `submit-lead.ts` is the
  feature-local composition boundary. Payload normalization, `POST /functions/v1/leads`, request
  headers, expected `201` response, field validation, loading/success/error state, preselection,
  and user-facing messages remain unchanged.
- Public Supabase environment access is centralized in `src/core/config/env.ts`. The unused
  `src/lib/supabase.ts` client and `@supabase/supabase-js` dependency were removed after confirming
  that they had no consumers; the working transport continues to use the existing Fetch adapter.
  Empty legacy root folders for hooks, repositories, services, stores, types, validators, and lib
  were removed. No empty folders remain under `src/`.
- Development and optimized preview passed `/contact?service=bodas` at `390 x 844` and
  `1280 x 720`: `service-08` remained preselected, there was no horizontal overflow or console
  error, local validation enabled `Revisar información`, and the review transition produced the
  unchanged `Enviar solicitud` state. The final external submission was intentionally not sent to
  avoid creating a production-like lead during architecture QA; endpoint and transport contracts
  were verified in code and the optimized client bundle built successfully.
- **WEB-LEAD-01 public capture alignment: complete locally.** Quote now defines one explicit
  public Leads V1 boundary with exactly `fullName`, `email`, `phone`, `service`, `eventType`,
  `eventDate`, `guestRange`, and `preferredLanguage`. Web trims and normalizes client input for UX
  parity with the backend limits, serializes the existing Canadian/North-American `+1` phone scope,
  accepts `YYYY-MM-DD` or `null` event dates, and keeps Venue, Budget, `code`, `id`, `status`,
  `source`, assignments, notes, history, normalized fields, and internal UUIDs out of the outbound
  payload. The HTTP adapter now consumes only the canonical success response
  `lead.code`, `lead.status: "NEW"`, and `lead.createdAt`; temporary backend aliases
  `lead.id` and `lead.created_at` are no longer required by Web. API errors are parsed from the
  sanitized `error.code/message/details/requestId` envelope and mapped to safe site-owned feedback
  for 400, 413, 422, 500, unknown shapes, network failure, and timeout without logging submitted
  PII. `WEB/API-LEAD-ANTIABUSE-01` remains the next hardening episode for Turnstile or equivalent,
  honeypot, backend verification, rate limiting, idempotency/retry protection, and safe abuse
  metrics before meaningful public campaign traffic.
- React, Zustand, the custom-event transport, Quote component decomposition, shared presentation
  primitives, Event/Service UI duplication, Home cinematic composition, routes, copy, assets, and
  visual behavior remain otherwise unchanged in Responsibility 2.
- Development and optimized-preview smoke matrices passed for Home, Gallery, Event Detail,
  Service Detail, and Contact at `1280 × 720`, `900 × 900`, `390 × 844`, and `320 × 800`: expected
  titles and landmarks, zero broken images, zero horizontal overflow, and clean browser consoles.
  Build, lint, typecheck, and diff-check pass.
- **Clean Architecture Responsibility 3 — UI Ownership + Presentation Cleanup: complete
  locally.** Feature components, route compositions, reviewed presentation content, and feature
  CSS now live under `src/features/<feature>/ui/` and their adjacent feature content/data folders
  for About, Events, Gallery, Home, Quote, Services, and Site Shell. Shared content-agnostic UI and
  Astro motion primitives live under `src/core/common/ui/`; `src/styles/` now contains only the
  global stylesheet and executable design tokens.
- `src/pages/` remains Astro's routing boundary. Static-path generation and route props stay in
  the dynamic route files, while the rendered compositions moved to feature-owned `ui/pages`.
  Event Detail, Service Detail, Gallery, Home, About, and Contact retain their existing DOM,
  content, CSS, assets, responsive geometry, scroll behavior, and navigation/footer composition.
- The former root `src/components/`, `src/content/`, and `src/tokens/` trees, plus empty section and
  component style folders, were removed after migration. Confirmed dead presentation artifacts
  were also removed: `MediaCrossfade`, `Reveal`, `StaggerText`, `StickyScene`, `Stack`,
  `AboutMilestones`, `WhyChooseUs`, three unused Quote subcomponents, and their orphaned content
  and styles.
- React remains required by the shared `Button` and Quote transport; Zustand remains required by
  Quote submission state. Motion had no remaining runtime consumer after the dead-component audit,
  so the `motion` dependency and its runtime token module were removed. No replacement dependency,
  shared Event/Service abstraction, UI redesign, or behavior change was introduced.
- Development browser QA passed `/`, `/about`, `/gallery`, `/gallery/celebracion`,
  `/events/nossa-copa`, `/services/celebraciones`, and `/contact` at `1280 × 720` and `390 × 844`:
  expected titles and landmarks, zero horizontal overflow, and clean consoles. Optimized preview
  passed representative Home, Gallery, Event Detail, Service Detail, and Contact routes with zero
  broken images or console issues; Service Detail also passed `320 × 800`. Build, lint, typecheck,
  scoped Prettier, and diff-check pass.
- **Clean Architecture Responsibility 4 — Safe Reuse + Architecture Enforcement: complete locally.**
  The stable Event/Service Contact Marquee equivalence was extracted into
  `src/core/common/ui/components/ContactMarquee.astro` with its shared CSS. The Event and Service
  components remain thin feature-owned adapters so each domain retains its content source and
  accessible heading ID. The rendered structure, animation, responsive sizing, reduced-motion
  behavior, and visual tokens remain unchanged.
- The Event and Service Lightbox, FeaturedMedia, Gallery, and detail stylesheet audits confirmed
  strong structural similarity but meaningful domain namespaces, data attributes, timeline hooks,
  and Service-specific CTA/related-event sections. They remain physically separate; no wholesale
  Detail abstraction was introduced. This is intentional safe reuse, not unfinished migration.
- Added a minimal ESLint boundary rule preventing `src/core/**` from importing `src/features/**`.
  No compatibility alias or legacy-root import remains in active code, and no new dependency or
  UI redesign was introduced.
- Build, lint, typecheck, diff-check, and scoped Prettier pass after the extraction. The existing
  development and optimized-preview smoke matrix remains green for Home, Gallery, Event Detail,
  Service Detail, and Contact at `1280 × 720`, `900 × 900`, `390 × 844`, and `320 × 800`; the
  affected Event and Service detail routes also preserve the shared marquee output.
- **Next architecture gate:** production acceptance and any future shared extraction require a
  separate approval. Do not merge Event Detail and Service Detail wholesale; only extract another
  primitive after a new equivalence audit demonstrates a stable, content-agnostic contract.

### Internationalization

- **✅ R1 — Localization Foundation + Architecture Contract: complete locally.** Astro native i18n
  supports `en-CA`, `es`, and `fr-CA` through the shared core helpers and feature dictionaries.
- `src/core/i18n/` now owns locale configuration, URL locale/path helpers backed by `astro:i18n`,
  typed dictionary contracts, explicit fallback behavior, and language-tag/alternate SEO
  helpers. Feature translation ownership is defined with a minimal Site Shell contract under
  `src/features/site-shell/i18n/`; no complete translation inventory was started.
- `docs/I18N.md` records the operational contract, fallback policy, glossary foundation, and
  requirements for future feature and locale additions. `AGENTS.md` now requires localized
  user-facing text, locale-aware internal routing, locale-independent domain IDs, and all-locale
  validation for new UI.
- **✅ R2 — Translation Inventory + Content Migration: complete locally.** Typed ES / EN-CA / FR-CA
  projections now cover Home, About metadata, Service, Event, Gallery, Site Shell, and Quote/Contact
  without duplicating canonical domain records. Home editorial content, navigation/footer labels,
  carousel controls, ARIA text, calendar controls, validation/review copy, and route metadata are
  feature-owned and localized. Canonical form values, IDs, slugs, payloads, routes, business rules,
  and Spanish visual behavior remain unchanged. The hardcoded-text classification is recorded in
  `docs/I18N.md`; remaining literals are intentional proper nouns or technical/internal values.
- **✅ R3 — Default English + Locale Routing + Language Switcher + SEO support: complete locally.**
  English now renders without a prefix, Spanish under `/es`, and French under `/fr`; all static and
  dynamic families preserve stable IDs and slugs. Shared helpers drive internal links and the
  existing desktop/mobile switcher. Canonical URLs, language tags, reciprocal `hreflang`, English
  `x-default`, and sitemap alternates follow the same route matrix. The general 404 is English;
  localized `/es/404/` and `/fr/404/` pages remain non-indexable static pages. Tree Link participates
  only in shared routing and retains its isolated design and theme contract. Legacy `/en/*` pages
  are absent from the static build; production still requires one Vercel permanent redirect rule
  from `/en/:path*` to `/:path*` because the repository has no hosting redirect configuration or
  adapter and Astro would otherwise emit client-side meta-refresh pages.
- **🔄 CURRENT R4 — Translation Fidelity + Full QA: ready for independent architecture audit.**
  Validate the completed route contract, hosting redirects, multilingual content, responsive
  behavior, metadata, accessibility, and visual fidelity before production acceptance.

### Production URL + Scoped SEO Acceptance

- Confirm the definitive public domain and configure it as `SITE_URL` in Vercel Production.
- Redeploy with the existing build cache, then verify canonical and `og:url` for `/`, `/gallery`, every generated Gallery category, and every Event Detail route.
- Verify the JSON-LD URL, robots sitemap reference, `sitemap-index.xml`, and its page sitemap include the scoped routes.

## Pending

### Scoped Production Acceptance

- Run Lighthouse and capture field-oriented performance evidence for Home Projects, `/gallery`, and one representative Event Detail route after `SITE_URL` is deployed.
- After the final `SITE_URL` deployment, run a focused metadata and route smoke check; the full desktop/mobile and reduced-motion matrices do not need to be repeated unless application code changes.

## Known Issues / Deferred Decisions

- The final public domain remains unconfirmed. Production must define `SITE_URL` before deployment acceptance so canonical and sitemap URLs are emitted.
