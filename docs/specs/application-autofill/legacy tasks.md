# Application autofill — Tasks

**Status:** Draft

Implementation tasks for an approved design. This file is also the record of the work. When a task is completed, mark it Done, write what was done in Outcome, and record any decision made while doing it inok  the Decision log.

Each task is one red→green→verify TDD cycle. Mark a task optional only when the feature still meets its requirements without it. Leave Decision log and Outcome empty until the task is done.

## Purpose

Break `design.md` into ordered, traceable work that an implementer can execute without inventing scope.

The repo has no product code and no test script lyet. T1 adds `npm test` and `npm run typecheck`. T4 adds `npm run build`.

## How to use

1. Pick the first task that is not Done and whose dependencies are Done.
2. Write the failing test named in the TDD plan, then the smallest implementation that passes it, then run the verify step.
3. Mark the task Done. Fill Outcome and Decision log (leave Decision log empty if no new choice was required).
4. Do not start the next task until this one is recorded.

## Status legend

- `[ ]` Pending — not started
- `[x]` Done — implemented; Outcome and Decision log filled during execution
- `(optional)` — the feature still meets requirements if this task is skipped

## Task overview

| ID | Title | Traces to | Depends on | Status |
| --- | --- | --- | --- | --- |
| T1 | Persist profile pieces without a derived copy or a passphrase | pieces only; no second copy; no passphrase | — | Pending |
| T2 | Keep the saved profile after a new browser session | profile survives a new session | T1 | Pending |
| T3 | Keep each browser’s profile in its own storage area | Chrome profile stays in Chrome; Opera GX profile stays in Opera GX | T1 | Pending |
| T4 | Declare the Manifest V3 package and unpacked build | Manifest V3 package (design scaffolding); no remote endpoint in the manifest | T1 | Pending |
| T5 | View, enter, and save every built-in fact and one resume file | options page built-in facts and resume | T1, T4 | Pending |
| T6 | Save user-added facts from a basic add-fact menu | basic add-fact menu; stored user-added facts | T5 | Pending |
| T7 | Identify fields from page cues | identify fields from cues | T1 | Pending |
| T8 | Write empty built-in text facts as a user edit and skip valued fields | built-ins with no extra facts; write as user input; leave valued fields | T7 | Pending |
| T9 | Leave every field unchanged when no facts are stored | no stored facts | T8 | Pending |
| T10 | Fill only the facts that are stored | partial profile | T8 | Pending |
| T11 | Fill one name field with the composed name | one name field | T8 | Pending |
| T12 | Fill two name fields as first and last, never the full name | two name fields; do not write the composed full name | T11 | Pending |
| T13 | Fill three name fields as first, middle, and last | three name fields; missing middle name | T12 | Pending |
| T14 | Do not use the one-, two-, or three-field name fills when there are four or more | four or more name fields, no 1/2/3 strategy | T13 | Pending |
| T15 | Fill four-or-more name fields only from the six exact labels | exact English and Spanish name labels; any other label refused; missing middle name | T14 | Pending |
| T16 | Exclude preferred, legal, and passport name fields from the name count | variants not counted; variants left unchanged | T15 | Pending |
| T17 | Join country code and national number into one phone field | single phone field | T8 | Pending |
| T18 | Fill phone piece fields from the matching piece | country-code and national-number fields | T17 | Pending |
| T19 | Compose a street or address-line from the pieces that exist | single street or address-line | T8 | Pending |
| T20 | Fill street-numbers and address-details fields, and skip a missing piece | street-numbers and address-details fields; missing street numbers; missing address details | T19 | Pending |
| T21 | Fill neighbourhood / localidad, and skip it when it is not stored | neighbourhood / localidad; missing locality | T8 | Pending |
| T22 | Compose a full address without neighbourhood / localidad | full address excludes locality | T19, T21 | Pending |
| T23 | Fill city, state/region, postal code, and country from the matching piece | city, state/region, postal code, country | T8 | Pending |
| T24 | Fill one date-of-birth field from the stored parts | single date of birth | T8 | Pending |
| T25 | Fill date-of-birth month, day, and year fields from the stored parts | month, day, and year for date of birth | T24 | Pending |
| T26 | Leave dates that are not date of birth unchanged | date other than date of birth | T24 | Pending |
| T27 | Set stored choices through the page widget without advancing | US work authorization, sponsorship, EEO, how-heard choice; widget; do not advance; valued choice unchanged | T8 | Pending |
| T28 | Leave non-US work authorization and sponsorship unchanged | non-US authorization or sponsorship | T27 | Pending |
| T29 | Write a user-added fact only on an exact cue match | user-added exact match; not the recorded question; preferred name only as its own fact | T6, T8, T16 | Pending |
| T30 | Leave a field unchanged when it matches a built-in fact and a user-added fact | dual mapping | T8, T29 | Pending |
| T31 | Leave a field unchanged when the mapping is missing or ambiguous | missing or ambiguous mapping | T22, T29 | Pending |
| T32 | Leave unmapped open-ended prompts unchanged and do not invent text | do not invent text; open-ended prompt | T29 | Pending |
| T33 | Leave free-text “how did you hear about us” unchanged unless a user-added fact maps to it | free-text how-heard | T27, T29 | Pending |
| T34 | Do not activate Submit, Next, Continue, or agree-to-terms | do not activate those controls | T8 | Pending |
| T35 | Attach the chosen resume to an empty resume or CV upload | attach available resume | T5, T8 | Pending |
| T36 | Do not attach the resume in any other case | no resume upload; non-resume upload; upload already has a file; no file chosen; file unavailable | T35 | Pending |
| T37 | Classify a job application without a job-board list | unnamed job board; not login, checkout, or settings | T8, T17 | Pending |
| T38 | Store auto-mode for this browser session only | new session starts off; auto-mode stays on until popup-off or a new session | T1, T4 | Pending |
| T39 | Relay a fill to the tab without putting the profile in the message | icon fill relay; no profile in the relay | T38 | Pending |
| T40 | Turn auto-mode on and request a fill when the popup opens | icon click turns auto-mode on; icon click requests a fill | T4, T38, T39 | Pending |
| T41 | Turn auto-mode on or off from the popup, and do not turn it off on open | popup on/off control; off only from that control; open does not turn it off | T40 | Pending |
| T42 | Fill the current job application from this browser’s stored profile | icon fill of an application; unnamed board fill; pages do not receive the stored profile; saved user-added fact is filled | T5, T8, T29, T37, T39 | Pending |
| T43 | Do not fill while auto-mode is off | auto-mode off; job application stays unfilled until auto-mode is on; popup-off stays off | T38, T42 | Pending |
| T44 | Fill the current application and a later step while auto-mode is on | auto-mode fills without another click; later step; listener does not fill while off | T23, T43 | Pending |
| T45 | Do not fill a page that is not a job application | icon click on a non-application; auto-mode on a non-application; login, checkout, and settings | T17, T37, T42, T44 | Pending |
| T46 | Fill remaining blanks on a later pass, including an empty resume upload | later fill leaves valued fields and completes blanks | T23, T35, T42, T44 | Pending |
| T47 | Keep unfilled profile facts out of the page | web pages cannot read the stored profile | T5, T42 | Pending |
| T48 | Keep the profile out of places other extensions can read | other extensions cannot read the profile | T3, T4, T42 | Pending |
| T49 | Do not send profile contents off the machine | no remote call includes profile contents | T5, T39, T42 | Pending |
| T50 | Expose options, auto-mode, and filling from one unpacked package | unpacked load in Chrome; unpacked load in Opera GX | T4, T5, T6, T40, T41, T42 | Pending |
| T51 | Use the fact saved on the options page on the next fill of an empty field | edited fact is what later fills use | T5, T42 | Pending |

## Requirements coverage

Every acceptance criterion from `requirements.md` appears exactly once in the left column.

