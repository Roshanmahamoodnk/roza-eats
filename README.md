# Roza Eats · current meal-box website

**Live:** https://roshanmahamoodnk.github.io/roza-eats/

The current storefront supports seven diet directions, a **3–12 portion box per Tuesday or Saturday delivery**, quantity controls, recipe-nutrition totals and an explicitly hypothetical budget calculator. It is a launch preview: actual selling prices, delivery coverage and checkout remain unconfigured.

See [the 29 November storefront release](STOREFRONT-RELEASE-2026-11-29.md) for the menu, validation, privacy and compatibility details. Thirty recipe records include 26 meal/breakfast/small-plate choices and four separate components. No clinical qualification or Roza shelf-life validation is claimed.

---

## Earlier project notes

The historical notes below describe earlier iterations and do not override the current storefront or Tuesday/Saturday 3–12 order rules.

# Roza Eats — a trainer for your food routine

An English–Malayalam experience for protein-focused meal prep, two proposed weekly deliveries and a repeatable food routine. A Caroza Pvt Ltd brand; Roza Labs is the menu research and development arm.

**Public website:** https://roshanmahamoodnk.github.io/roza-eats/

**Latest design review:** [Whole-journey audit, award evidence and verification](DESIGN-AUDIT-2026-11-07.md). The shared `roza-ui.css` / `roza-ui.js` layer carries the established identity through discovery, questions, results, ingredients, practice, scheduling, evidence and help. Published facts and our design analysis are separated.

## Current release — 27 November 2026

See [meal-prep release and validation gates](MEAL-PREP-RELEASE-2026-11-27.md). This supersedes earlier daily-lunch positioning. Draft poster values are transcribed, not validated recipes. Recomputed row averages are 1,680.3 kcal and 174.0 g protein/day; headline carbohydrate, fat and fibre values are withheld because the source totals conflict.

## Experience

- `index.html`: meal-prep positioning, labelled AI food concept, an eligibility-gated 1.6 g/kg protein illustration and clear links to the draft week and assessment.
- `routine.html`: eight conversational steps with answer-specific acknowledgements, an evolving visual companion, expandable explanations, optional body measurements, preference-based meal ideas and a downloadable summary.
- `menu.html`: V1.5 seven-day menu with 21 draft meal entries, same-meal-type swaps, transparent totals, illustrative Monday/Thursday drops, TXT export and component-specific storage guidance.
- `food-log.html`: dated checklists for the default draft menu, opt-in current-record device storage, reset and export. Not a full dietary record; swaps and changed portions require a separate record.
- `kerala-studio.html`: clearly labelled archive of the previous six-meal builder; calculations remain available but this is not the current service offer.
- `my-week.html`: one habit, seven dated check-ins, an optional device-only save, bilingual download and print layout. Assessment handoff carries only a habit and meal preference.
- `evidence.html`: primary sources, calculation assumptions, privacy, imagery disclosures and launch status.

`experience.css` and `experience.js` provide the shared app-style navigation, contextual help dialog, meal discovery and visual layer across all five routes. Help is a clearly labelled guide, not a simulated live nutritionist. It never submits information or claims a callback is booked.

The responsive design preserves the existing Nano Banana 2.1 assets and adds a forest-green/ivory/lime identity with a warm orange accent, always-visible content, sticky navigation and a persistent navigation dock, English/Malayalam switching and reduced-motion controls. AI images are labelled concepts, not customers, staff or verified serving photographs.

## Run and validate

This is a buildless static website. No package installation is required.

```sh
python3 -m http.server 8000
node --test nutrition.test.cjs routine.test.cjs week.test.cjs scroll-lab.test.cjs meal-prep.test.cjs
```

Open http://localhost:8000. GitHub Pages serves `main` from `/ (root)`.