| Criterion | Task(s) |
| --- | --- |
| WHEN the user opens the extension’s options page THE SYSTEM SHALL let the user view, enter, and save these built-in profile facts: first name; middle name (optional); last name; date of birth; email; phone country code; phone national number; street numbers; address details for apartment number or similar; city; state/region; postal code; country; neighbourhood / localidad; LinkedIn URL; GitHub URL; portfolio or personal-site URL; US work authorization; whether US sponsorship is needed; gender; race/ethnicity; veteran status; disability status; a decline-to-answer choice for each of those EEO facts; one canned “how did you hear about us” value; and one resume file | T5 |
| WHEN the user saves name, phone, address, or date of birth THE SYSTEM SHALL store that fact as the pieces listed above so a later fill can compose or split it to match the page | T1, T5 |
| WHEN the user saves a profile fact THE SYSTEM SHALL not store a second copy of that fact that can disagree with the saved pieces | T1, T5 |
| WHEN the user changes a stored fact on the options page and saves THE SYSTEM SHALL use the updated fact on fills after that save | T51 |
| WHEN the user starts a new session in the same browser after saving a profile THE SYSTEM SHALL still have those saved facts available for filling | T2 |
| WHEN the user saves the profile THE SYSTEM SHALL save and later reuse it without requiring a passphrase | T1, T5 |
| WHEN the user saves a profile in Chrome THE SYSTEM SHALL keep that profile only in Chrome and shall not make it available in Opera GX | T3 |
| WHEN the user saves a profile in Opera GX THE SYSTEM SHALL keep that profile only in Opera GX and shall not make it available in Chrome | T3 |
| WHEN the user opens the extension’s options page THE SYSTEM SHALL present a basic, non-stylized menu to add a fact and the question or questions that fact maps to | T6 |
| WHEN the user adds a fact and the questions it maps to and saves THE SYSTEM SHALL store that fact and those mappings with the profile and use them on fills after that save | T6, T29, T42 |
| WHEN a fill runs and a field has no value and that field’s label, accessible name, or placeholder is a question the user recorded for a stored user-added fact THE SYSTEM SHALL write that stored value into the field as if the user had typed or selected it | T29, T42 |
| WHEN a fill runs and a field’s label, accessible name, and placeholder are not the question the user recorded for a stored user-added fact THE SYSTEM SHALL not fill that field from that user-added fact | T29 |
| WHEN the user has not added any extra facts THE SYSTEM SHALL still fill from the built-in facts | T8 |
| WHEN the user clicks the extension icon THE SYSTEM SHALL turn auto-mode on | T40 |
| WHEN the user clicks the extension icon and the current tab is a job application (an apply-style page or a page of application-style fields, not a login, checkout, or settings form) THE SYSTEM SHALL fill that tab’s fields that have no value and that map cleanly to stored profile facts | T40, T42 |
| WHEN the user clicks the extension icon and the current tab is not a job application THE SYSTEM SHALL not fill any fields on that tab | T45 |
| WHEN auto-mode is on THE SYSTEM SHALL keep auto-mode on until the user turns it off from the popup or the browser starts a new session | T38, T41 |
| WHEN the browser starts a new session THE SYSTEM SHALL set auto-mode off | T38 |
| WHEN auto-mode is off THE SYSTEM SHALL not fill any fields | T43, T44 |
| WHEN the user opens the extension popup THE SYSTEM SHALL present a control that turns auto-mode on or off | T41 |
| WHEN the user turns auto-mode off from the popup THE SYSTEM SHALL leave auto-mode off and not fill fields until auto-mode is turned on again | T41, T43 |
| WHEN auto-mode is on and the current tab is a job application (an apply-style page or a page of application-style fields, not a login, checkout, or settings form) THE SYSTEM SHALL fill fields that have no value and that map cleanly to stored profile facts without requiring a further click | T44 |
| WHEN auto-mode is on and the current tab is not a job application THE SYSTEM SHALL not fill any fields | T45 |
| WHEN auto-mode is on and the user advances to another step of a job application THE SYSTEM SHALL fill fields on that step that have no value and that map cleanly to stored profile facts without requiring another click | T44 |
| WHEN a fill runs THE SYSTEM SHALL identify fields from the page’s labels, accessible names, placeholders, and similar cues | T7 |
| WHEN a fill runs on a job application hosted by a job board the user did not name or configure THE SYSTEM SHALL still fill fields that have no value and that map cleanly to stored facts | T37, T42 |
| WHEN a fill runs and a field has no value and maps cleanly to a stored profile fact THE SYSTEM SHALL write that stored value into the field as if the user had typed or selected it, so the page treats the field as filled | T8 |
| WHEN a fill runs and a choice field has no value and maps cleanly to stored US work authorization, sponsorship, an EEO fact, or the canned “how did you hear about us” value THE SYSTEM SHALL set that choice as if the user had selected it | T27 |
| WHEN a fill runs and the page presents exactly one field asking for the applicant’s first, middle, last, or full name THE SYSTEM SHALL fill that field with the composed stored name, including middle name only if it is stored, if that field has no value | T11 |
| WHEN a fill runs and the page presents exactly two fields asking for the applicant’s first, middle, last, or full name THE SYSTEM SHALL fill each of those fields that has no value as first/name and last name from the stored pieces | T12 |
| WHEN a fill runs and the page presents exactly two fields asking for the applicant’s first, middle, last, or full name THE SYSTEM SHALL not write a composed full name into either field | T12 |
| WHEN a fill runs and the page presents exactly three fields asking for the applicant’s first, middle, last, or full name THE SYSTEM SHALL fill each of those fields that has no value as first name, middle name, and last name from the stored pieces | T13 |
| WHEN a fill runs and the page presents four or more fields asking for the applicant’s first, middle, last, or full name THE SYSTEM SHALL not use the one-, two-, or three-field name fills | T14 |
| WHEN a fill runs, the page presents four or more fields asking for the applicant’s first, middle, last, or full name, and a field’s label is exactly `first name` or `primer nombre` THE SYSTEM SHALL fill that field from the stored first name if that field has no value | T15 |
| WHEN a fill runs, the page presents four or more fields asking for the applicant’s first, middle, last, or full name, and a field’s label is exactly `last name` or `apellido` THE SYSTEM SHALL fill that field from the stored last name if that field has no value | T15 |
| WHEN a fill runs, the page presents four or more fields asking for the applicant’s first, middle, last, or full name, and a field’s label is exactly `middle name` or `segundo nombre` THE SYSTEM SHALL fill that field from the stored middle name if that field has no value | T15 |
| WHEN a fill runs, the page presents four or more fields asking for the applicant’s first, middle, last, or full name, and a field’s label is not exactly `first name`, `primer nombre`, `last name`, `apellido`, `middle name`, or `segundo nombre` THE SYSTEM SHALL not fill that field from the stored first, middle, or last name | T15 |
| WHEN a fill runs and the page has a single phone field that has no value and country code and national number are stored THE SYSTEM SHALL fill that field by joining those pieces | T17 |
| WHEN a fill runs and the page has a country-code field and/or a national-number field THE SYSTEM SHALL fill each of those fields that has no value from the matching stored piece | T18 |
| WHEN a fill runs and the page has a single street or address-line field that has no value THE SYSTEM SHALL fill that field by composing the stored street-numbers piece and the stored address-details piece that exist | T19 |
| WHEN a fill runs and the page has a street-numbers field and/or an address-details field (apartment number or similar) THE SYSTEM SHALL fill each of those fields that has no value from the matching stored piece | T20 |
| WHEN a fill runs and the page has a neighbourhood or localidad field that has no value and neighbourhood / localidad is stored THE SYSTEM SHALL fill that field from the stored neighbourhood / localidad | T21 |
| WHEN a fill runs and the page has a single full-address field (not a street-only or address-line field) that has no value and that maps cleanly to stored address pieces other than neighbourhood / localidad THE SYSTEM SHALL fill that field by composing those stored pieces | T22 |
| WHEN a fill runs and the page has a city, state/region, postal code, and/or country field THE SYSTEM SHALL fill each of those fields that has no value from the matching stored piece | T23 |
| WHEN a fill runs and the page has a single date-of-birth field that has no value and date of birth is stored THE SYSTEM SHALL fill that field from the stored date of birth | T24 |
| WHEN a fill runs and the page has a month, day, and/or year field for date of birth and date of birth is stored THE SYSTEM SHALL fill each of those fields that has no value from the stored date of birth | T25 |
| WHEN a fill runs, the user has chosen a resume file, that file is available, and the page has a resume or CV upload field that has no file THE SYSTEM SHALL attach that file to the upload field | T35 |
| WHEN a fill runs and the page has no resume or CV upload field THE SYSTEM SHALL not attach a file | T36 |
| WHEN a fill runs and the page has a file upload that is not a resume or CV upload THE SYSTEM SHALL not attach the resume file to that upload | T36 |
| WHEN a fill runs and a resume or CV upload field already has a file THE SYSTEM SHALL leave that upload field unchanged | T36 |
| WHEN a fill runs and a field already has a value THE SYSTEM SHALL leave that field unchanged | T8, T27, T36 |
| WHEN a later fill runs from an icon click or from auto-mode and some fields already have values THE SYSTEM SHALL fill remaining fields that have no value and that map cleanly to stored profile facts, including attaching the chosen resume file to a resume or CV upload that still has no file | T46 |
| WHEN a fill runs and a field’s mapping to the profile is missing or ambiguous THE SYSTEM SHALL leave that field unchanged | T31 |
| WHEN a fill runs and filling a field would require generating, paraphrasing, or otherwise inventing text that is not already stored THE SYSTEM SHALL leave that field unchanged | T32 |
| WHEN a fill runs and a field is an open-ended prompt for original writing (cover letter, why the applicant wants the job, tell-us-about-a-time, or similar) and no stored fact is mapped to that question THE SYSTEM SHALL leave that field unchanged | T32 |
| WHEN a fill runs THE SYSTEM SHALL not activate Submit, Next, Continue, or an agree-to-terms control when doing so would advance or complete the application | T27, T34 |
| WHEN setting a stored value requires using a widget such as a dropdown THE SYSTEM SHALL set the stored value through that widget without advancing or completing the application | T27 |
| WHEN the profile is saved THE SYSTEM SHALL keep the stored profile on the user’s machine so that web pages cannot read it | T42, T47 |
| WHEN the profile is saved THE SYSTEM SHALL keep the stored profile so that other extensions cannot read it | T48 |
| WHEN the extension runs THE SYSTEM SHALL not send profile contents off the user’s machine, including through analytics, crash reports, or other remote calls that include profile contents | T4, T39, T49 |
| WHEN the user loads the extension from a local folder into Chrome THE SYSTEM SHALL make the options page, the auto-mode control, and filling available in Chrome | T50 |
| WHEN the user loads the extension from a local folder into Opera GX THE SYSTEM SHALL make the options page, the auto-mode control, and filling available in Opera GX | T50 |
| WHEN a fill runs and no profile facts are stored THE SYSTEM SHALL leave every field unchanged | T9 |
| WHEN a fill runs and only some profile facts are stored THE SYSTEM SHALL fill fields that have no value and that map cleanly to stored facts and leave the rest unchanged | T10 |
| WHEN a fill runs and middle name is not stored THE SYSTEM SHALL leave middle-name fields unchanged | T13, T15 |
| WHEN a fill runs and the page presents preferred-name, legal-name, or name-as-on-passport fields THE SYSTEM SHALL not count those fields toward the one-, two-, three-, or four-or-more name fills | T16 |
| WHEN a fill runs and the page asks for a name variant that is not stored as its own fact (preferred name, legal name, or name as on passport) THE SYSTEM SHALL leave that field unchanged | T16 |
| WHEN a fill runs and the page asks for a date other than date of birth and no stored fact is mapped to that question THE SYSTEM SHALL leave that field unchanged | T26 |
| WHEN a fill runs and “how did you hear about us” is a free-text field and no stored fact is mapped to that question THE SYSTEM SHALL leave that field unchanged | T33 |
| WHEN a fill runs and “how did you hear about us” is a choice field that has no value and that maps cleanly to the stored canned value THE SYSTEM SHALL select that stored value | T27 |
| WHEN a fill runs and the page asks about work authorization or sponsorship for a country other than the United States and no stored fact is mapped to that question THE SYSTEM SHALL leave those fields unchanged | T28 |
| WHEN a fill runs and street numbers are not stored THE SYSTEM SHALL leave street-numbers fields unchanged | T20 |
| WHEN a fill runs and address details (apartment number or similar) are not stored THE SYSTEM SHALL leave address-details fields unchanged | T20 |
| WHEN a fill runs and neighbourhood / localidad is not stored THE SYSTEM SHALL leave neighbourhood and localidad fields unchanged | T21 |
| WHEN a fill runs, the page has a resume or CV upload field, and the user has not chosen a resume file THE SYSTEM SHALL leave the upload field unchanged | T36 |
| WHEN a fill runs, the page has a resume or CV upload field, the user has chosen a resume file, and that file is not available THE SYSTEM SHALL leave the upload field unchanged | T36 |
| WHEN auto-mode is on and the current tab is a login, checkout, or settings form that is not a job application THE SYSTEM SHALL not fill any fields | T45 |
| WHEN auto-mode is off and the current tab is a job application THE SYSTEM SHALL not fill any fields until auto-mode is turned on | T43, T44 |
| WHEN a fill runs and a field maps to both a built-in fact and a user-added fact THE SYSTEM SHALL leave that field unchanged | T30 |

## Tasks

### T1: Persist profile pieces without a derived copy or a passphrase

- Status: [ ] Pending
- Traces to: WHEN the user saves name, phone, address, or date of birth THE SYSTEM SHALL store that fact as the pieces listed above so a later fill can compose or split it to match the page; WHEN the user saves a profile fact THE SYSTEM SHALL not store a second copy of that fact that can disagree with the saved pieces; WHEN the user saves the profile THE SYSTEM SHALL save and later reuse it without requiring a passphrase
- Depends on: none
- Objective: Add the TypeScript test and typecheck commands, and persist name, phone, address, and date of birth only as the design’s pieces, with no passphrase.
- TDD plan:
  - Red: `src/profile/profile-store.test.ts` test `saves name, phone, address, and date of birth as pieces without a derived duplicate or a passphrase`. Save first `Ada`, middle `Byron`, last `Lovelace`, phone country code `+1`, national number `5551234567`, street numbers `10`, address details `Apt 4`, city `Mexico City`, region `CDMX`, postal code `06700`, country `Mexico`, locality `Roma Norte`, and date of birth year `1990`, month `1`, day `2` through `saveProfile(profile, storage)` (no passphrase argument). Load returns those pieces. The stored `profile` JSON has no `fullName`, `fullPhone`, `fullAddress`, or date string. A blank middle name is omitted. There is no unlock or passphrase API.
  - Green: Add `package.json` scripts `test` (`vitest run`) and `typecheck` (`tsc --noEmit`), strict TypeScript, vitest with jsdom, and `src/profile/profile-store.ts`. Persist one `profile` object of pieces through a `StorageArea` `get`/`set` port. `userAdded` defaults to `[]`.
  - Verify: `npm test` and `npm run typecheck` (this task adds both; the repo has neither until then)
- Decision log:
- Outcome:

### T2: Keep the saved profile after a new browser session

- Status: [ ] Pending
- Traces to: WHEN the user starts a new session in the same browser after saving a profile THE SYSTEM SHALL still have those saved facts available for filling
- Depends on: T1
- Objective: A new browser session still loads the profile saved in this browser’s local storage.
- TDD plan:
  - Red: `src/profile/profile-session.test.ts` test `keeps the saved profile when session storage is replaced`. Save a profile into the local area, replace the session area with an empty one, and assert `loadProfile` still returns the saved email.
  - Green: Write the profile only to the local storage area, never to session storage.
  - Verify: `npm test` and `npm run typecheck` (scripts added in T1)
- Decision log:
- Outcome:

### T3: Keep each browser’s profile in its own storage area

- Status: [ ] Pending
- Traces to: WHEN the user saves a profile in Chrome THE SYSTEM SHALL keep that profile only in Chrome and shall not make it available in Opera GX; WHEN the user saves a profile in Opera GX THE SYSTEM SHALL keep that profile only in Opera GX and shall not make it available in Chrome
- Depends on: T1
- Objective: Chrome and Opera GX each use their own `chrome.storage.local` area, and neither save is visible in the other.
- TDD plan:
  - Red: `src/profile/browser-areas.test.ts` test `does not show a profile saved in one browser storage area in the other`. Two in-memory `chrome.storage.local` areas stand in for Chrome and Opera GX. Save email `chrome@example.com` in the Chrome area and assert the Opera GX load is empty. Save email `opera@example.com` in the Opera GX area and assert the Chrome load is unchanged. Assert `chrome.storage.sync` is never called.
  - Green: Bind the store to the `chrome.storage.local` object it is given. Do not call `chrome.storage.sync`.
  - Verify: `npm test` and `npm run typecheck`
- Decision log:
- Outcome:

### T4: Declare the Manifest V3 package and unpacked build

- Status: [ ] Pending
- Traces to: Design scaffolding for the Manifest V3 package (options page, popup, service worker, content script). WHEN the extension runs THE SYSTEM SHALL not send profile contents off the user’s machine, including through analytics, crash reports, or other remote calls that include profile contents (manifest has no remote endpoint; behavior is T49)
- Depends on: T1
- Objective: One unpacked Manifest V3 package declares the four extension surfaces and builds into a local folder, with no remote endpoint.
- TDD plan:
  - Red: `src/manifest.test.ts` test `declares a Manifest V3 unpacked package with options, popup, service worker, and content script and no remote endpoint`. Assert `manifest_version` 3, `options_ui`, `action.default_popup` (popup open is the toolbar click), a background service worker, and a content script on `http://*/*` and `https://*/*` at `document_idle` whose world is not `MAIN`. Permissions are `storage`, `unlimitedStorage`, and `activeTab`. Assert there is no `update_url`, no `externally_connectable`, and no analytics host. The build output contains `manifest.json`, the options page, the popup, the service worker, and the content script.
  - Green: Add `manifest.json`, stub `src/options/options.html`, `src/options/options.ts`, `src/popup/popup.html`, `src/popup/popup.ts`, `src/background/service-worker.ts`, and `src/content/content-script.ts`. Add `esbuild` and `@types/chrome`. Add `npm run build` (`node esbuild.config.mjs`) to bundle those TypeScript entries and copy the manifest and HTML into the unpacked folder.
  - Verify: `npm test`, `npm run typecheck`, and `npm run build` (this task adds `build`)
- Decision log:
- Outcome:

### T5: View, enter, and save every built-in fact and one resume file

- Status: [ ] Pending
- Traces to: WHEN the user opens the extension’s options page THE SYSTEM SHALL let the user view, enter, and save these built-in profile facts: first name; middle name (optional); last name; date of birth; email; phone country code; phone national number; street numbers; address details for apartment number or similar; city; state/region; postal code; country; neighbourhood / localidad; LinkedIn URL; GitHub URL; portfolio or personal-site URL; US work authorization; whether US sponsorship is needed; gender; race/ethnicity; veteran status; disability status; a decline-to-answer choice for each of those EEO facts; one canned “how did you hear about us” value; and one resume file; WHEN the user saves name, phone, address, or date of birth THE SYSTEM SHALL store that fact as the pieces listed above so a later fill can compose or split it to match the page; WHEN the user saves a profile fact THE SYSTEM SHALL not store a second copy of that fact that can disagree with the saved pieces; WHEN the user saves the profile THE SYSTEM SHALL save and later reuse it without requiring a passphrase
- Depends on: T1, T4
- Objective: The options page shows every built-in fact and one resume file, saves them as pieces plus one resume record, and shows them again on a later open.
- TDD plan:
  - Red: `src/options/options.test.ts` test `views, enters, and saves every built-in fact and one resume file`. Render `options.html`. Assert a control for each built-in fact in the criterion, including optional middle name, date of birth as year, month, and day, one resume file input named `Resume`, and a decline-to-answer choice for gender, race/ethnicity, veteran status, and disability status. US work authorization can also be saved as `Decline to answer`. There is no passphrase field. Set every fact, choose a resume file, and save. Reload and assert the controls show the saved values. The local `profile` record stores pieces only (no `fullName`, `fullPhone`, `fullAddress`, or date string). Middle name may be omitted. One `resume` record holds `{ fileName, mimeType, bytes }` with bytes as base64, not a second copy inside `profile`. Saving another file replaces that record.
  - Green: Build the options form and wire Save to `saveProfile` and the single resume record in `chrome.storage.local` for this browser.
  - Verify: `npm test`, `npm run typecheck`, and `npm run build`
- Decision log:
- Outcome:

### T6: Save user-added facts from a basic add-fact menu

- Status: [ ] Pending
- Traces to: WHEN the user opens the extension’s options page THE SYSTEM SHALL present a basic, non-stylized menu to add a fact and the question or questions that fact maps to; WHEN the user adds a fact and the questions it maps to and saves THE SYSTEM SHALL store that fact and those mappings with the profile and use them on fills after that save (the menu stores them; fills are T29 and T42)
- Depends on: T5
- Objective: The options page has a plain menu that saves a fact value and the question strings it maps to on the profile.
- TDD plan:
  - Red: `src/options/add-fact.test.ts` test `saves a user-added fact and its questions from a plain add-fact menu`. The menu is native `input` and `button` controls, not a custom element. Add a value `Campus`, add questions `Alumni network` and `Referral`, remove `Referral`, and save. The stored `userAdded` item is `{ id, value: "Campus", questions: ["Alumni network"] }`. Save again after editing the value and assert `id` is unchanged.
  - Green: Add the plain menu to the options page and persist `UserAddedFact` records on the profile through `saveProfile`.
  - Verify: `npm test`, `npm run typecheck`, and `npm run build`
- Decision log:
- Outcome:

### T7: Identify fields from page cues