The original 29 automated checks cover ingredient calculations, component scaling, valid preferences, bag validation, exact 24-hour IST cutoffs, Sunday exclusions, repeat schedules, maintenance-estimate guards, dietary recommendations, walking arithmetic and contact configuration, calendar boundaries, future-day check-in restrictions, saved-state validation and private-field exclusion. Browser QA covers desktop and narrow layouts, Malayalam, normal and review-first assessment paths, portion controls, meal customization, schedule review and reset. Snapshot download and file content are verified in a standalone browser tab. Planner QA additionally covers assessment handoff, optional save/reload/removal, date-change confirmation and cancel, future-day controls, and 390/360 px English/Malayalam layouts. The Malayalam planner TXT download was inspected. A print stylesheet and native print control are included; browser-to-PDF output has not been independently verified.

## Contact activation

Set the verified Roza business destination in `contact-config.js`. `whatsapp` takes international digits including the country code, without a plus or spaces. `email` is used when a valid WhatsApp number is absent.

Leave both blank until the business destination is supplied. The site then clearly says callback requests are not open. Once configured, visitors review a short message, explicitly choose to share it and open WhatsApp/email to send it themselves. No automatic message, callback booking, order or payment occurs. Measurements, allergy answers, activity and sleep answers are excluded from the contact message.

## Nutrition and calculation limits

`nutrition.js` and `nutrition-reference.json` retain the ingredient-reference model. Jeerakasala uses generic cooked white-rice data, fish uses tilapia, ragi puttu has an assumed yield, and soy is specified dry before hydration. Oil, coconut, yogurt and a spice proxy are included. Sodium and carbohydrate claims are not displayed because needed specifications/conventions are incomplete.

`routine-engine.js` combines the published Mifflin–St Jeor resting-energy equation with broad FAO population PAL bands to illustrate a maintenance range, not prescribe calories or forecast weight loss. It withholds estimates for review/skip routes, health-related goals, missing adult confirmation, unsupported ages/body sizes and unsuitable target weights. Meal ideas match taste and preference only. Ingredient-review requests block recommendations pending kitchen review.

**Meal nutrition is an illustrative recipe estimate, not validated Roza product nutrition.** Final recipes, cooked yield, suppliers, allergens, salt and appropriate nutrition/claim validation must be established before product claims. No restaurant comparison, disease treatment, universal keto harm, guaranteed weight loss or health score is asserted. Source institutions do not endorse Roza.

## Data and launch status

Assessment answers exist only in current-page memory and disappear on reload or clear. No assessment backend or marketing analytics is installed. Language, motion and lunch-bag preferences use local storage. The weekly habit planner is saved locally only by explicit opt-in and excludes the assessment profile; its one-time handoff uses tab session storage for two preference fields only. Downloads are generated locally; full snapshots can contain measurements the visitor entered. Hosting, fonts and user-chosen messaging apps have their own ordinary network requests/policies.

This is a prelaunch experience and planning prototype. The proposed pilot is Kozhikode lunch, Monday–Saturday, at least 24 hours ahead in India Standard Time. It does not reserve capacity, charge customers or activate subscriptions. Pricing, service zones, staff credentials, support contacts, terms and fulfillment must be finalized before commerce. See `DESIGN-AND-LAUNCH.md`.

Brand names and artwork remain with their respective owners; no open-source licence has been granted by this repository.

## Experience upgrade · 6 November 2026

The latest redesign makes the first action personal: choose a daily difficulty, receive a short relevant reply, then carry that choice into the assessment. Homepage meals can be filtered or swiped; each opens its existing recipe in the meal studio. The narrative's day widget follows the three service steps while scrolling. The shared “Ask Roza” dialog explains delivery, professional support and contact status without inventing live availability.

Verification for this upgrade: all 25 existing tests passed; all changed scripts parsed; local assets and HTML anchor targets checked. Browser checks covered desktop and narrow English/Malayalam layouts, 360/390 px phone frames, meal filters and builder portion/protein changes, challenge handoff, ordinary results, health/ingredient review routes, weekly habit handoff, dialog close/Escape/focus return, motion preference and root scroll behaviour. Existing Nano Banana files, calculations, scheduling rules and blank contact destinations were preserved.


## Measured-food scroll story · 7 November 2026 (IST)