- Status: [ ] Pending
- Traces to: WHEN a fill runs THE SYSTEM SHALL identify fields from the page’s labels, accessible names, placeholders, and similar cues
- Depends on: T1
- Objective: Field discovery records the label, accessible name, placeholder, and the similar cues the design names.
- TDD plan:
  - Red: `src/fill/cues.test.ts` test `collects label, accessible name, placeholder, and similar cues`. One fixture field per mechanism: a `<label for>`, an `aria-label`, a placeholder, `aria-labelledby`, a fieldset `legend`, and an `autocomplete` attribute. `collectFields` returns each cue on the matching control.
  - Green: Add `src/fill/cues.ts` with that collection. Do not fill fields in this task.
  - Verify: `npm test` and `npm run typecheck`
- Decision log:
- Outcome:

### T8: Write empty built-in text facts as a user edit and skip valued fields

- Status: [ ] Pending
- Traces to: WHEN the user has not added any extra facts THE SYSTEM SHALL still fill from the built-in facts; WHEN a fill runs and a field has no value and maps cleanly to a stored profile fact THE SYSTEM SHALL write that stored value into the field as if the user had typed or selected it, so the page treats the field as filled; WHEN a fill runs and a field already has a value THE SYSTEM SHALL leave that field unchanged (text; a valued choice is T27 and a valued file is T36)
- Depends on: T7
- Objective: `fill` writes stored email and URL facts into empty fields as a user edit, including when `userAdded` is empty, and does not change a text field that already has a value.
- TDD plan:
  - Red: `src/fill/write-built-ins.test.ts` test `writes stored email and URL facts into empty fields as user input and does not change a field that already has a value`. Profile email `ada@example.com`, LinkedIn, GitHub, and portfolio URLs, `userAdded: []`. Cues, after trim and ASCII case fold, are `Email`, `email address` (the design’s synonym example), autocomplete `email`, `LinkedIn URL`, `GitHub URL`, `Portfolio`, and `Personal site`. Override one empty email input’s own `value` property so a plain assignment does not stick; assert the stored email still appears and that `input` and `change` fire. A second email input whose value is `keep me` stays `keep me`.
  - Green: Add `src/fill/fill.ts`. For an empty clean text mapping, set the value with the native setter and dispatch `input` and `change`. Skip controls that already have a user-visible value. Do not add further synonyms.
  - Verify: `npm test` and `npm run typecheck`
- Decision log:
- Outcome:

### T9: Leave every field unchanged when no facts are stored

- Status: [ ] Pending
- Traces to: WHEN a fill runs and no profile facts are stored THE SYSTEM SHALL leave every field unchanged
- Depends on: T8
- Objective: An empty profile does not write any field.
- TDD plan:
  - Red: `src/fill/empty-profile.test.ts` test `leaves every field unchanged when no profile facts are stored`. `fill` on a page with an empty email field and an empty profile leaves the email empty.
  - Green: If the loaded profile has no stored facts, return without writing.
  - Verify: `npm test` and `npm run typecheck`
- Decision log:
- Outcome:

### T10: Fill only the facts that are stored

- Status: [ ] Pending
- Traces to: WHEN a fill runs and only some profile facts are stored THE SYSTEM SHALL fill fields that have no value and that map cleanly to stored facts and leave the rest unchanged
- Depends on: T8
- Objective: A partial profile fills empty clean mappings and leaves the rest unchanged.
- TDD plan:
  - Red: `src/fill/partial-profile.test.ts` test `fills only empty fields that map to stored facts`. Store email only. An empty email field receives it, an empty GitHub URL field stays empty, and an empty `Shoe size` field stays empty.
  - Green: Write a mapping only when the piece it needs is stored.
  - Verify: `npm test` and `npm run typecheck`
- Decision log:
- Outcome:

### T11: Fill one name field with the composed name

- Status: [ ] Pending
- Traces to: WHEN a fill runs and the page presents exactly one field asking for the applicant’s first, middle, last, or full name THE SYSTEM SHALL fill that field with the composed stored name, including middle name only if it is stored, if that field has no value
- Depends on: T8
- Objective: Exactly one counted name field receives the stored name joined in order, including middle name only when it is stored.
- TDD plan:
  - Red: `src/fill/name-one.test.ts` test `fills the only name field with the composed stored name`. Count a field when its label, accessible name, or placeholder, after trim and ASCII case fold, is `first name`, `middle name`, `last name`, `full name`, `primer nombre`, `segundo nombre`, or `apellido`, or its autocomplete is `given-name`, `additional-name`, `family-name`, or `name`. With first `Ada`, middle `Byron`, and last `Lovelace`, one empty `Full name` field becomes `Ada Byron Lovelace`. With middle omitted, a field labeled `Primer nombre` becomes `Ada Lovelace`. A valued name field stays as it is. Do not add name synonyms beyond this list.
  - Green: Implement the count-1 branch in `fill`. Join stored first, middle (only if stored and not blank), and last with single spaces, skipping absent pieces.
  - Verify: `npm test` and `npm run typecheck`
- Decision log:
- Outcome:

### T12: Fill two name fields as first and last, never the full name

- Status: [ ] Pending
- Traces to: WHEN a fill runs and the page presents exactly two fields asking for the applicant’s first, middle, last, or full name THE SYSTEM SHALL fill each of those fields that has no value as first/name and last name from the stored pieces; WHEN a fill runs and the page presents exactly two fields asking for the applicant’s first, middle, last, or full name THE SYSTEM SHALL not write a composed full name into either field
- Depends on: T11
- Objective: Exactly two counted name fields are filled as first and last from the pieces, and neither receives the composed full name.
- TDD plan:
  - Red: `src/fill/name-two.test.ts` test `fills two name fields from first and last and never writes the composed full name`. Middle is stored. `First name` and `Last name` become `Ada` and `Lovelace`. `Full name` paired with `Last name` becomes `Ada` and `Lovelace`, not `Ada Byron Lovelace`. `Primer nombre` and `Apellido` become `Ada` and `Lovelace`. A valued last-name field stays. Two fields that do not distinguish a last-name field from the other name field stay empty.
  - Green: Add the count-2 branch. The last-name cue gets `name.last`. The other counted field gets `name.first` only.
  - Verify: `npm test` and `npm run typecheck`
- Decision log:
- Outcome:

### T13: Fill three name fields as first, middle, and last

- Status: [ ] Pending
- Traces to: WHEN a fill runs and the page presents exactly three fields asking for the applicant’s first, middle, last, or full name THE SYSTEM SHALL fill each of those fields that has no value as first name, middle name, and last name from the stored pieces; WHEN a fill runs and middle name is not stored THE SYSTEM SHALL leave middle-name fields unchanged
- Depends on: T12
- Objective: Exactly three counted name fields are filled from first, middle, and last, and a missing middle name leaves the middle field unchanged.
- TDD plan:
  - Red: `src/fill/name-three.test.ts` test `fills three name fields from first, middle, and last`. Labels `First name`, `Middle name`, and `Last name` become `Ada`, `Byron`, and `Lovelace`. The Spanish labels `primer nombre`, `segundo nombre`, and `apellido` do the same. When middle is absent, the middle field stays empty and last still gets `Lovelace`. A prefilled first-name field stays.
  - Green: Add the count-3 branch. Map by cue. Do not move last name into an empty middle field.
  - Verify: `npm test` and `npm run typecheck`
- Decision log:
- Outcome:

### T14: Do not use the one-, two-, or three-field name fills when there are four or more

- Status: [ ] Pending
- Traces to: WHEN a fill runs and the page presents four or more fields asking for the applicant’s first, middle, last, or full name THE SYSTEM SHALL not use the one-, two-, or three-field name fills
- Depends on: T13
- Objective: Four or more counted name fields do not receive the one-, two-, or three-field name treatment.
- TDD plan:
  - Red: `src/fill/name-four-strategy.test.ts` test `does not use the one-, two-, or three-field name fills when four or more name fields are present`. Four empty fields labeled `Full name` stay empty. None receive `Ada Byron Lovelace`, `Ada`, or `Lovelace`.
  - Green: When the counted name fields are four or more, skip the count 1, 2, and 3 branches.
  - Verify: `npm test` and `npm run typecheck`
- Decision log:
- Outcome:

### T15: Fill four-or-more name fields only from the six exact labels

- Status: [ ] Pending
- Traces to: WHEN a fill runs, the page presents four or more fields asking for the applicant’s first, middle, last, or full name, and a field’s label is exactly `first name` or `primer nombre` THE SYSTEM SHALL fill that field from the stored first name if that field has no value; WHEN a fill runs, the page presents four or more fields asking for the applicant’s first, middle, last, or full name, and a field’s label is exactly `last name` or `apellido` THE SYSTEM SHALL fill that field from the stored last name if that field has no value; WHEN a fill runs, the page presents four or more fields asking for the applicant’s first, middle, last, or full name, and a field’s label is exactly `middle name` or `segundo nombre` THE SYSTEM SHALL fill that field from the stored middle name if that field has no value; WHEN a fill runs, the page presents four or more fields asking for the applicant’s first, middle, last, or full name, and a field’s label is not exactly `first name`, `primer nombre`, `last name`, `apellido`, `middle name`, or `segundo nombre` THE SYSTEM SHALL not fill that field from the stored first, middle, or last name; WHEN a fill runs and middle name is not stored THE SYSTEM SHALL leave middle-name fields unchanged
- Depends on: T14
- Objective: On a four-or-more name page, an empty field is filled from a name piece only when its label is one of the six exact English or Spanish strings.
- TDD plan:
  - Red: `src/fill/name-four-labels.test.ts` test `fills four-or-more name fields only from the six exact labels`. After trimming ASCII whitespace and ASCII case fold, `First name` and `primer nombre` get `Ada`, `Last name` and `APELLIDO` get `Lovelace`, and `middle name` and `Segundo nombre` get `Byron`. `full name`, `given name`, `first  name` (two internal spaces), and a valued `first name` stay unchanged. When middle is absent, `segundo nombre` stays empty.
  - Green: Add only that exact-label branch for count ≥ 4. Compare the label, not the accessible name or placeholder. Do not add translations.
  - Verify: `npm test` and `npm run typecheck`
- Decision log:
- Outcome:

### T16: Exclude preferred, legal, and passport name fields from the name count

- Status: [ ] Pending
- Traces to: WHEN a fill runs and the page presents preferred-name, legal-name, or name-as-on-passport fields THE SYSTEM SHALL not count those fields toward the one-, two-, three-, or four-or-more name fills; WHEN a fill runs and the page asks for a name variant that is not stored as its own fact (preferred name, legal name, or name as on passport) THE SYSTEM SHALL leave that field unchanged
- Depends on: T15
- Objective: Preferred-name, legal-name, and name-as-on-passport fields are not counted as name fields and are not filled from first, middle, or last.
- TDD plan:
  - Red: `src/fill/name-variants.test.ts` test `excludes preferred, legal, and passport name fields from the name-field count and leaves them unchanged`. Match those fields when a cue, after trim and ASCII case fold, is `preferred name`, `legal name`, or `name as on passport`. One `First name` plus `Preferred name` is count 1: the first-name field gets `Ada Byron Lovelace` and the preferred field stays empty. `First name`, `Last name`, and `PREFERRED NAME` is count 2: `Ada` and `Lovelace` only. First, middle, last, and `Legal name` is count 3. Four counted name fields plus `Name as on passport` still use the exact-label rule, and the passport field stays empty. A page of only the three variant fields stays empty.
  - Green: Exclude those fields from the census and do not fill them from name pieces.
  - Verify: `npm test` and `npm run typecheck`
- Decision log:
- Outcome:

### T17: Join country code and national number into one phone field

- Status: [ ] Pending
- Traces to: WHEN a fill runs and the page has a single phone field that has no value and country code and national number are stored THE SYSTEM SHALL fill that field by joining those pieces
- Depends on: T8
- Objective: One empty phone field is filled by joining the stored country code and national number when both are stored.
- TDD plan:
  - Red: `src/fill/phone-join.test.ts` test `joins stored country code and national number into an empty phone field`. Label `Phone` or autocomplete `tel`, both pieces stored, value becomes `+1 5551234567` (`countryCode + " " + nationalNumber`), and `input` and `change` fire. If either piece is missing, the phone field stays empty.
  - Green: Add that join in `fill`. Do not store a full phone string.
  - Verify: `npm test` and `npm run typecheck`
- Decision log:
- Outcome:

### T18: Fill phone piece fields from the matching piece

- Status: [ ] Pending
- Traces to: WHEN a fill runs and the page has a country-code field and/or a national-number field THE SYSTEM SHALL fill each of those fields that has no value from the matching stored piece
- Depends on: T17
- Objective: Empty country-code and national-number fields each receive only their stored piece.
- TDD plan:
  - Red: `src/fill/phone-split.test.ts` test `fills empty phone piece fields from the matching stored piece`. Label `Country code` or autocomplete `tel-country-code` gets `+1`. Label `National number` or autocomplete `tel-national` gets `5551234567`. Neither receives `+1 5551234567`. A missing national number leaves that field empty while the country-code field still fills.
  - Green: Map each present empty piece field to its own stored piece.
  - Verify: `npm test` and `npm run typecheck`
- Decision log:
- Outcome:

### T19: Compose a street or address-line from the pieces that exist

- Status: [ ] Pending
- Traces to: WHEN a fill runs and the page has a single street or address-line field that has no value THE SYSTEM SHALL fill that field by composing the stored street-numbers piece and the stored address-details piece that exist
- Depends on: T8
- Objective: One empty street or address-line field is composed from whichever of street numbers and address details are stored.
- TDD plan:
  - Red: `src/fill/street-compose.test.ts` test `composes an empty street or address-line from the street pieces that exist`. Cues `Street`, `Address line`, autocomplete `address-line1` or `street-address`. Both pieces become `10 Apt 4`. Only street numbers becomes `10`. Only address details becomes `Apt 4`. Neither stored leaves the field empty. Join present pieces with a single space.
  - Green: Add that compose in `fill`.
  - Verify: `npm test` and `npm run typecheck`
- Decision log:
- Outcome:

### T20: Fill street-numbers and address-details fields, and skip a missing piece

- Status: [ ] Pending
- Traces to: WHEN a fill runs and the page has a street-numbers field and/or an address-details field (apartment number or similar) THE SYSTEM SHALL fill each of those fields that has no value from the matching stored piece; WHEN a fill runs and street numbers are not stored THE SYSTEM SHALL leave street-numbers fields unchanged; WHEN a fill runs and address details (apartment number or similar) are not stored THE SYSTEM SHALL leave address-details fields unchanged
- Depends on: T19
- Objective: Empty street-numbers and address-details fields receive only their own stored piece, and a missing piece leaves its field unchanged.
- TDD plan:
  - Red: `src/fill/street-split.test.ts` test `fills empty street-numbers and address-details fields from the matching piece and leaves a missing piece unchanged`. Cues `Street numbers`, `Address details`, `Apartment`, and autocomplete `address-line2` for details. Stored `10` and `Apt 4` fill those fields and not the joined line. With street numbers omitted, the street-numbers field stays empty and apartment still gets `Apt 4`. With details omitted, the apartment field stays empty.
  - Green: Map each piece field only when that piece is stored.
  - Verify: `npm test` and `npm run typecheck`
- Decision log:
- Outcome:

### T21: Fill neighbourhood / localidad, and skip it when it is not stored

- Status: [ ] Pending
- Traces to: WHEN a fill runs and the page has a neighbourhood or localidad field that has no value and neighbourhood / localidad is stored THE SYSTEM SHALL fill that field from the stored neighbourhood / localidad; WHEN a fill runs and neighbourhood / localidad is not stored THE SYSTEM SHALL leave neighbourhood and localidad fields unchanged
- Depends on: T8
- Objective: An empty neighbourhood or localidad field receives the stored locality piece, and stays unchanged when that piece is absent.
- TDD plan:
  - Red: `src/fill/locality.test.ts` test `fills an empty neighbourhood or localidad field from the stored locality and leaves it when locality is absent`. Labels `Neighbourhood` and `Localidad` become `Roma Norte` when it is stored, and stay empty when it is not.
  - Green: Map those cues to `address.locality` only when it is stored.
  - Verify: `npm test` and `npm run typecheck`
- Decision log:
- Outcome:

### T22: Compose a full address without neighbourhood / localidad

- Status: [ ] Pending
- Traces to: WHEN a fill runs and the page has a single full-address field (not a street-only or address-line field) that has no value and that maps cleanly to stored address pieces other than neighbourhood / localidad THE SYSTEM SHALL fill that field by composing those stored pieces
- Depends on: T19, T21
- Objective: One empty full-address field is composed from the stored address pieces other than neighbourhood / localidad.
- TDD plan:
  - Red: `src/fill/full-address.test.ts` test `composes an empty full-address field from non-locality address pieces`. Label `Full address` only (not `Street` or `Address line`). Stored street numbers, details, city, region, postal code, country, and locality `Roma Norte` produce `10 Apt 4 Mexico City CDMX 06700 Mexico` and the value does not contain `Roma Norte`. A missing details piece is skipped without a double space.
  - Green: Join the stored pieces in profile order — street numbers, details, city, region, postal code, country — with single spaces. Exclude locality.
  - Verify: `npm test` and `npm run typecheck`
- Decision log:
- Outcome:

### T23: Fill city, state/region, postal code, and country from the matching piece

- Status: [ ] Pending
- Traces to: WHEN a fill runs and the page has a city, state/region, postal code, and/or country field THE SYSTEM SHALL fill each of those fields that has no value from the matching stored piece
- Depends on: T8
- Objective: Empty city, state/region, postal code, and country fields each receive only their stored piece.
- TDD plan:
  - Red: `src/fill/address-pieces.test.ts` test `fills empty city, state/region, postal code, and country fields from the matching piece`. Cues: `City` or autocomplete `address-level2`; `State/region` or autocomplete `address-level1`; `Postal code` or autocomplete `postal-code`; `Country` or autocomplete `country-name`. Each empty field gets only its piece, not the full address. A missing city leaves the city field empty.
  - Green: Map each cue to its piece when that piece is stored.
  - Verify: `npm test` and `npm run typecheck`
- Decision log:
- Outcome:

### T24: Fill one date-of-birth field from the stored parts

- Status: [ ] Pending
- Traces to: WHEN a fill runs and the page has a single date-of-birth field that has no value and date of birth is stored THE SYSTEM SHALL fill that field from the stored date of birth
- Depends on: T8
- Objective: One empty date-of-birth field is filled from the stored year, month, and day as `YYYY-MM-DD`.
- TDD plan:
  - Red: `src/fill/dob-single.test.ts` test `fills an empty date-of-birth field from the stored date parts`. Stored `{ year: 1990, month: 1, day: 2 }`. An `<input type="date">` and a text field labeled `Date of birth` or autocomplete `bday` become `1990-01-02`. `input` and `change` fire. No locale date string is read from storage. A valued date field stays.
  - Green: Compose `YYYY-MM-DD` from the stored parts at fill time.
  - Verify: `npm test` and `npm run typecheck`
- Decision log:
- Outcome:

### T25: Fill date-of-birth month, day, and year fields from the stored parts

- Status: [ ] Pending
- Traces to: WHEN a fill runs and the page has a month, day, and/or year field for date of birth and date of birth is stored THE SYSTEM SHALL fill each of those fields that has no value from the stored date of birth
- Depends on: T24
- Objective: Empty month, day, and year fields that belong to date of birth receive the matching stored part.
- TDD plan:
  - Red: `src/fill/dob-parts.test.ts` test `fills empty date-of-birth month, day, and year fields from the stored parts`. Inside a legend `Date of birth`, or via autocomplete `bday-month`, `bday-day`, and `bday-year`, the values are `1`, `2`, and `1990`. A page with only the year field gets `1990`. A day field that already has a value stays.
  - Green: Write each present empty part from `dateOfBirth`. Do not write month names.
  - Verify: `npm test` and `npm run typecheck`
- Decision log:
- Outcome:

### T26: Leave dates that are not date of birth unchanged

- Status: [ ] Pending
- Traces to: WHEN a fill runs and the page asks for a date other than date of birth and no stored fact is mapped to that question THE SYSTEM SHALL leave that field unchanged
- Depends on: T24
- Objective: A date that is not date of birth stays unchanged when no stored fact is mapped to that question.
- TDD plan:
  - Red: `src/fill/other-dates.test.ts` test `leaves a non-date-of-birth date unchanged when no fact is mapped to it`. A `Start date` group with month, day, and year stays empty while a `Date of birth` field on the same page becomes `1990-01-02`.
  - Green: Do not reuse the built-in date of birth for any other date cue.
  - Verify: `npm test` and `npm run typecheck`
- Decision log:
- Outcome:

### T27: Set stored choices through the page widget without advancing

- Status: [ ] Pending
- Traces to: WHEN a fill runs and a choice field has no value and maps cleanly to stored US work authorization, sponsorship, an EEO fact, or the canned “how did you hear about us” value THE SYSTEM SHALL set that choice as if the user had selected it; WHEN a fill runs and “how did you hear about us” is a choice field that has no value and that maps cleanly to the stored canned value THE SYSTEM SHALL select that stored value; WHEN setting a stored value requires using a widget such as a dropdown THE SYSTEM SHALL set the stored value through that widget without advancing or completing the application; WHEN a fill runs THE SYSTEM SHALL not activate Submit, Next, Continue, or an agree-to-terms control when doing so would advance or complete the application; WHEN a fill runs and a field already has a value THE SYSTEM SHALL leave that field unchanged (choice)
- Depends on: T8
- Objective: Empty choice fields for US work authorization, US sponsorship, EEO, and the canned how-heard value are set through the widget, a choice that already has a value stays, and the fill does not advance the application.
- TDD plan:
  - Red: `src/fill/choices.test.ts` test `sets empty stored choices through the widget and does not advance`. Cues, after trim and ASCII case fold: `US work authorization`, `authorized to work in the United States`, `US sponsorship`, `sponsorship to work in the United States`, `Gender`, `Race/ethnicity`, `Veteran status`, `Disability status`, `How did you hear about us`, and `How did you hear about us?`. Selects and a veteran radio group with no selection receive the stored choice, including gender `Decline to answer` and how-heard `Campus recruiting`. Match an option’s value or label after trim and ASCII case fold. A how-heard select with no matching option stays on its placeholder. A sponsorship select that already has a selection stays. Buttons `Submit`, `Next`, and `Continue`, and an agree-to-terms checkbox, are not activated.
  - Green: Set `<select>` and radio choices through the control. Do not add options. Do not activate submit, next, continue, or agree-to-terms.
  - Verify: `npm test` and `npm run typecheck`
- Decision log:
- Outcome:

### T28: Leave non-US work authorization and sponsorship unchanged

- Status: [ ] Pending
- Traces to: WHEN a fill runs and the page asks about work authorization or sponsorship for a country other than the United States and no stored fact is mapped to that question THE SYSTEM SHALL leave those fields unchanged
- Depends on: T27
- Objective: Work authorization and sponsorship questions for a country other than the United States stay unchanged when no stored fact is mapped to them.
- TDD plan:
  - Red: `src/fill/non-us-auth.test.ts` test `leaves non-US work authorization and sponsorship unchanged when no fact is mapped`. Empty fields `Authorized to work in Canada` and `Will you require sponsorship to work in Canada` stay empty, while `authorized to work in the United States` on the same page is set.
  - Green: Do not reuse the US built-in choices for another country.
  - Verify: `npm test` and `npm run typecheck`
- Decision log:
- Outcome:

### T29: Write a user-added fact only on an exact cue match

- Status: [ ] Pending
- Traces to: WHEN the user adds a fact and the questions it maps to and saves THE SYSTEM SHALL store that fact and those mappings with the profile and use them on fills after that save; WHEN a fill runs and a field has no value and that field’s label, accessible name, or placeholder is a question the user recorded for a stored user-added fact THE SYSTEM SHALL write that stored value into the field as if the user had typed or selected it; WHEN a fill runs and a field’s label, accessible name, and placeholder are not the question the user recorded for a stored user-added fact THE SYSTEM SHALL not fill that field from that user-added fact
- Depends on: T6, T8, T16
- Objective: After a user-added fact is saved, a later fill writes that value only when the field’s label, accessible name, or placeholder equals a recorded question.
- TDD plan:
  - Red: `src/fill/user-added.test.ts` test `writes a saved user-added value only when a cue equals the recorded question`. `saveProfile` a fact `Campus` with question `Alumni network`, then `loadProfile` and `fill`. An empty field matches through its label, through its accessible name while the label differs, or through its placeholder while the label differs, and the value is exactly `Campus`, with `input` and `change` fired. A label `alumni network` does not match. A label `Alumni` does not match. Leading and trailing spaces on the cue still match. A `Preferred name` field stays empty unless the recorded question is exactly `Preferred name`, in which case the stored user-added value is written and first/middle/last are not.
  - Green: Compare trimmed label, accessible name, or placeholder to each recorded question with case-sensitive equality. No substring, case fold, regex, or other cue. Exact user-added matches still apply to preferred, legal, and passport name fields.
  - Verify: `npm test` and `npm run typecheck`
- Decision log:
- Outcome:

### T30: Leave a field unchanged when it matches a built-in fact and a user-added fact

- Status: [ ] Pending
- Traces to: WHEN a fill runs and a field maps to both a built-in fact and a user-added fact THE SYSTEM SHALL leave that field unchanged
- Depends on: T8, T29
- Objective: A field that maps to both a built-in fact and a user-added fact is left unchanged.
- TDD plan:
  - Red: `src/fill/dual-map.test.ts` test `leaves a field unchanged when it matches both a built-in fact and a user-added fact`. Stored email `ada@example.com` and a user-added question `email address`. An empty field labeled `email address` stays empty. Another field labeled `Alumni network` still receives its user-added value.
  - Green: If the built-in matcher and a user-added question both claim a field, skip it.
  - Verify: `npm test` and `npm run typecheck`
- Decision log:
- Outcome:

### T31: Leave a field unchanged when the mapping is missing or ambiguous

- Status: [ ] Pending
- Traces to: WHEN a fill runs and a field’s mapping to the profile is missing or ambiguous THE SYSTEM SHALL leave that field unchanged
- Depends on: T22, T29
- Objective: A field with no mapping, or with more than one mapping, is left unchanged, and other clean fields on the page are still filled.
- TDD plan:
  - Red: `src/fill/ambiguous.test.ts` test `leaves a missing or ambiguous mapping unchanged`. Two user-added facts that both record `Team name` leave that field empty. A field labeled `Address` stays empty. Autocomplete `url` stays empty when LinkedIn, GitHub, and portfolio are all stored. An empty email field on the same page still receives the stored email.
  - Green: Skip a field with zero or more than one fact. Continue with the other empty clean mappings.
  - Verify: `npm test` and `npm run typecheck`
- Decision log:
- Outcome:

### T32: Leave unmapped open-ended prompts unchanged and do not invent text

- Status: [ ] Pending
- Traces to: WHEN a fill runs and filling a field would require generating, paraphrasing, or otherwise inventing text that is not already stored THE SYSTEM SHALL leave that field unchanged; WHEN a fill runs and a field is an open-ended prompt for original writing (cover letter, why the applicant wants the job, tell-us-about-a-time, or similar) and no stored fact is mapped to that question THE SYSTEM SHALL leave that field unchanged
- Depends on: T29
- Objective: Open-ended prompts stay unchanged unless a stored fact is mapped to that question, and a fill never writes text that is not already stored.
- TDD plan:
  - Red: `src/fill/no-invent.test.ts` test `leaves unmapped open-ended prompts unchanged and writes a mapped answer verbatim`. With a full profile and no matching user-added question, `Cover letter`, `Why do you want this job?`, and `Tell us about a time you led a project` stay empty. On another document, a user-added question exactly `Why do you want this job?` with value `Stored answer` writes `Stored answer` and not a paraphrase.
  - Green: Write only stored piece values, design-defined compositions of those pieces, or a user-added value unchanged. Do not generate or paraphrase.
  - Verify: `npm test` and `npm run typecheck`
- Decision log:
- Outcome:

### T33: Leave free-text “how did you hear about us” unchanged unless a user-added fact maps to it

- Status: [ ] Pending
- Traces to: WHEN a fill runs and “how did you hear about us” is a free-text field and no stored fact is mapped to that question THE SYSTEM SHALL leave that field unchanged
- Depends on: T27, T29
- Objective: A free-text how-heard field is not filled from the canned choice, and is filled only when a user-added fact maps to that question.
- TDD plan:
  - Red: `src/fill/how-heard-text.test.ts` test `leaves free-text how-heard unchanged when no fact is mapped to that question`. A text input labeled `How did you hear about us?` stays empty when the canned value `Campus recruiting` is stored and no user-added question equals that label. When a user-added question equals that label, the text input receives that stored value verbatim.
  - Green: Use the canned how-heard value for a choice control only. Free text uses a user-added exact match only.
  - Verify: `npm test` and `npm run typecheck`
- Decision log:
- Outcome:

### T34: Do not activate Submit, Next, Continue, or agree-to-terms

- Status: [ ] Pending
- Traces to: WHEN a fill runs THE SYSTEM SHALL not activate Submit, Next, Continue, or an agree-to-terms control when doing so would advance or complete the application
- Depends on: T8
- Objective: A fill that writes text does not activate Submit, Next, Continue, or an agree-to-terms control.
- TDD plan:
  - Red: `src/fill/no-advance.test.ts` test `does not activate Submit, Next, Continue, or agree-to-terms`. A form with an empty email field, those three buttons, and an unchecked `I agree to the terms` checkbox is filled. The email receives the stored value. No click fires on the buttons, the checkbox stays unchecked, and the form does not submit.
  - Green: Keep the write path from activating those controls.
  - Verify: `npm test` and `npm run typecheck`
- Decision log:
- Outcome:

### T35: Attach the chosen resume to an empty resume or CV upload