The homepage now includes a three-scene sticky measurement board after the visitor's daily difficulty: oil, cooked brown rice and the protein/energy trade-off. Oil fill, grams, energy counters, a portion ruler and meal-image movement follow native scrolling. Chapter buttons let visitors skip ahead; the final scene opens M2 in the existing meal studio. The hero and kitchen photo have restrained movement. No scrolling is intercepted, and no animation library or tracking was added.

`scroll-lab-model.js` derives independent examples from the existing ingredient data: 10→5 g added coconut oil changes oil energy by 44.6 kcal; 200→150 g cooked brown rice changes M2 by 61.5 kcal; 100→150 g chicken plus proportional marinade adds 15.67 g protein and 92.25 kcal. These are illustrations, not tested product improvements, personal portions or cumulative savings. The evidence page documents assumptions and source records.

All 29 tests pass. Additional browser checks cover all three scenes, changing counters, desktop/360/390 px layouts, Malayalam, chapter navigation, keyboard activation, motion-off endpoint values, expandable methods and the M2 studio handoff. Static equivalent explanations remain available to assistive technology; rapidly changing counters are excluded from announcements. Existing Nano Banana assets and launch/contact configuration are unchanged.

## Reference-informed journey pass · 7 November 2026 (IST)

The ingredient story now comes before the measurement board: familiar components → preparation → a plate the visitor can customise. Existing Roza imagery changes beside the short editorial chapters on desktop; mobile uses three large manual controls and one chapter at a time. Reduced motion removes transitions and sticky staging. The previous kitchen section is replaced, rather than duplicated.

A quiet “Your day / Your plate / Your week” marker connects assessment, meal studio and habit practice. The assessment offers the existing weekly handoff and a snapshot download immediately after the first recommendation. Ingredient jump links make the long builder easier to navigate, and the schedule review offers a clearly separate habit-planner link. The weekly page acknowledges a fresh assessment handoff and puts the chosen habit before its date/time settings.

`journey.css` and `journey.js` add approximately 10.5 KB uncompressed, reuse the Nano Banana assets and introduce no library, WebGL, tracking or additional image files. All 29 existing tests pass. Browser checks cover desktop and 360/390 px frames, English/Malayalam, keyboard chapter activation, motion-off behaviour, ingredient changes and review jumps, the review-first assessment, the new snapshot-download placement, fresh habit handoff, time updates and the separate lunch-plan-to-habit link. See the design notes for reference attribution and inspection limits.

## Calm interaction revision - 7 November 2026

Following visitor feedback, measurement and ingredient stories now change only through their buttons. Scroll-linked counters, image parallax, text reveals and pinned storytelling panels are removed; chapters use natural height rather than extended scroll distances. Motion defaults to off, while selection, language, calculations and planner controls remain available. Earlier motion descriptions above document superseded iterations.

Mobile follow-up: the meal builder still checked a legacy `reduced-motion` class while the shared site uses `motion-off`. Its four add/edit/navigation actions now use immediate native scrolling, consistent with the calm experience.

### Human routine experience — 10 November 2026

The ordinary-day homepage now connects a familiar Kozhikode lunch scene to a small first question, a proposed listen–plan–prepare–deliver–review service, the existing six-meal studio and a sustainable review rhythm. The assessment starts with the everyday obstacle, followed by area and goal; all eight stages and review safeguards remain. The optional eligible-adult result includes BMI with explicit limitations, not a health score.

`care.html` is an optional bilingual education guide covering fatigue, skin changes, glucose/insulin/muscle, fatty liver, sleep and BMI. It links primary clinical sources and separates medical assessment from Roza's proposed food service. It does not collect symptoms, diagnose, request reports or open an enquiry. New fictional human and food concepts are labelled and compressed as WebP. Existing Nano Banana images and nutrition reference calculations are preserved. `human-routine.css` and `human-routine.js` provide the shared calm presentation and native health-panel deep links.

Contact configuration remains deliberately blank. Prices, verified Roza contact, confirmed areas/fees, launch date/capacity and professional availability remain launch dependencies. See `design-qa.md` for this pass's verification and limitations.