- Status: [ ] Pending
- Traces to: WHEN a fill runs, the user has chosen a resume file, that file is available, and the page has a resume or CV upload field that has no file THE SYSTEM SHALL attach that file to the upload field
- Depends on: T5, T8
- Objective: An empty resume or CV upload receives the chosen resume file when that file’s bytes are available.
- TDD plan:
  - Red: `src/fill/resume-attach.test.ts` test `attaches the available resume file to an empty resume or CV upload`. Store a resume record with file name `ada.pdf`, a PDF MIME type, and base64 bytes. Empty file inputs labeled `Resume` and `CV` each end with `files[0].name === "ada.pdf"`, and a `change` event fires. The fill does not click the file input.
  - Green: In `fill`, when the resume bytes are available, assign the file with `DataTransfer` in the isolated world. Use a test polyfill only if jsdom lacks `DataTransfer`.
  - Verify: `npm test` and `npm run typecheck`
- Decision log:
- Outcome:

### T36: Do not attach the resume in any other case

- Status: [ ] Pending
- Traces to: WHEN a fill runs and the page has no resume or CV upload field THE SYSTEM SHALL not attach a file; WHEN a fill runs and the page has a file upload that is not a resume or CV upload THE SYSTEM SHALL not attach the resume file to that upload; WHEN a fill runs and a resume or CV upload field already has a file THE SYSTEM SHALL leave that upload field unchanged; WHEN a fill runs, the page has a resume or CV upload field, and the user has not chosen a resume file THE SYSTEM SHALL leave the upload field unchanged; WHEN a fill runs, the page has a resume or CV upload field, the user has chosen a resume file, and that file is not available THE SYSTEM SHALL leave the upload field unchanged; WHEN a fill runs and a field already has a value THE SYSTEM SHALL leave that field unchanged (file)
- Depends on: T35
- Objective: The resume file is not attached unless the control is an empty resume or CV upload and the chosen file is available.
- TDD plan:
  - Red: `src/fill/resume-refuse.test.ts` test `does not attach the resume unless the upload is an empty resume or CV and the file is available`. With a resume available: a page with no file input attaches nothing and still fills email; a file input labeled `Cover letter` stays empty; a `Resume` input that already has `existing.pdf` still has `existing.pdf`. With no resume record, an empty `Resume` input stays empty. With file name metadata and missing bytes, the `Resume` input stays empty.
  - Green: Attach only in the T35 case. Keep filling other empty mapped fields.
  - Verify: `npm test` and `npm run typecheck`
- Decision log:
- Outcome:

### T37: Classify a job application without a job-board list

- Status: [ ] Pending
- Traces to: WHEN a fill runs on a job application hosted by a job board the user did not name or configure THE SYSTEM SHALL still fill fields that have no value and that map cleanly to stored facts (classification; the fill is T42); login, checkout, and settings are not job applications
- Depends on: T8, T17
- Objective: A page is a job application from its own cues, with no configured job-board list, and login, checkout, and settings pages are not job applications.
- TDD plan:
  - Red: `src/content/classify.test.ts` test `classifies a job application from the page and does not use a job-board list`. `isJobApplication(document, url)` is true for `https://jobs.unknown.example/apply`, for a title or heading containing `apply` or `application`, and for a page with no apply cue that has empty email and phone fields. It is false for only one built-in field and no apply cue; for a password field titled `Sign in` with no apply cue; for payment, card, or cart cues even when email and phone are present; and for settings or preferences cues. An apply heading plus a password field is still an application. The function takes no board-name argument. The two-field threshold is the design’s rule.
  - Green: Add `src/content/classify.ts` with that rule. Excluded login, checkout, and settings cues win over the two-field cluster.
  - Verify: `npm test` and `npm run typecheck`
- Decision log:
- Outcome:

### T38: Store auto-mode for this browser session only

- Status: [ ] Pending
- Traces to: WHEN the browser starts a new session THE SYSTEM SHALL set auto-mode off; WHEN auto-mode is on THE SYSTEM SHALL keep auto-mode on until the user turns it off from the popup or the browser starts a new session
- Depends on: T1, T4
- Objective: Auto-mode lives in session storage, stays on for that session, and is off when the session value is absent.
- TDD plan:
  - Red: `src/background/auto-mode.test.ts` test `keeps auto-mode on for the browser session and starts a new session off`. `SetAutoMode { on: true }` then `GetAutoMode` returns `{ on: true }` after a new service-worker handler is created against the same session area. An empty session area returns `{ on: false }` even if local storage has an `on: true` decoy. `SetAutoMode { on: false }` stays off. The saved profile in local storage is unchanged.
  - Green: Handle `SetAutoMode` and `GetAutoMode` in the service worker with `chrome.storage.session` only. Absent means off.
  - Verify: `npm test`, `npm run typecheck`, and `npm run build`
- Decision log:
- Outcome:

### T39: Relay a fill to the tab without putting the profile in the message

- Status: [ ] Pending
- Traces to: WHEN the user clicks the extension icon and the current tab is a job application (an apply-style page or a page of application-style fields, not a login, checkout, or settings form) THE SYSTEM SHALL fill that tab’s fields that have no value and that map cleanly to stored profile facts (relay); WHEN the extension runs THE SYSTEM SHALL not send profile contents off the user’s machine, including through analytics, crash reports, or other remote calls that include profile contents (the relay payload)
- Depends on: T38
- Objective: The service worker delivers `FillTab` to the content script, and the message does not contain the profile.
- TDD plan:
  - Red: `src/background/relay.test.ts` test `relays FillTab to the tab without profile contents`. A `FillTab` message with `tabId` 7 causes `chrome.tabs.sendMessage` to that tab. The payload keys are only the message type and `tabId`.
  - Green: Add that relay in the service worker. Do not read or attach the profile.
  - Verify: `npm test`, `npm run typecheck`, and `npm run build`
- Decision log:
- Outcome:

### T40: Turn auto-mode on and request a fill when the popup opens

- Status: [ ] Pending
- Traces to: WHEN the user clicks the extension icon THE SYSTEM SHALL turn auto-mode on; WHEN the user clicks the extension icon and the current tab is a job application (an apply-style page or a page of application-style fields, not a login, checkout, or settings form) THE SYSTEM SHALL fill that tab’s fields that have no value and that map cleanly to stored profile facts (the popup requests the fill)
- Depends on: T4, T38, T39
- Objective: Opening the popup, which is the toolbar-icon click, turns auto-mode on and requests a fill of the current tab.
- TDD plan:
  - Red: `src/popup/popup-open.test.ts` test `turns auto-mode on and requests a fill when the popup opens`. The manifest popup is `action.default_popup`. Initializing the popup sends `SetAutoMode` with `on: true` and then `FillTab` with the active tab id from `chrome.tabs.query`.
  - Green: On popup load, send those two messages in that order.
  - Verify: `npm test`, `npm run typecheck`, and `npm run build`
- Decision log:
- Outcome:

### T41: Turn auto-mode on or off from the popup, and do not turn it off on open

- Status: [ ] Pending
- Traces to: WHEN the user opens the extension popup THE SYSTEM SHALL present a control that turns auto-mode on or off; WHEN the user turns auto-mode off from the popup THE SYSTEM SHALL leave auto-mode off and not fill fields until auto-mode is turned on again (the control sends off and does not request a fill; the content script stops in T43); WHEN auto-mode is on THE SYSTEM SHALL keep auto-mode on until the user turns it off from the popup or the browser starts a new session (open does not turn it off)
- Depends on: T40
- Objective: The popup shows an auto-mode control, turning it off does not request a fill, and opening the popup never turns auto-mode off.
- TDD plan:
  - Red: `src/popup/popup-control.test.ts` test `turns auto-mode on or off from the popup and does not turn it off when the popup opens`. The popup has a checkbox named `Auto-mode`. Unchecking it sends `SetAutoMode` with `on: false` and does not send `FillTab`. Checking it sends `on: true`. Initializing the popup while auto-mode is already on sends `on: true` and does not send `on: false`.
  - Green: Add the checkbox to the popup and wire it to `SetAutoMode`. Leave the open path as set-on.
  - Verify: `npm test`, `npm run typecheck`, and `npm run build`
- Decision log:
- Outcome:

### T42: Fill the current job application from this browser’s stored profile

- Status: [ ] Pending
- Traces to: WHEN the user clicks the extension icon and the current tab is a job application (an apply-style page or a page of application-style fields, not a login, checkout, or settings form) THE SYSTEM SHALL fill that tab’s fields that have no value and that map cleanly to stored profile facts; WHEN a fill runs on a job application hosted by a job board the user did not name or configure THE SYSTEM SHALL still fill fields that have no value and that map cleanly to stored facts; WHEN the profile is saved THE SYSTEM SHALL keep the stored profile on the user’s machine so that web pages cannot read it (the content script reads extension storage, not the page); WHEN the user adds a fact and the questions it maps to and saves THE SYSTEM SHALL store that fact and those mappings with the profile and use them on fills after that save; WHEN a fill runs and a field has no value and that field’s label, accessible name, or placeholder is a question the user recorded for a stored user-added fact THE SYSTEM SHALL write that stored value into the field as if the user had typed or selected it
- Depends on: T5, T8, T29, T37, T39
- Objective: On a fill command, the content script classifies the page, reads this browser’s profile from extension storage, and fills empty mapped fields.
- TDD plan:
  - Red: `src/content/fill-tab.test.ts` test `fills a job application from this browser's extension storage`. Host `https://jobs.unknown.example/apply` with an Apply heading, an empty email field, and an empty `Alumni network` field. `chrome.storage.local` holds the email and that user-added fact. `localStorage` holds a different email bait. On `FillTab`, the email and `Alumni network` fields receive the extension values, not the bait. No board name is configured.
  - Green: The content script handles `FillTab`, classifies, loads `chrome.storage.local` in the isolated world, and calls `fill`. Do not read the profile from `localStorage`.
  - Verify: `npm test`, `npm run typecheck`, and `npm run build`
- Decision log:
- Outcome:

### T43: Do not fill while auto-mode is off

- Status: [ ] Pending
- Traces to: WHEN auto-mode is off THE SYSTEM SHALL not fill any fields; WHEN auto-mode is off and the current tab is a job application THE SYSTEM SHALL not fill any fields until auto-mode is turned on; WHEN the user turns auto-mode off from the popup THE SYSTEM SHALL leave auto-mode off and not fill fields until auto-mode is turned on again
- Depends on: T38, T42
- Objective: A job application is not filled while auto-mode is off, including when a fill message arrives, until auto-mode is turned on.
- TDD plan:
  - Red: `src/content/auto-mode-off.test.ts` test `does not fill a job application while auto-mode is off`. With session auto-mode absent, starting the content script on an apply page leaves email empty, and `FillTab` also leaves it empty. After `SetAutoMode { on: true }`, a later start fills the email.
  - Green: Run the fill only when session auto-mode is on. `FillTab` does not override an off session.
  - Verify: `npm test`, `npm run typecheck`, and `npm run build`
- Decision log:
- Outcome:

### T44: Fill the current application and a later step while auto-mode is on

- Status: [ ] Pending
- Traces to: WHEN auto-mode is on and the current tab is a job application (an apply-style page or a page of application-style fields, not a login, checkout, or settings form) THE SYSTEM SHALL fill fields that have no value and that map cleanly to stored profile facts without requiring a further click; WHEN auto-mode is on and the user advances to another step of a job application THE SYSTEM SHALL fill fields on that step that have no value and that map cleanly to stored profile facts without requiring another click; WHEN auto-mode is off THE SYSTEM SHALL not fill any fields; WHEN auto-mode is off and the current tab is a job application THE SYSTEM SHALL not fill any fields until auto-mode is turned on
- Depends on: T23, T43
- Objective: While auto-mode is on, the content script fills the current job application and a later step without another popup click, and a step change does not fill while auto-mode is off.
- TDD plan:
  - Red: `src/content/auto-mode-on.test.ts` test `fills the current job application and a later step while auto-mode is on without another click`. Session auto-mode is on before the content script starts, and the popup does not send `FillTab`. An apply page’s empty email is filled. Turning auto-mode off and adding another empty email field leaves that field empty. Turning auto-mode on and adding an empty city field fills the city without a popup message.
  - Green: On startup, if auto-mode is on and the page is a job application, fill. Observe later DOM changes and run the same fill only while auto-mode stays on.
  - Verify: `npm test`, `npm run typecheck`, and `npm run build`
- Decision log:
- Outcome:

### T45: Do not fill a page that is not a job application

- Status: [ ] Pending
- Traces to: WHEN the user clicks the extension icon and the current tab is not a job application THE SYSTEM SHALL not fill any fields on that tab; WHEN auto-mode is on and the current tab is not a job application THE SYSTEM SHALL not fill any fields; WHEN auto-mode is on and the current tab is a login, checkout, or settings form that is not a job application THE SYSTEM SHALL not fill any fields
- Depends on: T17, T37, T42, T44
- Objective: Login, checkout, settings, and other non-application pages are not filled on an icon fill or while auto-mode is on.
- TDD plan:
  - Red: `src/content/not-application.test.ts` test `does not fill a page that is not a job application`. With auto-mode on, a `FillTab` and a later DOM change leave every field unchanged on: a `Sign in` page with a password and email; a checkout page with cart or payment cues plus email and phone; a settings page; and a page with one search box and no apply cue.
  - Green: The content script returns before `fill` when `isJobApplication` is false, including on a later DOM change.
  - Verify: `npm test`, `npm run typecheck`, and `npm run build`
- Decision log:
- Outcome:

### T46: Fill remaining blanks on a later pass, including an empty resume upload

- Status: [ ] Pending
- Traces to: WHEN a later fill runs from an icon click or from auto-mode and some fields already have values THE SYSTEM SHALL fill remaining fields that have no value and that map cleanly to stored profile facts, including attaching the chosen resume file to a resume or CV upload that still has no file
- Depends on: T23, T35, T42, T44
- Objective: A later icon fill or auto-mode pass leaves fields that already have values unchanged and fills remaining empty mapped fields, including a resume or CV upload that still has no file.
- TDD plan:
  - Red: `src/content/later-fill.test.ts` test `fills remaining blanks on a later icon fill or auto-mode pass, including an empty resume upload`. Store email, city, and an available resume. The apply page starts with first name already `Pat` (stored first name is `Ada`), email empty, and a `Resume` upload empty. `FillTab` fills the email, attaches `ada.pdf` to that upload, and leaves `Pat`. Then add an empty city field and a second empty `CV` upload. With auto-mode still on and no further popup message, the city is filled and the CV receives `ada.pdf`. `Pat`, the email, and the first resume’s `ada.pdf` stay as they were.
  - Green: The content script runs the same fill for `FillTab` and for a later step while auto-mode is on. The fill skips controls that already have a value or a file and still writes the remaining empty mappings.
  - Verify: `npm test`, `npm run typecheck`, and `npm run build`
- Decision log:
- Outcome:

### T47: Keep unfilled profile facts out of the page

- Status: [ ] Pending
- Traces to: WHEN the profile is saved THE SYSTEM SHALL keep the stored profile on the user’s machine so that web pages cannot read it
- Depends on: T5, T42
- Objective: A web page sees only the values written into its own fields, not the rest of the stored profile.
- TDD plan:
  - Red: `src/content/page-cannot-read.test.ts` test `does not place unfilled profile facts on the page`. Store email `ada@example.com` and GitHub URL `https://github.com/ada-canary`. The apply page has an empty email field and no GitHub field. After the content-script fill, the email input shows `ada@example.com`. `localStorage`, `document.documentElement`’s outer HTML, and a page-world read that cannot see `chrome.storage` do not contain `https://github.com/ada-canary`.
  - Green: Read the profile only through `chrome.storage.local` in the content script. Do not copy the profile onto `window`, `localStorage`, or the document.
  - Verify: `npm test`, `npm run typecheck`, and `npm run build`
- Decision log:
- Outcome:

### T48: Keep the profile out of places other extensions can read

- Status: [ ] Pending
- Traces to: WHEN the profile is saved THE SYSTEM SHALL keep the stored profile so that other extensions cannot read it
- Depends on: T3, T4, T42
- Objective: The profile is stored only in this extension’s `chrome.storage.local`, not in sync storage, page storage, or a message other extensions can connect to.
- TDD plan:
  - Red: `src/profile/other-extensions.test.ts` test `does not put the profile where another extension can read it`. Save and fill a profile whose email is `ada@example.com`. The manifest has no `externally_connectable`. `chrome.storage.sync` is never called. A second storage object that can read only `chrome.storage.sync` and `localStorage` does not contain `ada@example.com`.
  - Green: Keep using this extension’s `chrome.storage.local` only. Do not add `externally_connectable` or write the profile to `localStorage` or `chrome.storage.sync`.
  - Verify: `npm test`, `npm run typecheck`, and `npm run build`
- Decision log:
- Outcome:

### T49: Do not send profile contents off the machine

- Status: [ ] Pending
- Traces to: WHEN the extension runs THE SYSTEM SHALL not send profile contents off the user’s machine, including through analytics, crash reports, or other remote calls that include profile contents
- Depends on: T5, T39, T42
- Objective: Saving a profile, relaying a fill, and filling a page do not send profile contents on any remote call.
- TDD plan:
  - Red: `src/profile/no-remote.test.ts` test `does not send profile contents off the machine`. Spy on `fetch`, `XMLHttpRequest`, and `navigator.sendBeacon`. Save a profile with email `ada@example.com`, relay `FillTab`, and run the content-script fill. None of those APIs are called. The relay payload has no profile fields. The manifest has no `update_url` and no analytics host.
  - Green: Leave save, relay, and fill free of remote calls. Do not add analytics or crash reporting.
  - Verify: `npm test`, `npm run typecheck`, and `npm run build`
- Decision log:
- Outcome:

### T50: Expose options, auto-mode, and filling from one unpacked package

- Status: [ ] Pending
- Traces to: WHEN the user loads the extension from a local folder into Chrome THE SYSTEM SHALL make the options page, the auto-mode control, and filling available in Chrome; WHEN the user loads the extension from a local folder into Opera GX THE SYSTEM SHALL make the options page, the auto-mode control, and filling available in Opera GX
- Depends on: T4, T5, T6, T40, T41, T42
- Objective: One built folder is the unpacked package both Chrome and Opera GX load, and it contains the options page, the auto-mode control, and the fill content script.
- TDD plan:
  - Red: `src/package/unpacked.test.ts` test `builds one unpacked package with options, auto-mode, and filling`. Run the build. `dist/manifest.json` is Manifest V3 and its options page, popup, service worker, and content script paths exist in `dist`. The popup has a control named `Auto-mode`. The content-script bundle is the fill entry. There is no second manifest and no browser check that drops options, the popup, or the content script.
  - Green: Keep the esbuild output as that single folder. Do not fork the package per browser.
  - Verify: `npm test`, `npm run typecheck`, and `npm run build`
- Decision log:
- Outcome:

### T51: Use the fact saved on the options page on the next fill of an empty field

- Status: [ ] Pending
- Traces to: WHEN the user changes a stored fact on the options page and saves THE SYSTEM SHALL use the updated fact on fills after that save
- Depends on: T5, T42
- Objective: After a built-in fact is changed and saved on the options page, a fill of an empty field uses the new value.
- TDD plan:
  - Red: `src/options/updated-fact.test.ts` test `uses the fact saved on the options page on the next fill of an empty field`. On the options page, save email `old@example.com`, then change it to `new@example.com` and save again. Fill an empty email field on an apply page and assert it becomes `new@example.com`. A separate document filled after the first save and before the second still shows `old@example.com`. Do not assert that a field already holding `old@example.com` is overwritten.
  - Green: The options Save replaces the stored piece, and the content script reads that record at fill time.
  - Verify: `npm test`, `npm run typecheck`, and `npm run build`
- Decision log:
- Outcome:
