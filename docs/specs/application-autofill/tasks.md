# Application autofill — Tasks

**Status:** Approved

Implementation tasks for an approved design. This file is also the record of the work. When a task is completed, mark it Done, write what was done in Outcome, and record any decision made while doing it in the Decision log.

Each task is one red→green→verify TDD cycle. Mark a task optional only when the feature still meets its requirements without it. Leave Decision log and Outcome empty until the task is done.

## Purpose

Break `design.md` into ordered, traceable work that an implementer can execute without inventing scope.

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

Repo state at drafting: `package.json` exists with only a `typecheck` script (`tsc --noEmit`) and the `@types/chrome`, `@types/node`, and `typescript` devDependencies; `src/env.d.ts` is a placeholder; there is no product source yet. The verify command is `npm run check` as fixed by `design.md` (Assumptions); T1b adds it. See Open items.

| ID | Title | Traces to | Depends on | Status |
| --- | --- | --- | --- | --- |
| T1a | Scaffold the extension manifest, placeholder surfaces, and test setup | WHEN the profile is saved THE SYSTEM SHALL keep the stored profile so that other extensions cannot read it (manifest guard only; browser check in T42a) | — | Pending |
| T1b | Add the `build` and `check` scripts | none (build wiring; browser loading is verified in T42a and T42b) | T1a | Pending |
| T2 | Static scan for remote calls in `src/` and `dist/` | WHEN the extension runs | T1b | Pending |
| T3 | Profile store round-trip in `chrome.storage.local` | WHEN the user saves the profile THE SYSTEM SHALL save and later reuse it without requiring a passphrase; WHEN the user starts a new session in the same browser after saving a profile THE SYSTEM SHALL still have those saved facts available for filling | T1b | Pending |
| T4 | Auto-mode state in session storage | WHEN the browser starts a new session; WHEN auto-mode is on | T1b | Pending |
| T5 | Options page renders built-in fields and saved values | WHEN the user opens the extension’s options page | T3 | Pending |
| T6a | Options page saves built-in fields as pieces | WHEN the user opens the extension’s options page (save); WHEN the user saves name, phone, address, or date of birth; WHEN the user saves a profile fact | T5 | Pending |
| T6b | Blank middle name omitted; second save replaces | WHEN the user opens the extension’s options page THE SYSTEM SHALL let the user view, enter, and save these built-in profile facts: first name; middle name (optional); last name; date of birth; email; phone country code; phone national number; street numbers; address details for apartment number or similar; city; state/region; postal code; country; neighbourhood / localidad; LinkedIn URL; GitHub URL; portfolio or personal-site URL; US work authorization; whether US sponsorship is needed; gender; race/ethnicity; veteran status; disability status; a decline-to-answer option for each of those EEO facts, typed as the page shows it; one canned “how did you hear about us” value; and one resume file; WHEN the user changes a stored fact on the options page and saves THE SYSTEM SHALL use the updated fact on fills after that save (the save part; the fill part is T33a) | T6a | Pending |
| T7a | Resume store | WHEN the user starts a new session in the same browser after saving a profile | T1b | Pending |
| T7b | Options page resume file picker | WHEN the user opens the extension’s options page (one resume file) | T7a, T5 | Pending |
| T8 | Options add-fact menu | WHEN the user opens the extension’s options page THE SYSTEM SHALL show saved user-added facts as question-labeled answer inputs with Delete controls and provide a single-question, single-answer form without an Add question button | T5 | Pending |
| T9 | Save and delete user-added facts | WHEN the user saves one question and its answer; WHEN a pair is deleted | T3, T6b, T8 | Pending |
| T9a | Copy profile fact values to clipboard | WHEN the user opens the options page with text-valued built-in or user-added profile facts; WHEN the user copies a visible profile fact | T5, T8, T9 | Pending |
| T10a | Field snapshot: label sources | WHEN a fill runs THE SYSTEM SHALL identify fields from the page’s labels, accessible names, placeholders, and similar cues | T1b | Pending |
| T10b | Field snapshot: emptiness and cue normalization | WHEN a fill runs THE SYSTEM SHALL identify fields from the page’s labels, accessible names, placeholders, and similar cues | T10a | Pending |
| T11 | Job-application classifier | WHEN the user clicks the extension icon and the current tab is not a job application; WHEN auto-mode is on and the current tab is a login, checkout, or settings form that is not a job application; WHEN a settings form has at least two personal-data fields and at least one job-application-specific field, and no password or payment-card fields | T10b | Pending |
| T12 | Write a stored value into an empty text field as user input | WHEN a fill runs and a field has no value and maps cleanly to a stored profile fact; WHEN a fill runs and a field already has a value | T10b | Pending |
| T13 | Built-in text facts: email and profile links | WHEN a fill runs and a field has no value and maps cleanly to a stored profile fact | T3, T12 | Pending |
| T14a | Name fill for one name field (composition, pieces, and exclusion of preferred/legal/passport) | WHEN a fill runs and the page presents exactly one field asking for the applicant’s first, middle, last, or full name; WHEN a fill runs and the page presents preferred-name, legal-name, or name-as-on-passport fields; WHEN a fill runs and the page asks for a name variant that is not stored as its own fact (preferred name, legal name, or name as on passport) | T3, T10b, T12 | Pending |
| T15 | Name fill for two name fields | WHEN a fill runs and the page presents exactly two fields asking for the applicant’s first, middle, last, or full name | T14a | Pending |
| T16 | Name fill for three name fields | WHEN a fill runs and the page presents exactly three fields asking for the applicant’s first, middle, last, or full name; WHEN a fill runs and middle name is not stored | T15 | Pending |
| T17 | Name fill for four or more name fields by exact label | WHEN a fill runs and the page presents four or more fields asking for the applicant’s first, middle, last, or full name | T16 | Pending |
| T18 | Phone field and piece mapping | WHEN a fill runs and the page has an empty field identified by a phone cue and a stored national number; WHEN a fill runs and the page has a country-code field and/or a national-number field | T3, T12 | Pending |
| T19 | Street and address-line pieces | WHEN a fill runs and the page has a single street or address-line field that has no value; WHEN a fill runs and the page has a street-numbers field and/or an address-details field | T3, T12 | Pending |
| T20a | Full address compose | WHEN a fill runs and the page has a single full-address field (not a street-only or address-line field) that has no value and that maps cleanly to stored street numbers, address details, city, state/region, or postal code | T19 | Pending |
| T20b | City, state/region, postal code, and country fields | WHEN a fill runs and the page has a city, state/region, postal code, and/or country field | T3, T12, T19 | Pending |
| T21 | Neighbourhood / localidad field | WHEN a fill runs and the page has a neighbourhood or localidad field that has no value and neighbourhood / localidad is stored; WHEN a fill runs and neighbourhood / localidad is not stored | T19 | Pending |
| T22 | Date of birth in one field | WHEN a fill runs and the page has a single date-of-birth field that has no value and date of birth is stored; WHEN a fill runs and a date-of-birth field’s expected format cannot be determined from the page; WHEN a fill runs and the page asks for a date other than date of birth and no stored fact is mapped to that question | T3, T12 | Pending |
| T23 | Date of birth in separate month, day, and year fields | WHEN a fill runs and the page has a month, day, and/or year field for date of birth and date of birth is stored | T22 | Pending |
| T24 | Native select writer for stored choices | WHEN a fill runs and a choice field has no value and maps cleanly to stored US work authorization, sponsorship, an EEO fact, or the canned “how did you hear about us” value; WHEN setting a stored value requires using a native select or radio group | T10b | Pending |
| T25 | Radio group writer for stored choices | WHEN a fill runs and a choice field has no value and maps cleanly to stored US work authorization, sponsorship, an EEO fact, or the canned “how did you hear about us” value; WHEN setting a stored value requires using a native select or radio group | T10b | Pending |
| T26 | ARIA combobox writer for stored choices (best-effort) | WHEN setting a stored value requires using an ARIA dropdown (a combobox or listbox that is not a native select) | T10b | Pending |
| T27 | Date-of-birth month and day select branch | WHEN a fill runs and the page has a month, day, and/or year field for date of birth and date of birth is stored | T23, T24 | Pending |
| T28 | Choice facts mapping | WHEN a fill runs and a choice field has no value and maps cleanly to stored US work authorization, sponsorship, an EEO fact, or the canned “how did you hear about us” value; WHEN a fill runs and “how did you hear about us” is a free-text field and no stored fact is mapped to that question; WHEN a fill runs and “how did you hear about us” is a choice field that has no value and that maps cleanly to the stored canned value; WHEN a fill runs and the page asks about work authorization or sponsorship for a country other than the United States and no stored fact is mapped to that question | T3, T24, T25, T26 | Pending |
| T29 | User-added fact writes into an empty field matched by exact question | WHEN a fill runs and a field has no value and that field’s label, accessible name, or placeholder is a question the user recorded for a stored user-added fact | T9, T10b, T12, T24, T25, T26 | Pending |
| T30 | User-added fact is not used for non-matching cues; agree-to-terms never matched | WHEN a fill runs and a field’s label, accessible name, and placeholder are not the question the user recorded for a stored user-added fact; WHEN a fill runs and a field is an agree-to-terms checkbox or control, including one that a user-added fact would match | T29 | Pending |
| T31 | Ambiguity guard: dual or multiple matches stay unchanged | WHEN a fill runs and a field’s mapping to the profile is missing or ambiguous; WHEN a fill runs and a field maps to both a built-in fact and a user-added fact | T13, T30 | Pending |
| T32 | Fill pass gate | WHEN the user clicks the extension icon and the current tab is not a job application; WHEN auto-mode is off and the user has not clicked the extension icon; WHEN auto-mode is off, the user has not clicked the extension icon, and the current tab is a job application; WHEN a fill runs and no profile facts are stored; WHEN auto-mode is on and the current tab is not a job application | T3, T4, T11 | Pending |
| T33a | Fill pass wiring: all mappers into the fill pass | WHEN the user clicks the extension icon and the current tab is a job application; WHEN auto-mode is on and the current tab is a job application; WHEN a fill runs on a job application hosted by a job board the user did not name or configure; WHEN a fill runs and a field has no value and maps cleanly to a stored profile fact; WHEN a fill runs and a field already has a value; WHEN the user has not added any extra facts; WHEN the user changes a stored fact on the options page and saves; WHEN a later fill runs from an icon click or from auto-mode and some fields already have values; WHEN a fill runs and filling a field would require generating, paraphrasing, or otherwise inventing text that is not already stored; WHEN a fill runs and a field is an open-ended prompt for original writing and no stored fact is mapped to that question; WHEN a fill runs and only some profile facts are stored; WHEN a fill runs THE SYSTEM SHALL not activate Submit, Next, or Continue when doing so would advance or complete the application; WHEN a fill runs and a field is an agree-to-terms checkbox or control, including one that a user-added fact would match | T11, T13, T17, T18, T20a, T20b, T21, T23, T27, T28, T29, T31, T32 | Pending |
| T33b | Fill pass uses user-added facts saved earlier | WHEN the user saves one question and its answer THE SYSTEM SHALL store the answer mapped to that question and use it on fills after that save | T9, T33a | Pending |
| T36a | Debounced auto-mode triggers for later steps (DOM mutation path) | WHEN auto-mode is on and the user advances to another step of a job application; WHEN auto-mode is on and the current tab is a job application | T4, T33b | Pending |
| T36b | Debounced auto-mode triggers for later steps (URL change path) | WHEN auto-mode is on and the user advances to another step of a job application; WHEN auto-mode is on and the current tab is a job application | T36a | Pending |
| T37a | Service worker relays FillTab | none (wiring for T37b; no acceptance criterion of its own) | T4 | Pending |
| T37b | Content script runs the icon-trigger fill for job applications only | WHEN the user clicks the extension icon and the current tab is a job application; WHEN the user clicks the extension icon and the current tab is not a job application | T32, T33b, T37a | Pending |
| T38 | Popup open turns auto-mode on and requests a fill | WHEN the user clicks the extension icon THE SYSTEM SHALL turn auto-mode on | T37a, T37b | Pending |
| T39 | Popup on/off control without fill | WHEN the user opens the extension popup; WHEN the user turns auto-mode off from the popup | T38 | Pending |
| T40 | Attach the chosen resume to an empty resume/CV upload | WHEN a fill runs, the user has chosen a resume file, that file is available, and the page has a resume or CV upload field that has no file; WHEN a later fill runs from an icon click or from auto-mode and some fields already have values | T7a, T10b, T33b | Pending |
| T41 | Resume attach negatives | WHEN a fill runs and the page has no resume or CV upload field; WHEN a fill runs and the page has a file upload that is not a resume or CV upload; WHEN a fill runs and a resume or CV upload field already has a file; WHEN a fill runs, the page has a resume or CV upload field, and the user has not chosen a resume file; WHEN a fill runs, the page has a resume or CV upload field, the user has chosen a resume file, and that file is not available | T40 | Pending |
| T42a | Manual browser checklist in Chrome | WHEN the extension runs; WHEN the user loads the extension from a local folder into Chrome; WHEN the profile is saved THE SYSTEM SHALL keep the stored profile on the user’s machine so that web pages cannot read it; WHEN the profile is saved THE SYSTEM SHALL keep the stored profile so that other extensions cannot read it | T2, T9, T33b, T36a, T36b, T39, T41 | Pending |
| T42b | Manual browser checklist in Opera GX | WHEN the user saves a profile in Chrome; WHEN the user saves a profile in Opera GX; WHEN the user loads the extension from a local folder into Opera GX | T42a | Pending |

## Requirements coverage

Every acceptance criterion from `requirements.md` appears exactly once in the left column.

| Criterion | Task(s) |
| --- | --- |
| WHEN the user opens the extension’s options page THE SYSTEM SHALL let the user view, enter, and save these built-in profile facts: first name; middle name (optional); last name; date of birth; email; phone country code; phone national number; street numbers; address details for apartment number or similar; city; state/region; postal code; country; neighbourhood / localidad; LinkedIn URL; GitHub URL; portfolio or personal-site URL; US work authorization; whether US sponsorship is needed; gender; race/ethnicity; veteran status; disability status; a decline-to-answer option for each of those EEO facts, typed as the page shows it; one canned “how did you hear about us” value; and one resume file | T5, T6a, T6b, T7b |
| WHEN the user saves name, phone, address, or date of birth THE SYSTEM SHALL store that fact as the pieces listed above so a later fill can compose or split it to match the page | T6a |
| WHEN the user saves a profile fact THE SYSTEM SHALL not store a second copy of that fact that can disagree with the saved pieces | T6a |
| WHEN the user changes a stored fact on the options page and saves THE SYSTEM SHALL use the updated fact on fills after that save | T6b, T9, T33a |
| WHEN the user starts a new session in the same browser after saving a profile THE SYSTEM SHALL still have those saved facts available for filling | T3, T7a |
| WHEN the user saves the profile THE SYSTEM SHALL save and later reuse it without requiring a passphrase | T3 |
| WHEN the user saves a profile in Chrome THE SYSTEM SHALL keep that profile only in Chrome and shall not make it available in Opera GX | T42b |
| WHEN the user saves a profile in Opera GX THE SYSTEM SHALL keep that profile only in Opera GX and shall not make it available in Chrome | T42b |
| WHEN the user opens the extension’s options page THE SYSTEM SHALL show each stored user-added fact as an answer input in the profile form, using its saved question as the input label and its saved answer as the input value, with an adjacent Delete button | T8 |
| WHEN the user opens the extension’s options page THE SYSTEM SHALL present a basic, non-stylized add-fact form with one “Question to auto-fill” input followed by one “Answer to auto-fill” input and a save button, and SHALL NOT present an “Add question” button | T8 |
| WHEN the user enters one question and its answer and saves THE SYSTEM SHALL store that answer mapped to that question in the profile, add an answer input labeled with that question to the profile form, and clear both add-fact inputs | T9, T33b |
| WHEN the user clicks Delete beside a stored user-added fact THE SYSTEM SHALL immediately remove only that fact from the saved profile and the profile form | T9 |
| WHEN the user opens the extension’s options page and a built-in or user-added text-valued profile fact is shown THE SYSTEM SHALL show a Copy button adjacent to that fact’s input | T9a |
| WHEN the user clicks Copy beside a built-in or user-added text-valued profile fact THE SYSTEM SHALL copy the text currently visible in that fact’s input to the clipboard without changing the field | T9a |
| WHEN the user opens the extension’s options page and a resume file input is shown THE SYSTEM SHALL not show a Copy button for that file input | T9a |
| WHEN a fill runs and a field has no value and that field’s label, accessible name, or placeholder is a question the user recorded for a stored user-added fact THE SYSTEM SHALL write that stored value into the field as if the user had typed or selected it | T29 |
| WHEN a fill runs and a field’s label, accessible name, and placeholder are not the question the user recorded for a stored user-added fact THE SYSTEM SHALL not fill that field from that user-added fact | T30 |
| WHEN the user has not added any extra facts THE SYSTEM SHALL still fill from the built-in facts | T33a |
| WHEN the user clicks the extension icon THE SYSTEM SHALL turn auto-mode on | T38 |
| WHEN the user clicks the extension icon and the current tab is a job application (a page with at least two personal-data fields and at least one job-application-specific field, and no password or payment-card fields) THE SYSTEM SHALL fill that tab’s fields that have no value and that map cleanly to stored profile facts | T33a, T37b |
| WHEN the user clicks the extension icon and the current tab is not a job application THE SYSTEM SHALL not fill any fields on that tab | T11, T32, T37b |
| WHEN auto-mode is on THE SYSTEM SHALL keep auto-mode on until the user turns it off from the popup or the browser starts a new session | T4 |
| WHEN the browser starts a new session THE SYSTEM SHALL set auto-mode off | T4 |
| WHEN auto-mode is off and the user has not clicked the extension icon THE SYSTEM SHALL not fill any fields | T32 |
| WHEN the user opens the extension popup THE SYSTEM SHALL present a control that turns auto-mode on or off | T39 |
| WHEN the user turns auto-mode off from the popup THE SYSTEM SHALL leave auto-mode off and not fill fields until auto-mode is turned on again | T39 |
| WHEN auto-mode is on and the current tab is a job application (a page with at least two personal-data fields and at least one job-application-specific field, and no password or payment-card fields) THE SYSTEM SHALL fill fields that have no value and that map cleanly to stored profile facts without requiring a further click | T33a, T36a |
| WHEN auto-mode is on and the current tab is not a job application THE SYSTEM SHALL not fill any fields | T32 |
| WHEN auto-mode is on and the user advances to another step of a job application THE SYSTEM SHALL fill fields on that step that have no value and that map cleanly to stored profile facts without requiring another click | T36a, T36b |
| WHEN a fill runs THE SYSTEM SHALL identify fields from the page’s labels, accessible names, placeholders, and similar cues | T10a, T10b |
| WHEN a fill runs on a job application hosted by a job board the user did not name or configure THE SYSTEM SHALL still fill fields that have no value and that map cleanly to stored facts | T33a |
| WHEN a fill runs and a field has no value and maps cleanly to a stored profile fact THE SYSTEM SHALL write that stored value into the field as if the user had typed or selected it, so the page treats the field as filled | T12, T13, T33a |
| WHEN a fill runs and a choice field has no value and maps cleanly to stored US work authorization, sponsorship, an EEO fact, or the canned “how did you hear about us” value THE SYSTEM SHALL set that choice as if the user had selected it | T24, T25, T28 |
| WHEN a fill runs and the page presents exactly one field asking for the applicant’s first, middle, last, or full name THE SYSTEM SHALL fill that field if it has no value: with the composed stored name, including middle name only if it is stored, when the field asks for the full name, or with the matching stored piece when the field asks for first, middle, or last name | T14a |
| WHEN a fill runs and the page presents exactly two fields asking for the applicant’s first, middle, last, or full name THE SYSTEM SHALL fill each of those fields that has no value and whose own label, accessible name, or placeholder says first name or last name with that stored piece; a field whose cue says neither stays unchanged | T15 |
| WHEN a fill runs and the page presents exactly two fields asking for the applicant’s first, middle, last, or full name THE SYSTEM SHALL not write a composed full name into either field | T15 |
| WHEN a fill runs and the page presents exactly three fields asking for the applicant’s first, middle, last, or full name THE SYSTEM SHALL fill each of those fields that has no value and whose own cue says first name, middle name, or last name with that stored piece; a field whose cue does not say which piece it is stays unchanged | T16 |
| WHEN a fill runs and the page presents four or more fields asking for the applicant’s first, middle, last, or full name THE SYSTEM SHALL not use the one-, two-, or three-field name fills | T17 |
| WHEN a fill runs, the page presents four or more fields asking for the applicant’s first, middle, last, or full name, and a field’s label, after trimming and case-folding, is exactly `first name` or `primer nombre` THE SYSTEM SHALL fill that field from the stored first name if that field has no value | T17 |
| WHEN a fill runs, the page presents four or more fields asking for the applicant’s first, middle, last, or full name, and a field’s label is exactly `last name` or `apellido` THE SYSTEM SHALL fill that field from the stored last name if that field has no value | T17 |
| WHEN a fill runs, the page presents four or more fields asking for the applicant’s first, middle, last, or full name, and a field’s label is exactly `middle name` or `segundo nombre` THE SYSTEM SHALL fill that field from the stored middle name if that field has no value | T17 |
| WHEN a fill runs, the page presents four or more fields asking for the applicant’s first, middle, last, or full name, and a field’s label, after trimming and case-folding, is not exactly `first name`, `primer nombre`, `last name`, `apellido`, `middle name`, or `segundo nombre` THE SYSTEM SHALL not fill that field from the stored first, middle, or last name | T17 |
| WHEN a fill runs and the page has an empty field identified by a phone cue and a stored national number THE SYSTEM SHALL fill that field with the stored national number regardless of whether a separate country-code field or other fields are present, and SHALL NOT join the stored country code into it | T18 |
| WHEN a fill runs and the page has a country-code field and/or a national-number field THE SYSTEM SHALL fill each of those fields that has no value from the matching stored piece | T18 |
| WHEN a fill runs and the page has a single street or address-line field that has no value THE SYSTEM SHALL fill that field by composing the stored street-numbers piece and the stored address-details piece that exist | T19 |
| WHEN a fill runs and the page has a street-numbers field and/or an address-details field (apartment number or similar) THE SYSTEM SHALL fill each of those fields that has no value from the matching stored piece | T19 |
| WHEN a fill runs and the page has a neighbourhood or localidad field that has no value and neighbourhood / localidad is stored THE SYSTEM SHALL fill that field from the stored neighbourhood / localidad | T21 |
| WHEN a fill runs and the page has a single full-address field (not a street-only or address-line field) that has no value and that maps cleanly to stored street numbers, address details, city, state/region, or postal code THE SYSTEM SHALL fill that field by composing those stored pieces, writing only the stored parts when some are missing | T20a |
| WHEN a fill runs and the page has a city, state/region, postal code, and/or country field THE SYSTEM SHALL fill each of those fields that has no value from the matching stored piece | T20b |
| WHEN a fill runs and the page has a single date-of-birth field that has no value and date of birth is stored THE SYSTEM SHALL fill that field from the stored date of birth, written in the date format that field asks for (month and day zero-padded, and a two-digit year where the field asks for one) | T22 |
| WHEN a fill runs and the page has a month, day, and/or year field for date of birth and date of birth is stored THE SYSTEM SHALL fill each of those fields that has no value from the stored date of birth, with a zero-padded month and day and a two-digit year where that field asks for one | T23, T27 |
| WHEN a fill runs and a date-of-birth field’s expected format cannot be determined from the page THE SYSTEM SHALL leave that field unchanged | T22 |
| WHEN a fill runs, the user has chosen a resume file, that file is available, and the page has a resume or CV upload field that has no file THE SYSTEM SHALL attach that file to the upload field | T40 |
| WHEN a fill runs and the page has no resume or CV upload field THE SYSTEM SHALL not attach a file | T41 |
| WHEN a fill runs and the page has a file upload that is not a resume or CV upload THE SYSTEM SHALL not attach the resume file to that upload | T41 |
| WHEN a fill runs and a resume or CV upload field already has a file THE SYSTEM SHALL leave that upload field unchanged | T41 |
| WHEN a fill runs and a field already has a value THE SYSTEM SHALL leave that field unchanged | T12, T33a |
| WHEN a later fill runs from an icon click or from auto-mode and some fields already have values THE SYSTEM SHALL fill remaining fields that have no value and that map cleanly to stored profile facts, including attaching the chosen resume file to a resume or CV upload that still has no file | T33a, T40 |
| WHEN a fill runs and a field’s mapping to the profile is missing or ambiguous THE SYSTEM SHALL leave that field unchanged | T31 |
| WHEN a fill runs and filling a field would require generating, paraphrasing, or otherwise inventing text that is not already stored THE SYSTEM SHALL leave that field unchanged | T33a |
| WHEN a fill runs and a field is an open-ended prompt for original writing (cover letter, why the applicant wants the job, tell-us-about-a-time, or similar) and no stored fact is mapped to that question THE SYSTEM SHALL leave that field unchanged | T33a |
| WHEN a fill runs THE SYSTEM SHALL not activate Submit, Next, or Continue when doing so would advance or complete the application | T33a |
| WHEN a fill runs and a field is an agree-to-terms checkbox or control, including one that a user-added fact would match THE SYSTEM SHALL not fill it and not activate it | T30, T33a |
| WHEN setting a stored value requires using a native select or radio group THE SYSTEM SHALL set the stored value through that widget without advancing or completing the application | T24, T25 |
| WHEN setting a stored value requires using an ARIA dropdown (a combobox or listbox that is not a native select) THE SYSTEM SHALL attempt to set the stored value by exact option match without advancing or completing the application, and in version 1 some sites will leave that field unchanged | T26 |
| WHEN the profile is saved THE SYSTEM SHALL keep the stored profile on the user’s machine so that web pages cannot read it | T42a |
| WHEN the profile is saved THE SYSTEM SHALL keep the stored profile so that other extensions cannot read it | T1a, T42a |
| WHEN the extension runs THE SYSTEM SHALL not send profile contents off the user’s machine, including through analytics, crash reports, or other remote calls that include profile contents | T2, T42a |
| WHEN the user loads the extension from a local folder into Chrome THE SYSTEM SHALL make the options page, the auto-mode control, and filling available in Chrome | T42a |
| WHEN the user loads the extension from a local folder into Opera GX THE SYSTEM SHALL make the options page, the auto-mode control, and filling available in Opera GX | T42b |
| WHEN a fill runs and no profile facts are stored THE SYSTEM SHALL leave every field unchanged | T32 |
| WHEN a fill runs and only some profile facts are stored THE SYSTEM SHALL fill fields that have no value and that map cleanly to stored facts and leave the rest unchanged | T33a |
| WHEN a fill runs and middle name is not stored THE SYSTEM SHALL leave middle-name fields unchanged | T16 |
| WHEN a fill runs and the page presents preferred-name, legal-name, or name-as-on-passport fields THE SYSTEM SHALL not count those fields toward the one-, two-, three-, or four-or-more name fills | T14a |
| WHEN a fill runs and the page asks for a name variant that is not stored as its own fact (preferred name, legal name, or name as on passport) THE SYSTEM SHALL leave that field unchanged | T14a |
| WHEN a fill runs and the page asks for a date other than date of birth and no stored fact is mapped to that question THE SYSTEM SHALL leave that field unchanged | T22 |
| WHEN a fill runs and “how did you hear about us” is a free-text field and no stored fact is mapped to that question THE SYSTEM SHALL leave that field unchanged | T28 |
| WHEN a fill runs and “how did you hear about us” is a choice field that has no value and that maps cleanly to the stored canned value THE SYSTEM SHALL select that stored value | T28 |
| WHEN a fill runs and the page asks about work authorization or sponsorship for a country other than the United States and no stored fact is mapped to that question THE SYSTEM SHALL leave those fields unchanged | T28 |
| WHEN a fill runs and street numbers are not stored THE SYSTEM SHALL leave street-numbers fields unchanged | T19 |
| WHEN a fill runs and address details (apartment number or similar) are not stored THE SYSTEM SHALL leave address-details fields unchanged | T19 |
| WHEN a fill runs and neighbourhood / localidad is not stored THE SYSTEM SHALL leave neighbourhood and localidad fields unchanged | T21 |
| WHEN a fill runs, the page has a resume or CV upload field, and the user has not chosen a resume file THE SYSTEM SHALL leave the upload field unchanged | T41 |
| WHEN a fill runs, the page has a resume or CV upload field, the user has chosen a resume file, and that file is not available THE SYSTEM SHALL leave the upload field unchanged | T41 |
| WHEN auto-mode is on and the current tab is a login, checkout, or settings form that is not a job application THE SYSTEM SHALL not fill any fields | T11 |
| WHEN a settings form has at least two personal-data fields and at least one job-application-specific field, and no password or payment-card fields THE SYSTEM SHALL treat it as a job application in version 1 and fill its empty mapped fields | T11 |
| WHEN auto-mode is off, the user has not clicked the extension icon, and the current tab is a job application THE SYSTEM SHALL not fill any fields until auto-mode is turned on | T32 |
| WHEN a fill runs and a field maps to both a built-in fact and a user-added fact THE SYSTEM SHALL leave that field unchanged | T31 |

## Tasks

### T1a: Scaffold the extension manifest, placeholder surfaces, and test setup

- Status: [x] Done
- Traces to: WHEN the profile is saved THE SYSTEM SHALL keep the stored profile so that other extensions cannot read it (manifest guard only; browser check in T42a)
- Depends on: none
- Objective: After this task, `package.json` lists `vitest` and `jsdom` as devDependencies, has a `test` script (`vitest run`, jsdom environment), and keeps the existing `typecheck` script. `tsconfig.json` has `strict` enabled (create it if absent). `src/manifest.json` is Manifest V3 and declares a service worker, an options page, `default_popup`, a content script at `document_idle` with broad host access, the `storage` and `unlimitedStorage` permissions, no `externally_connectable`, no `web_accessible_resources`, and no icon files. Placeholder `src/service-worker.ts`, `src/content-script.ts`, `src/popup.html` with `src/popup.ts`, and `src/options.html` with `src/options.ts` do nothing yet. `tests/` is created at the repo root.
- TDD plan:
  - Setup: add `vitest` and `jsdom` to `package.json` devDependencies and add a `test` script (`vitest run`, jsdom environment), keeping the existing `typecheck` script, so the Red test can run.
  - Red: `tests/manifest.test.ts` "src/manifest.json is Manifest V3, declares the service worker, options page, popup, and content script at document_idle, requests storage and unlimitedStorage, and declares no externally_connectable, no web_accessible_resources, and no icons". It fails because `src/manifest.json` does not exist.
  - Green: create the manifest, the placeholder files, the strict `tsconfig.json`, and the `test` script and devDependencies listed in Objective.
  - Verify: `npm test` and `npm run typecheck`. `npm run check` does not exist until T1b.
- Decision log: Test environment is set in a new `vitest.config.ts` (jsdom, `tests/**/*.test.ts`), not in `package.json`. The manifest test resolves `src/manifest.json` from the working directory because `new URL(..., import.meta.url)` is rejected under jsdom. Placeholder entry files export nothing (`export {};`) so the strict module check passes.
- Outcome: Created `src/manifest.json` (MV3, service worker, popup, options page, content script at `document_idle` on `<all_urls>`, `storage` and `unlimitedStorage`, no icons, no `externally_connectable`, no `web_accessible_resources`), placeholder `src/service-worker.ts`, `src/content-script.ts`, `src/popup.html` and `src/popup.ts`, `src/options.html` and `src/options.ts`, and `tests/manifest.test.ts`. `npm test`: 1 passed, 1 test. Red step output was `ENOENT: ... src/manifest.json`. `npm run typecheck`: exit 0. `tsconfig.json` already had `"strict": true`, so it was left unchanged.

### T1b: Add the `build` and `check` scripts

- Status: [x] Done
- Traces to: none (build wiring; browser loading is verified in T42a and T42b)
- Depends on: T1a
- Objective: After this task, `package.json` has a `build` script that bundles the service worker, content script, popup, and options entry points from `src/` into `dist/` with esbuild and copies `src/manifest.json`, `src/popup.html`, and `src/options.html` into `dist/`. It has a `check` script that runs `typecheck`, `test`, and `build` in that order. `esbuild` is listed as a devDependency. The static scan is added to `check` in T2.
- TDD plan:
  - Red: `tests/build.test.ts` "npm run build writes dist/manifest.json, dist/options.html, and dist/popup.html, and bundles the service worker, content script, popup, and options entry points into dist/". It fails because no `build` script exists.
  - Green: the `build` and `check` scripts and the `esbuild` devDependency.
  - Verify: `npm run check`.
- Decision log: The build is `scripts/build.mjs` (esbuild API). It uses `iife` output so the MV3 service worker runs as a classic script, which matches the manifest with no `"type": "module"`. It copies `manifest.json`, `popup.html`, and `options.html` into `dist/`. `check` is `npm run typecheck && npm run test && npm run build`.
- Outcome: Added `build` and `check` scripts in `package.json`, `scripts/build.mjs`, and `tests/build.test.ts`. Red output: `Missing script: "build"`. `npm run check` output (exit 0): typecheck clean, `Test Files 2 passed (2)`, `Tests 2 passed (2)`, and the build wrote `dist/` with `service-worker.js`, `content-script.js`, `popup.js`, `options.js`, `manifest.json`, `popup.html`, and `options.html`.

### T2: Static scan for remote calls in `src/` and `dist/`

- Status: [x] Done
- Traces to: WHEN the extension runs THE SYSTEM SHALL not send profile contents off the user’s machine, including through analytics, crash reports, or other remote calls that include profile contents
- Depends on: T1b
- Objective: `npm run check` fails when any file in `src/` or `dist/` contains `fetch`, `XMLHttpRequest`, `WebSocket`, `EventSource`, `navigator.sendBeacon`, or an `http://` or `https://` string literal. There are no exceptions. The scan runs after build and is part of `check`.
- TDD plan:
  - Red: `tests/static-scan.test.ts` "scan reports fetch, XMLHttpRequest, WebSocket, EventSource, navigator.sendBeacon, and an http:// or https:// literal in a file under src/ or dist/, and reports nothing for a clean file". It fails because the scanner does not exist.
  - Green: a scanner module, for example `scripts/static-scan.ts`, that exports the scan function and a CLI entry, wired into the `check` script after `build`.
  - Verify: `npm run check`.
- Decision log: The scanner is `scripts/static-scan.mjs`, with a sibling `scripts/static-scan.d.mts` so the strict typecheck can import it from the test. It scans every file under `src/` and `dist/` line by line for the six patterns with no exceptions. `check` runs it last, after the build.
- Outcome: Red output: `Failed to resolve import "../scripts/static-scan.mjs"`. Green: `npm run check` exit 0, `Test Files 3 passed (3)`, `Tests 3 passed (3)`, and `static scan: no remote calls found in src/ or dist/`. Violation probe: a temporary `src/leak-probe.ts` containing `fetch('https://example.com');` produced `contains fetch` and `contains http:// or https:// literal` with exit 1. The probe file was then removed and the scan exited 0.

### T3: Profile store round-trip in `chrome.storage.local`

- Status: [x] Done
- Traces to: WHEN the user saves the profile THE SYSTEM SHALL save and later reuse it without requiring a passphrase; WHEN the user starts a new session in the same browser after saving a profile THE SYSTEM SHALL still have those saved facts available for filling
- Depends on: T1b
- Objective: `src/profile-store.ts` defines the `Profile` type with the pieces in design.md Data models (`name.first`, `name.middle?`, `name.last`, `dateOfBirth {year, month, day}`, `email`, `phone.countryCode`, `phone.nationalNumber`, `address.streetNumbers`, `address.details`, `address.city`, `address.region`, `address.postalCode`, `address.country`, `address.locality`, `links.linkedin`, `links.github`, `links.portfolio`, `usWorkAuthorization`, `usSponsorshipNeeded`, `eeo.gender`, `eeo.raceEthnicity`, `eeo.veteran`, `eeo.disability`, `howHeard`, `userAdded`). It also defines and exports `export interface UserAddedFact { id: string; value: string; questions: string[] }`, used by `Profile.userAdded` and imported by T9. `saveProfile` and `loadProfile` read and write the `profile` key of `chrome.storage.local`. No passphrase or encryption step.
- TDD plan:
  - Red: `tests/profile-store.test.ts` "saveProfile then loadProfile returns the same pieces from chrome.storage.local key profile with no passphrase step, and a fresh module instance still reads them". It uses a stub of `chrome.storage.local`.
  - Green: `src/profile-store.ts` with the type and the two functions.
  - Verify: `npm run check`.
- Decision log: Built-in fields are optional in `Profile` (`name?`, `email?`, and so on) because a user may save a partial profile. `userAdded` is required. `loadProfile` returns `{ userAdded: [] }` when nothing is stored. Stored choice fields are typed as `string`, since their allowed values are not fixed in design.md. The key is `profile`, and the value is stored as plain JSON with no encryption.
- Outcome: Created `src/profile-store.ts` (`Profile`, `UserAddedFact`, `saveProfile`, `loadProfile`) and `tests/profile-store.test.ts`. Red output: `Failed to resolve import "../src/profile-store"`. Green: `npm run check` exit 0, `Test Files 4 passed (4)`, `Tests 4 passed (4)`, and the static scan passed.

### T4: Auto-mode state in session storage

- Status: [x] Done
- Traces to: WHEN the browser starts a new session THE SYSTEM SHALL set auto-mode off; WHEN auto-mode is on THE SYSTEM SHALL keep auto-mode on until the user turns it off from the popup or the browser starts a new session
- Depends on: T1b
- Objective: The service worker keeps auto-mode in `chrome.storage.session`. A missing value reads as off. `SetAutoMode { on }` writes it and `GetAutoMode` returns `{ on }`. The value is never written to `chrome.storage.local`. Only a `SetAutoMode { on: false }` turns it off during a session.
- TDD plan:
  - Red: `tests/auto-mode.test.ts` "GetAutoMode returns off when no session value exists, returns on after SetAutoMode on and still on after a fresh read, and never writes to chrome.storage.local, and SetAutoMode { on: false } makes GetAutoMode return { on: false }". It uses stubs for `chrome.storage.session` and `chrome.storage.local`.
  - Green: `src/auto-mode.ts` with get and set functions, and the message handler in `src/service-worker.ts`.
  - Verify: `npm run check`.
- Decision log: Auto-mode is stored under the key `autoMode` in `chrome.storage.session`. Only `=== true` counts as on, so a missing value reads as off. The message types are `SetAutoMode { on }` and `GetAutoMode`, and `handleMessage` is exported from `src/service-worker.ts` (it is also registered as the `runtime.onMessage` listener).
- Outcome: Created `src/auto-mode.ts`, updated `src/service-worker.ts`, and added `tests/auto-mode.test.ts`. Red output: `TypeError: worker.handleMessage is not a function`. Green: `npm run check` exit 0, `Test Files 5 passed (5)`, `Tests 5 passed (5)`, and the static scan passed. The test checks that `chrome.storage.local.set` is never called.

### T5: Options page renders built-in fields and saved values

- Status: [x] Done
- Traces to: WHEN the user opens the extension’s options page THE SYSTEM SHALL let the user view, enter, and save these built-in profile facts: first name; middle name (optional); last name; date of birth; email; phone country code; phone national number; street numbers; address details for apartment number or similar; city; state/region; postal code; country; neighbourhood / localidad; LinkedIn URL; GitHub URL; portfolio or personal-site URL; US work authorization; whether US sponsorship is needed; gender; race/ethnicity; veteran status; disability status; a decline-to-answer option for each of those EEO facts, typed as the page shows it; one canned “how did you hear about us” value; and one resume file
- Depends on: T3
- Objective: `options.html` and `src/options.ts` show one plain text input for each built-in fact in the list above. The date of birth uses a native date input. Each EEO fact has one plain text input in which the user types the decline-to-answer wording the page shows. Values load from `loadProfile` when the page opens. The resume file picker is T7b.
- TDD plan:
  - Red: `tests/options-render.test.ts` "options page renders one input per built-in fact and shows values loaded from the saved profile". It fails because the options page has no fields.
  - Green: a field-list constant and a render function in `src/options.ts`, with `options.html` as the host.
  - Verify: `npm run check`.
- Decision log: `renderOptions(document)` in `src/options.ts` builds the inputs inside `<form id="profile-form">` in `options.html`, and replaces the form's children so a second call does not duplicate them. Each EEO fact has one text input that holds the stored choice, including the decline-to-answer wording when the user saved it. The date of birth uses a native `type="date"` input filled as `YYYY-MM-DD`.
- Outcome: Red output: `TypeError: renderOptions is not a function`. Created `src/options.ts`, updated `src/options.html`, and added `tests/options-render.test.ts`. Green: `npm run check` exit 0, `Test Files 6 passed (6)`, `Tests 6 passed (6)`, and the static scan passed. The test checks 24 inputs, one per listed fact, and the loaded values for first name, middle name, date of birth `1990-03-07`, LinkedIn URL, gender, race/ethnicity, and how-heard.

### T6a: Options page saves built-in fields as pieces

- Status: [x] Done
- Traces to: WHEN the user opens the extension’s options page THE SYSTEM SHALL let the user view, enter, and save these built-in profile facts: first name; middle name (optional); last name; date of birth; email; phone country code; phone national number; street numbers; address details for apartment number or similar; city; state/region; postal code; country; neighbourhood / localidad; LinkedIn URL; GitHub URL; portfolio or personal-site URL; US work authorization; whether US sponsorship is needed; gender; race/ethnicity; veteran status; disability status; a decline-to-answer option for each of those EEO facts, typed as the page shows it; one canned “how did you hear about us” value; and one resume file; WHEN the user saves name, phone, address, or date of birth THE SYSTEM SHALL store that fact as the pieces listed above so a later fill can compose or split it to match the page; WHEN the user saves a profile fact THE SYSTEM SHALL not store a second copy of that fact that can disagree with the saved pieces
- Depends on: T5
- Objective: The save handler builds a `Profile` from the form. Date of birth is split from the `YYYY-MM-DD` date input into `{ year, month, day }`. Name, phone, and address stay as pieces. The stored object has no `fullName`, `fullPhone`, or `fullAddress` key.
- TDD plan:
  - Red: `tests/options-save.test.ts` "saving the form stores dateOfBirth as { year, month, day } from a 1990-03-07 input, stores phone and address as pieces, links.linkedin, links.github, links.portfolio, eeo.gender, eeo.raceEthnicity, eeo.veteran, eeo.disability, howHeard, usWorkAuthorization, usSponsorshipNeeded, and address.locality survive a save and loadProfile round trip unchanged, and has no fullName, fullPhone, or fullAddress key".
  - Green: `buildProfileFromForm` in `src/profile-form.ts`, called from the save handler.
  - Verify: `npm run check`.
- Decision log: The save builds the `Profile` in `src/profile-form.ts` (`buildProfileFromForm`) from the form inputs, and `saveFromForm` in `src/options.ts` writes it through `saveProfile`. The form's submit handler calls `saveFromForm`. `userAdded` is carried over from the stored profile, since T8 and T9 own that part of the form. The date of birth is split from `YYYY-MM-DD` into numbers. Pieces are stored as typed, with trimmed whitespace.
- Outcome: Red output: `expected "vi.fn()" to be called at least once` (no save handler). Created `src/profile-form.ts` and `tests/options-save.test.ts`, and added a save button and submit handler in `src/options.ts`. Green: `npm run check` exit 0, `Test Files 7 passed (7)`, `Tests 7 passed (7)`, static scan passed. The test checks `dateOfBirth` `{ year: 1990, month: 3, day: 7 }`, the phone and address pieces, links, EEO, `howHeard`, and `locality`, and checks that no `fullName`, `fullPhone`, or `fullAddress` key is stored.

### T6b: Blank middle name omitted; second save replaces

- Status: [x] Done
- Traces to: WHEN the user opens the extension’s options page THE SYSTEM SHALL let the user view, enter, and save these built-in profile facts: first name; middle name (optional); last name; date of birth; email; phone country code; phone national number; street numbers; address details for apartment number or similar; city; state/region; postal code; country; neighbourhood / localidad; LinkedIn URL; GitHub URL; portfolio or personal-site URL; US work authorization; whether US sponsorship is needed; gender; race/ethnicity; veteran status; disability status; a decline-to-answer option for each of those EEO facts, typed as the page shows it; one canned “how did you hear about us” value; and one resume file; WHEN the user changes a stored fact on the options page and saves THE SYSTEM SHALL use the updated fact on fills after that save (the save part; the fill part is T33a)
- Depends on: T6a
- Objective: A blank middle name is not stored. A second save replaces the earlier values.
- TDD plan:
  - Red: `tests/options-save.test.ts` "a blank middle name is not stored, and a second save replaces the first value".
  - Green: the middle-name omission and replacement behaviour in `buildProfileFromForm` in `src/profile-form.ts`.
  - Verify: `npm run check`.
- Decision log: A blank middle name is left out of `name` entirely, so the stored object has no `middle` key. A second save overwrites the whole profile.
- Outcome: Red output: `expected { first: 'Ada', middle: '', …(1) } to not have property "middle"`. Green: `npm run check` exit 0, `Test Files 7 passed (7)`, `Tests 8 passed (8)` (the new test is in `tests/options-save.test.ts`), static scan passed. The test confirms that `name` is `{ first, last }` with no `middle` key, and that a second save replaces the first and sets `name` to `{ first: "Grace", last: "Hopper" }`.

### T7a: Resume store

- Status: [x] Done
- Traces to: WHEN the user starts a new session in the same browser after saving a profile THE SYSTEM SHALL still have those saved facts available for filling
- Depends on: T1b
- Objective: `src/resume-store.ts` defines `saveResume({ fileName, mimeType, bytes })` and `loadResume()`. `saveResume` writes `fileName`, `mimeType`, and the base64-encoded bytes under the `resume` key of `chrome.storage.local`. `loadResume` returns the same `fileName`, `mimeType`, and decoded bytes. Base64 conversion uses `ArrayBuffer`/`Uint8Array`. No passphrase or encryption step.
- TDD plan:
  - Red: `tests/resume-store.test.ts` "saveResume stores fileName, mimeType, and base64 bytes under the resume key of chrome.storage.local, and loadResume returns the same fileName, mimeType, and bytes after a fresh module instance". It uses a stub of `chrome.storage.local`.
  - Green: `src/resume-store.ts` with the two functions and base64 conversion.
  - Verify: `npm run check`.
- Decision log: The record under `resume` is `{ fileName, mimeType, base64 }`. `loadResume` returns the decoded `bytes` as a `Uint8Array`, or `undefined` when nothing is stored.
- Outcome: Red output: `Failed to resolve import "../src/resume-store"`. Created `src/resume-store.ts` and `tests/resume-store.test.ts`. Green: `npm run check` exit 0, `Test Files 8 passed (8)`, `Tests 9 passed (9)`, static scan passed. The test checks the stored `base64` against `Buffer.from(bytes).toString("base64")` and that `loadResume` after a fresh module instance returns the same bytes.

### T7b: Options page resume file picker

- Status: [x] Done
- Traces to: WHEN the user opens the extension’s options page THE SYSTEM SHALL let the user view, enter, and save these built-in profile facts: first name; middle name (optional); last name; date of birth; email; phone country code; phone national number; street numbers; address details for apartment number or similar; city; state/region; postal code; country; neighbourhood / localidad; LinkedIn URL; GitHub URL; portfolio or personal-site URL; US work authorization; whether US sponsorship is needed; gender; race/ethnicity; veteran status; disability status; a decline-to-answer option for each of those EEO facts, typed as the page shows it; one canned “how did you hear about us” value; and one resume file
- Depends on: T7a, T5
- Objective: The options page has one file input for the resume and shows the saved file name. On save, the handler reads the chosen file and calls `saveResume` from T7a with `fileName`, `mimeType`, and bytes. When a saved resume exists, the page displays its `fileName` on load.
- TDD plan:
  - Red: `tests/options-resume.test.ts` "the options page file input saves through saveResume and shows the saved file name".
  - Green: the file input and saved-name display in `src/options.ts`, wired to `saveResume`/`loadResume`.
  - Verify: `npm run check`.
- Decision log: The resume picker is `input#resume-file` (type file) inside the profile form, with a `span#resume-saved-name` that shows the saved file name, or "No resume saved". `saveFromForm` saves the picked file through `saveResume`. Because the picker adds an input to the form, the T5 test's expected list gained "Resume file", so its count changed from 24 to 25. That is a deliberate update, since the resume file is one of the built-in facts the requirement lists.
- Outcome: Red output: `TypeError: Cannot read properties of null (reading 'type')`. Green: `npm run check` exit 0, `Test Files 9 passed (9)`, `Tests 10 passed (10)`, static scan passed. The test checks the picked file is saved as `cv.pdf` with `application/pdf`, and that the name shows after a re-render.

### T8: Options add-fact menu

- Status: [x] Done
- Traces to: WHEN the user opens the extension’s options page THE SYSTEM SHALL show each stored user-added fact as an answer input in the profile form, using its saved question as the input label and its saved answer as the input value, with an adjacent Delete button; WHEN the user opens the extension’s options page THE SYSTEM SHALL present a basic, non-stylized add-fact form with one “Question to auto-fill” input followed by one “Answer to auto-fill” input and a save button, and SHALL NOT present an “Add question” button
- Depends on: T5
- Objective: The profile form renders each stored user-added fact as a text input labeled with its question and populated with its answer, with an adjacent Delete button. The separate plain add-fact form has one “Question to auto-fill” input, one “Answer to auto-fill” input, and a save button, in that order, with no saved-pairs bullet list and no “Add question” button. It uses default browser styling and no theme. Copy controls are owned by T9a.
- TDD plan:
  - Red: `tests/add-fact-menu.test.ts` "stored custom facts render as question-labeled answer inputs with Delete buttons in the profile form, and the add-fact form has one question input followed by one answer input with the specified labels and no Add question button".
- Green: the menu render function in `src/options.ts`, with markup in `options.html`.
- Verify: `npm run check`.
- Decision log: Saved custom facts render as editable text inputs in the existing profile form, not as a separate bullet list. Each stored question labels its answer, with a Delete control next to the answer input. The add form remains separate and uses one question and one answer input. Copy controls are tracked separately in T9a.
- Outcome: Red: `tests/add-fact-menu.test.ts` expected two saved answer rows but found zero. Green: `renderUserAddedFields` renders question-labeled answer rows from `profile.userAdded`; the add form remains a single question/answer pair with no Add question button. The original implementation also had Copy on user-added rows; its coverage is moved to T9a. Final `npm run check` at this stage: exit 0, `Test Files 47 passed (47)`, `Tests 60 passed (60)`, static scan clean.

### T9: Save user-added facts with their questions

- Status: [x] Done
- Traces to: WHEN the user enters one question and its answer and saves THE SYSTEM SHALL store that answer mapped to that question in the profile, add an answer input labeled with that question to the profile form, and clear both add-fact inputs; WHEN the user clicks Delete beside a stored user-added fact THE SYSTEM SHALL immediately remove only that fact from the saved profile and the profile form
- Depends on: T3, T6b, T8
- Objective: Each save writes one `profile.userAdded` entry `{ id, value: answer, questions: [question] }`, preserving the question as typed. The profile form then renders the new answer input labeled with that question. Both add-fact inputs clear after save. Deleting a row removes only its fact from storage immediately. Saving the main profile form persists edits to user-added answer inputs while keeping their question mappings. An empty list is a valid saved value.
- TDD plan:
  - Red: `tests/user-added-save.test.ts` "saving one question and answer stores one UserAddedFact with one question, renders its question-labeled answer input in the profile form, clears both add-fact inputs, and saving the profile persists an edited custom answer"; "deleting one of two saved facts removes only that fact immediately"; `tests/user-added-fill-flow.test.ts` "a pair saved through the options form fills a matching question on the next fill pass".
  - Green: the save/delete paths in `src/user-added.ts` and `src/options.ts`, and the custom answer collection in `src/profile-form.ts`.
- Verify: `npm run check`.
- Decision log: One save adds a `UserAddedFact` with one question and one answer. Delete is immediate and filters by fact id, so duplicate question labels remain independent. Copy controls and clipboard permission coverage were reassigned to T9a so the feature applies uniformly to built-in and user-added facts.
- Outcome: Red: tests showed there were no custom answer rows and Delete left both duplicate facts stored. Green: saving adds the custom row and clears the add form; main Save persists edited answers; Delete removes only the selected id immediately. `npm run check` exit 0: `Test Files 47 passed (47)`, `Tests 60 passed (60)`, static scan passed. Copy-specific tests are now owned by T9a.

### T9a: Copy profile fact values to clipboard

- Status: [x] Done
- Traces to: WHEN the user opens the extension’s options page and a built-in or user-added text-valued profile fact is shown THE SYSTEM SHALL show a Copy button adjacent to that fact’s input; WHEN the user clicks Copy beside a built-in or user-added text-valued profile fact THE SYSTEM SHALL copy the text currently visible in that fact’s input to the clipboard without changing the field; WHEN the user opens the extension’s options page and a resume file input is shown THE SYSTEM SHALL not show a Copy button for that file input
- Depends on: T5, T8, T9
- Objective: Every built-in text/date/choice input and every user-added answer input has an adjacent Copy button. Clicking it copies the current visible input value, including unsaved edits, without changing the input. The resume picker and saved filename have no Copy button because browsers do not expose the local file path.
- TDD plan:
  - Red: `tests/copy-facts.test.ts` "built-in and user-added text-valued inputs have adjacent Copy buttons; Copy writes the current input value without changing it; the resume file input and filename have no Copy button"; manifest permissions include `clipboardWrite`.
- Green: the Copy controls and click handler in `src/options.ts`; the `clipboardWrite` permission in `src/manifest.json` is already declared.
- Verify: `npm run check`.
- Decision log: Copy is available on every built-in text/date/choice input and every user-added answer input; it copies the current visible value, not the last saved value. Resume is excluded because the browser does not expose its real local path; the UI can only access the file object and displayed filename. The existing `clipboardWrite` manifest permission is used.
- Outcome: Red: `tests/copy-facts.test.ts` failed because built-in fields did not have adjacent Copy buttons. Green: added a shared Copy button handler for built-in and user-added answer inputs; left Copy off the resume picker and filename. The test verifies current edited values are copied without changing either field and checks the manifest permission. `npm run check` exit 0: `Test Files 48 passed (48)`, `Tests 61 passed (61)`, static scan clean.

### T10a: Field snapshot: label sources

- Status: [x] Done
- Traces to: WHEN a fill runs THE SYSTEM SHALL identify fields from the page’s labels, accessible names, placeholders, and similar cues
- Depends on: T1b
- Objective: `src/field-snapshot.ts` builds, in one pass over the DOM, an entry per text-like input, textarea, select, radio group, ARIA combobox, and file input. Each entry holds the control reference, `label`, `accessibleName`, `placeholder`, `type`, `maxlength`, `autocomplete`, and an `empty` flag. Labels come from `for`/`id`, an enclosing `label`, `aria-labelledby`, and `legend`. `autocomplete` is held on each entry for identification and for the payment-card rule in T11.
- TDD plan:
  - Red: `tests/field-snapshot.test.ts` "snapshot reads the label from a for/id association, an enclosing label, aria-labelledby, a legend, and a placeholder", and "snapshot exposes autocomplete on each entry, with cc-number read from a control whose autocomplete is cc-number". It fails because the snapshot module does not exist.
  - Green: `src/field-snapshot.ts`.
  - Verify: `npm run check`.
- Decision log: `takeSnapshot(root)` in `src/field-snapshot.ts` returns one entry per control. A radio group is one entry with a `radios` array, and its label comes from the fieldset legend. Labels come from `for`/`id`, an enclosing label (with select and option text removed), `aria-labelledby`, and the legend. The accessible name is `aria-label`, then `aria-labelledby`, then the label. Labels are stored as trimmed raw text. Cue normalization is applied at match time in later tasks.
- Outcome: Red output: `Failed to resolve import "../src/field-snapshot"`. Created `src/field-snapshot.ts` and `tests/field-snapshot.test.ts`. Green: `npm run check` exit 0, `Test Files 12 passed (12)`, `Tests 14 passed (14)`, static scan passed. The test covers each label source and `autocomplete` (`cc-number` on the card control, `given-name` on the other).

### T10b: Field snapshot: emptiness and cue normalization

- Status: [x] Done
- Traces to: WHEN a fill runs THE SYSTEM SHALL identify fields from the page’s labels, accessible names, placeholders, and similar cues
- Depends on: T10a
- Objective: `src/field-snapshot.ts` reports emptiness per control type: a text field with a value is not empty; an empty select, an unchecked radio group, and a file input with no file are empty. Cue matching trims whitespace, removes trailing `*`, `:`, or `?`, and case-folds ASCII. Emptiness means no user-visible value, no selected choice, or no file.
- TDD plan:
  - Red: `tests/field-snapshot.test.ts` "snapshot reports a text field with a value as not empty, an empty select, an unchecked radio group, and a file input with no file as empty, and normalizes cue text by trimming, removing a trailing ':', and case-folding ASCII". It fails because the emptiness and normalization logic does not exist.
  - Green: `src/field-snapshot.ts`.
  - Verify: `npm run check`.
- Decision log: `normalizeCue` trims whitespace, removes trailing `*`, `:`, or `?` (repeatedly), and lowercases ASCII only. Emptiness rules: a file input is empty when it has no file; a select is empty when the selected option has an empty value or text; a radio group is empty when nothing is checked; a text control is empty when its value is `""`.
- Outcome: Red output: `TypeError: normalizeCue is not a function`. Green: `npm run check` exit 0, `Test Files 12 passed (12)`, `Tests 15 passed (15)`. The test covers `City` (valued, `false`), `Country` (empty select, `true`), `Sponsor` (unchecked radio group, `true`), `Resume` (file input with no file, `true`), and the three `normalizeCue` cases.

### T11: Job-application classifier

- Status: [x] Done
- Traces to: WHEN the user clicks the extension icon and the current tab is not a job application THE SYSTEM SHALL not fill any fields on that tab; WHEN auto-mode is on and the current tab is a login, checkout, or settings form that is not a job application THE SYSTEM SHALL not fill any fields; WHEN a settings form has at least two personal-data fields and at least one job-application-specific field, and no password or payment-card fields THE SYSTEM SHALL treat it as a job application in version 1 and fill its empty mapped fields
- Depends on: T10b
- Objective: `isJobApplication(snapshot)` returns true only when the snapshot has at least two personal-data fields (name, email, phone, address, or date-of-birth cues) and at least one job-application field (LinkedIn, GitHub, portfolio, resume/CV upload, US work authorization or sponsorship, EEO, how-heard, or cover letter), and has no password field and no payment-card field. It reads only the snapshot fields, so a settings-style form with the same field set counts the same as any other page. Detection uses no job-board list. A password field is an `input` whose `type` is `password`. A payment-card field is a control whose `autocomplete` is `cc-number`, `cc-exp`, or `cc-csc`, or whose label, accessible name, or placeholder exactly equals one of: card number, expiration date, expiry, CVV, CVC, security code.
- TDD plan:
  - Red: `tests/classify.test.ts` "isJobApplication is true for two personal fields plus a LinkedIn field, including a settings-style form with the same fields and no password or payment-card field, false for one personal field, false for two personal fields with no job-application field, false for a page with a password field, false for a page with a payment-card field whose label exactly equals a card cue, and false for a settings-style page with two personal fields and a LinkedIn field plus a control whose autocomplete is cc-number and whose label is not a card cue". It fails because the classifier does not exist.
  - Green: `src/classify.ts`.
  - Verify: `npm run check`.
- Decision log: The cue tables are in `src/cues.ts`, copied from design.md Cue vocabulary, and are shared with later mapper tasks. `isJobApplication` counts entries whose normalized label, accessible name, or placeholder is a personal-data cue, and needs at least two of them plus one job-application cue. A password type or a payment-card rule (any `autocomplete` of `cc-number`, `cc-exp`, or `cc-csc`, or an exact payment label) rejects the page, so the label does not need to match for the autocomplete rule.
- Outcome: Red output: `Failed to resolve import "../src/classify"`. Created `src/classify.ts`, `src/cues.ts`, and `tests/classify.test.ts`. Green: `npm run check` exit 0, `Test Files 13 passed (13)`, `Tests 16 passed (16)`, static scan passed. The test covers all seven fixtures in the task, including the settings-style form with a `cc-number` control, which is `false`.

### T12: Write a stored value into an empty text field as user input

- Status: [x] Done
- Traces to: WHEN a fill runs and a field has no value and maps cleanly to a stored profile fact THE SYSTEM SHALL write that stored value into the field as if the user had typed or selected it, so the page treats the field as filled; WHEN a fill runs and a field already has a value THE SYSTEM SHALL leave that field unchanged
- Depends on: T10b
- Objective: A writer sets the value of an empty input or textarea through the native value setter and dispatches `input` and `change`. A field that already has a value is never passed to the writer. The writer returns without setting the value or dispatching input or change when the control already has a value.
- TDD plan:
  - Red: `tests/write-text.test.ts` "writes through the native value setter and dispatches input and change, and an input whose value is 'Maybe' receives no value-setter call and no input or change event".
  - Green: `src/write-text.ts`.
  - Verify: `npm run check`.
- Decision log: `writeText` in `src/write-text.ts` calls the value setter from the element's own prototype (`HTMLInputElement` or `HTMLTextAreaElement`). It then dispatches `input` and `change`, both with `bubbles: true`. It returns `false` and does nothing when the control already has a value.
- Outcome: Red output: `Failed to resolve import "../src/write-text"`. Created `src/write-text.ts` and `tests/write-text.test.ts`. Green: `npm run check` exit 0, `Test Files 14 passed (14)`, `Tests 17 passed (17)`, static scan passed. The test confirms the setter is called with `"Ada"`, both events fire once, and a field with `"Maybe"` gets no setter call and no events.

### T13: Built-in text facts: email and profile links

- Status: [x] Done
- Traces to: WHEN a fill runs and a field has no value and maps cleanly to a stored profile fact THE SYSTEM SHALL write that stored value into the field as if the user had typed or selected it, so the page treats the field as filled
- Depends on: T3, T12
- Objective: The Email, LinkedIn, GitHub, and Portfolio cue strings from design.md Cue vocabulary map to `email`, `links.linkedin`, `links.github`, and `links.portfolio`. Only empty fields are written.
- TDD plan:
  - Red: `tests/text-mapping.test.ts` "an empty field labelled 'LinkedIn Profile URL' gets links.linkedin, an empty field labelled 'Email address' gets email, an empty field labelled 'GitHub URL' gets links.github, an empty field labelled 'Portfolio website' gets links.portfolio, and a valued Email field is unchanged". It fails because the cue table and mapper do not exist.
  - Green: the cue table and mapper in `src/mappers/text.ts`.
  - Verify: `npm run check`.
- Decision log: The mapper is `mapText` in `src/mappers/text.ts`. It returns targets (`{ entry, value }`) and does not write to the DOM. Writing happens in the fill pass (T33a). Cue lists for email and the three links are in `src/cues.ts`. `cuesOf` moved to `src/field-snapshot.ts` so mappers and the classifier share it. Shared mapper types are in `src/mappers/shared.ts`.
- Outcome: Red output: `Failed to resolve import "../src/mappers/text"`. Green: `npm run check` exit 0, `Test Files 15 passed (15)`, `Tests 18 passed (18)`, static scan passed. The test covers the four targets from the task and confirms a valued Email field gets no target.

### T14a: Name fill for one name field (composition, pieces, and exclusion of preferred/legal/passport)

- Status: [x] Done
- Traces to: WHEN a fill runs and the page presents exactly one field asking for the applicant’s first, middle, last, or full name THE SYSTEM SHALL fill that field if it has no value: with the composed stored name, including middle name only if it is stored, when the field asks for the full name, or with the matching stored piece when the field asks for first, middle, or last name; WHEN a fill runs and the page presents preferred-name, legal-name, or name-as-on-passport fields THE SYSTEM SHALL not count those fields toward the one-, two-, three-, or four-or-more name fills; WHEN a fill runs and the page asks for a name variant that is not stored as its own fact (preferred name, legal name, or name as on passport) THE SYSTEM SHALL leave that field unchanged
- Depends on: T3, T10b, T12
- Objective: The name census counts only fields whose cue exactly matches one of the name cues in design.md Cue vocabulary (full name, your name, nombre completo, first name, given name, primer nombre, middle name, segundo nombre, last name, family name, surname, apellido). Preferred-name, legal-name, and passport-name fields are not counted and are left unchanged. With exactly one counted field, an empty field is filled with `First Middle Last` (middle only if stored) for a full-name cue, or with the matching piece for a first, middle, or last cue. A valued name field is never overwritten.
- TDD plan:
  - Red: `tests/name-one-field.test.ts` "with one 'Full name' field, the field gets 'First Last' when middle is not stored and 'First Middle Last' when it is; a single empty 'First name', 'Middle name', or 'Last name' field gets the matching stored piece; a valued name field is unchanged; with one Full name field and a Preferred name field, the Preferred name field stays empty; with Legal name and Name as on passport also present, both stay empty and the Full name field still receives the composed name". It fails because the census, count-1 branch, and exclusion of preferred, legal, and passport fields do not exist.
  - Green: the census, count-1 branch, and exclusion of preferred, legal, and passport name fields from the census in `src/mappers/name.ts`.
  - Verify: `npm run check`.
- Decision log: `mapNames` in `src/mappers/name.ts` counts every field whose label, accessible name, or placeholder matches a name cue, whether or not it has a value. Preferred, legal, and passport labels are not in the cue table, so they are not counted and are never written. The full name composes first, then middle only if stored, then last, separated by single spaces. The name cue lists are in `src/cues.ts`.
- Outcome: Red output: `Failed to resolve import "../src/mappers/name"`. Created `src/mappers/name.ts`, `src/cues.ts` name lists, and `tests/name-one-field.test.ts`. Green: `npm run check` exit 0, `Test Files 16 passed (16)`, `Tests 19 passed (19)`. The test covers `Ada Lovelace` and `Ada Mae Lovelace`, the three single piece fields, a valued field, and Preferred, Legal, and Passport fields that stay empty.

### T15: Name fill for two name fields

- Status: [x] Done
- Traces to: WHEN a fill runs and the page presents exactly two fields asking for the applicant’s first, middle, last, or full name THE SYSTEM SHALL fill each of those fields that has no value and whose own label, accessible name, or placeholder says first name or last name with that stored piece; a field whose cue says neither stays unchanged; WHEN a fill runs and the page presents exactly two fields asking for the applicant’s first, middle, last, or full name THE SYSTEM SHALL not write a composed full name into either field
- Depends on: T14a
- Objective: With exactly two counted name fields, each empty field whose own cue is a first-name or last-name cue receives that piece. A field whose cue is neither is unchanged. No composed full name is written.
- TDD plan:
  - Red: `tests/name-two-fields.test.ts` "two empty fields labelled 'First name' and 'Last name' get the first and last piece, and two fields labelled 'Full name' and 'Your name' both stay empty".
  - Green: the count-2 branch in `src/mappers/name.ts`.
  - Verify: `npm run check`.
- Decision log: With exactly two counted fields, only empty fields whose own cue is first or last get a piece. Full-name and other cues are left unchanged, so no composed name is written.
- Outcome: Red output: `AssertionError: expected undefined to be 'Ada'`. Green: `npm run check` exit 0, `Test Files 17 passed (17)`, `Tests 20 passed (20)`. The test checks that `First name` gets `Ada` and `Last name` gets `Lovelace`, and that `Full name` plus `Your name` produce no targets.

### T16: Name fill for three name fields

- Status: [x] Done
- Traces to: WHEN a fill runs and the page presents exactly three fields asking for the applicant’s first, middle, last, or full name THE SYSTEM SHALL fill each of those fields that has no value and whose own cue says first name, middle name, or last name with that stored piece; a field whose cue does not say which piece it is stays unchanged; WHEN a fill runs and middle name is not stored THE SYSTEM SHALL leave middle-name fields unchanged
- Depends on: T15
- Objective: With exactly three counted name fields, each empty field whose own cue is a first, middle, or last cue receives that piece. A field whose cue says none of these stays unchanged. When middle name is not stored, the middle-name field stays unchanged.
- TDD plan:
  - Red: `tests/name-three-fields.test.ts` "fields labelled 'First name', 'Middle name', and 'Full name' get the first piece and the middle piece, the 'Full name' field stays empty, and with no middle name stored the middle field stays empty".
  - Green: the count-3 branch in `src/mappers/name.ts`.
  - Verify: `npm run check`.
- Decision log: With exactly three counted fields, each empty field gets its piece only when its cue is first, middle, or last. A middle field gets nothing when no middle name is stored, because `pieceValue` returns nothing.
- Outcome: Red output: `AssertionError: expected undefined to be 'Ada'`. Green: `npm run check` exit 0, `Test Files 18 passed (18)`, `Tests 21 passed (21)`. The test checks `First name` = `Ada`, `Middle name` = `Mae`, `Full name` gets no target, and with no middle name stored the middle field gets no target.

### T17: Name fill for four or more name fields by exact label

- Status: [x] Done
- Traces to: WHEN a fill runs and the page presents four or more fields asking for the applicant’s first, middle, last, or full name THE SYSTEM SHALL not use the one-, two-, or three-field name fills; WHEN a fill runs, the page presents four or more fields asking for the applicant’s first, middle, last, or full name, and a field’s label, after trimming and case-folding, is exactly `first name` or `primer nombre` THE SYSTEM SHALL fill that field from the stored first name if that field has no value; WHEN a fill runs, the page presents four or more fields asking for the applicant’s first, middle, last, or full name, and a field’s label is exactly `last name` or `apellido` THE SYSTEM SHALL fill that field from the stored last name if that field has no value; WHEN a fill runs, the page presents four or more fields asking for the applicant’s first, middle, last, or full name, and a field’s label is exactly `middle name` or `segundo nombre` THE SYSTEM SHALL fill that field from the stored middle name if that field has no value; WHEN a fill runs, the page presents four or more fields asking for the applicant’s first, middle, last, or full name, and a field’s label, after trimming and case-folding, is not exactly `first name`, `primer nombre`, `last name`, `apellido`, `middle name`, or `segundo nombre` THE SYSTEM SHALL not fill that field from the stored first, middle, or last name
- Depends on: T16
- Objective: With four or more counted name fields, the 1/2/3 strategies are not used. An empty field is filled only when its label, trimmed and case-folded, is exactly `first name`, `primer nombre`, `last name`, `apellido`, `middle name`, or `segundo nombre`. Any other label is not filled from first, middle, or last.
- TDD plan:
  - Red: `tests/name-four-plus.test.ts` "with four name fields labelled 'First Name', 'Apellido', 'Middle name', and 'Full name' and a stored middle name, the first three get first, last, and middle and the 'Full name' field stays empty; with four name fields labelled 'Primer nombre', 'Segundo nombre', 'Apellido', and 'Full name', the first three get first, middle, and last".
  - Green: the count-4+ branch in `src/mappers/name.ts`.
  - Verify: `npm run check`.
- Decision log: With four or more counted fields, the one-, two-, and three-field branches are not used. A field is filled only when its folded label (trimmed, ASCII case-folded) is exactly one of the six listed strings. Other labels are never filled from first, middle, or last.
- Outcome: Red output: `AssertionError: expected undefined to be 'Ada'`. Green: `npm run check` exit 0, `Test Files 19 passed (19)`, `Tests 22 passed (22)`. The test covers the English case (`First Name`, `Apellido`, `Middle name`, and `Full name` gets nothing) and the Spanish case (`Primer nombre`, `Segundo nombre`, `Apellido`).

### T18: Phone field and piece mapping

- Status: [x] Done
- Traces to: WHEN a fill runs and the page has an empty field identified by a phone cue and a stored national number THE SYSTEM SHALL fill that field with the stored national number regardless of whether a separate country-code field or other fields are present, and SHALL NOT join the stored country code into it; WHEN a fill runs and the page has a country-code field and/or a national-number field THE SYSTEM SHALL fill each of those fields that has no value from the matching stored piece
- Depends on: T3, T12
- Objective: Every empty field with a phone cue gets `phone.nationalNumber`, whether or not a separate country-code field or other fields are on the page. An explicit country-code field gets `phone.countryCode`, and a national-number field gets `phone.nationalNumber`. The stored country code is never joined into a phone-cue field.
- TDD plan:
  - Red: `tests/phone-pieces.test.ts` "a single empty Phone field gets the stored national number when it is alone and when a Country field is present, without joining the country code; a country-code field and a phone field get countryCode and nationalNumber; a lone National number field gets phone.nationalNumber; and an already-valued Phone field stays unchanged".
  - Green: `src/mappers/phone.ts`.
  - Verify: `npm run check`.
- Decision log: The user approved changing the phone behavior. Every empty phone-cue field now maps to `phone.nationalNumber`, whether or not a separate country-code or other field is present. Explicit country-code cues still map only to `phone.countryCode`; the country code is never joined into a phone-cue field. The diagnostic now reports the Phone field as filled rather than skipped.
- Outcome: Red: `tests/phone-pieces.test.ts` failed with `expected undefined to be '5550100'` for a lone Phone field; `tests/fill-diagnostics.test.ts` also failed because it expected the Phone field to be skipped. Green: updated `src/mappers/phone.ts` to map Phone cues unconditionally to the national number, updated `src/fill-pass.ts` diagnostic skip reason, and updated `tests/phone-pieces.test.ts`, `tests/fill-diagnostics.test.ts`, and `tests/fill-pass.test.ts`. `npm run check` exit 0: `Test Files 46 passed (46)`, `Tests 57 passed (57)`, `static scan: no remote calls found in src/ or dist/`.

### T19: Street and address-line pieces

- Status: [x] Done
- Traces to: WHEN a fill runs and the page has a single street or address-line field that has no value THE SYSTEM SHALL fill that field by composing the stored street-numbers piece and the stored address-details piece that exist; WHEN a fill runs and the page has a street-numbers field and/or an address-details field (apartment number or similar) THE SYSTEM SHALL fill each of those fields that has no value from the matching stored piece; WHEN a fill runs and street numbers are not stored THE SYSTEM SHALL leave street-numbers fields unchanged; WHEN a fill runs and address details (apartment number or similar) are not stored THE SYSTEM SHALL leave address-details fields unchanged
- Depends on: T3, T12
- Objective: A single address-line field gets `streetNumbers, details` (each piece only when stored, with `,`  between them). A street-number field gets `streetNumbers` and an address-details field gets `details`. When a piece is not stored, the field for that piece stays unchanged.
- TDD plan:
  - Red: `tests/address-line.test.ts` "an empty 'Address' field gets 'streetNumbers, details' when both are stored, an empty 'Street number' field gets streetNumbers, an empty 'Apt' field gets details, with no street numbers stored the 'Street number' field stays empty, with no address details stored an empty 'Apt' field stays empty, with only address details stored an empty Address field gets details alone, and with only street numbers stored it gets streetNumbers alone".
  - Green: `src/mappers/address.ts`.
  - Verify: `npm run check`.
- Decision log: `mapAddress` in `src/mappers/address.ts`. A street-number field gets `streetNumbers`, and an apartment or similar field gets `details`. An address-line field gets the street line, which is `streetNumbers` and `details` joined with `, `, skipping any piece that is not stored. Empty pieces are skipped, so a missing piece leaves its field unchanged.
- Outcome: Red output: `Failed to resolve import "../src/mappers/address"`. Created `src/mappers/address.ts`, the street and address cue lists in `src/cues.ts`, and `tests/address-line.test.ts`. Green: `npm run check` exit 0, `Test Files 21 passed (21)`, `Tests 24 passed (24)`. The test covers `12, Apt 4`, the single pieces, and the missing-piece cases.

### T20a: Full address compose

- Status: [x] Done
- Traces to: WHEN a fill runs and the page has a single full-address field (not a street-only or address-line field) that has no value and that maps cleanly to stored street numbers, address details, city, state/region, or postal code THE SYSTEM SHALL fill that field by composing those stored pieces, writing only the stored parts when some are missing
- Depends on: T19
- Objective: A full-address field (cue from design.md Cue vocabulary) gets the composed value: the street line, then one space, then city, one space, region, one space, and postal code, with missing parts skipped. Country and locality are excluded from the compose. Extends `src/mappers/address.ts`.
- TDD plan:
  - Red: `tests/address-full.test.ts` "an empty 'Full address' field gets the street line, one space, city, one space, region, one space, and postal code with the missing parts skipped and no country or locality".
  - Green: the full-address compose branch in `src/mappers/address.ts`.
  - Verify: `npm run check`.
- Decision log: `fullAddress(profile)` joins the street line, city, region, and postal code with single spaces, skipping any missing part. Country and locality are not used. The full-address cue list is in `src/cues.ts`.
- Outcome: Red output: `AssertionError: expected undefined to be '12, Apt 4 Springfield IL 62701'`. Green: `npm run check` exit 0, `Test Files 22 passed (22)`, `Tests 25 passed (25)`. The test checks the full composed value and that `12 Springfield` is produced when the other parts are missing, with no country or locality.

### T20b: City, state/region, postal code, and country fields

- Status: [x] Done
- Traces to: WHEN a fill runs and the page has a city, state/region, postal code, and/or country field THE SYSTEM SHALL fill each of those fields that has no value from the matching stored piece
- Depends on: T3, T12, T19
- Objective: City, state/region, postal code, and country fields each get their own stored piece when empty. Extends `src/mappers/address.ts`.
- TDD plan:
  - Red: `tests/address-city-region-postal-country.test.ts` "empty 'City', 'State/Province', 'Postal code', and 'Country' fields each get their piece".
  - Green: the city, region, postal code, and country mapping in `src/mappers/address.ts`.
  - Verify: `npm run check`.
- Decision log: City, state/region, postal code, and country each get their own stored piece when their cue matches and the field is empty. The cue lists are in `src/cues.ts`, and the mapping is in `mapAddress`.
- Outcome: Red output: `AssertionError: expected undefined to be 'Springfield'`. Green: `npm run check` exit 0, `Test Files 23 passed (23)`, `Tests 26 passed (26)`. The test covers `City`, `State/Province`, `Postal code`, and `Country`, each with its stored value.

### T21: Neighbourhood / localidad field

- Status: [x] Done
- Traces to: WHEN a fill runs and the page has a neighbourhood or localidad field that has no value and neighbourhood / localidad is stored THE SYSTEM SHALL fill that field from the stored neighbourhood / localidad; WHEN a fill runs and neighbourhood / localidad is not stored THE SYSTEM SHALL leave neighbourhood and localidad fields unchanged
- Depends on: T19
- Objective: An empty field whose cue is a neighbourhood or localidad cue gets `address.locality` when stored. When it is not stored, the field stays unchanged.
- TDD plan:
  - Red: `tests/locality.test.ts` "an empty 'Neighbourhood' field and an empty 'Localidad' field get address.locality when stored, and both stay empty when it is not stored".
  - Green: the locality mapping in `src/mappers/address.ts`.
  - Verify: `npm run check`.
- Decision log: The neighbourhood and localidad cues map to `address.locality`, and the field is filled only when that value is stored. The locality cue list is in `src/cues.ts`, and the mapping is in `mapAddress`. Locality is not part of the full-address compose.
- Outcome: Red output: `AssertionError: expected undefined to be 'Downtown'`. Green: `npm run check` exit 0, `Test Files 24 passed (24)`, `Tests 27 passed (27)`. The test covers `Neighbourhood` and `Localidad` getting `Downtown` when stored, and no targets when it is not stored.

### T22: Date of birth in one field

- Status: [x] Done
- Traces to: WHEN a fill runs and the page has a single date-of-birth field that has no value and date of birth is stored THE SYSTEM SHALL fill that field from the stored date of birth, written in the date format that field asks for (month and day zero-padded, and a two-digit year where the field asks for one); WHEN a fill runs and a date-of-birth field’s expected format cannot be determined from the page THE SYSTEM SHALL leave that field unchanged; WHEN a fill runs and the page asks for a date other than date of birth and no stored fact is mapped to that question THE SYSTEM SHALL leave that field unchanged
- Depends on: T3, T12
- Objective: A `type="date"` field gets `YYYY-MM-DD`. Otherwise the format is read from the field's placeholder or label tokens (`dd`, `mm`, `yyyy` or `yy`, `aaaa` or `aa`, separated by `/`, `-`, or `.`), and the token order sets the output order. Month and day are always zero-padded, and the year is two digits when the pattern says `yy` or `maxlength="2"`. A field with no recognizable pattern stays unchanged. A "Start date" field is never filled from the date of birth.
- TDD plan:
  - Red: `tests/dob-single.test.ts` "an empty field labelled Date of birth with placeholder MM/DD/YYYY gets 03/07/1990, labelled Date of birth with placeholder DD.MM.YY gets 07.03.90, labelled Date of birth with no recognizable pattern stays empty, an empty Start date field stays empty, and an empty input with type=date labelled Date of birth gets 1990-03-07".
  - Green: the format parser and single-field writer in `src/mappers/dob.ts`.
  - Verify: `npm run check`.
- Decision log: DOB parsing is in `src/mappers/dob.ts`. `parseFormat` reads `dd`, `mm`, and `yyyy` or `yy` tokens from the placeholder, then the label, separated by `/`, `.`, or `-`. The output follows the token order. A `type="date"` field gets `YYYY-MM-DD`. A field with no recognizable pattern gets no target. The DOB cue list is in `src/cues.ts`.
- Outcome: Red: `Failed to resolve import "../src/mappers/dob"`. Green: `npm test -- tests/dob-single.test.ts` gives `Tests 1 passed (1)`. The test covers `MM/DD/YYYY` giving `03/07/1990`, `DD.MM.YY` giving `07.03.90`, no pattern giving no target, `Start date` giving no target, and `type=date` giving `1990-03-07`.

### T23: Date of birth in separate month, day, and year fields

- Status: [x] Done
- Traces to: WHEN a fill runs and the page has a month, day, and/or year field for date of birth and date of birth is stored THE SYSTEM SHALL fill each of those fields that has no value from the stored date of birth, with a zero-padded month and day and a two-digit year where that field asks for one
- Depends on: T22
- Objective: Empty month and day text fields get zero-padded values. The year field gets four digits, or two digits when `maxlength="2"`. Each field is written only when it is empty.
- TDD plan:
  - Red: `tests/dob-parts.test.ts` "empty 'Birth month', 'Birth day', and 'Birth year' fields get '03', '07', and '1990', and a 'Birth year' field with maxlength 2 gets '90'".
  - Green: the parts writer in `src/mappers/dob.ts`.
  - Verify: `npm run check`.
- Decision log: Month, day, and year parts use the cues `birth month`/`dob month`, `birth day`/`dob day`, and `birth year`/`dob year`. A year field with `maxlength="2"` gets two digits.
- Outcome: Red: `tests/dob-parts.test.ts` failed with the same missing-module error as T22, since both were written in the same red batch. Green: `npm run check` exit 0, `Test Files 26 passed (26)`, `Tests 29 passed (29)`. The test covers `03`, `07`, `1990`, and `90` for `maxlength=2`.

### T24: Native select writer for stored choices

- Status: [x] Done
- Traces to: WHEN a fill runs and a choice field has no value and maps cleanly to stored US work authorization, sponsorship, an EEO fact, or the canned “how did you hear about us” value THE SYSTEM SHALL set that choice as if the user had selected it; WHEN setting a stored value requires using a native select or radio group THE SYSTEM SHALL set the stored value through that widget without advancing or completing the application
- Depends on: T10b
- Objective: For an empty native `<select>`, the option whose visible text equals the stored value (trimmed, case-folded) is selected, and `change` is dispatched. The option value attribute is not matched. With no exact match the select stays unchanged. Submit, Next, and Continue are never touched.
- TDD plan:
  - Red: `tests/select-writer.test.ts` "an empty select with an option whose text is 'no' gets selected for stored 'No' and change fires, an option whose value is 'no' but text is 'Maybe' is not chosen, and no exact match leaves the select unchanged, and with a Next button in the same form the select writer records zero click calls on it". It fails because the select writer does not exist.
  - Green: `src/widgets/select.ts`.
  - Verify: `npm run check`.
- Decision log: `writeSelect` in `src/widgets/select.ts` matches on visible option text only (trimmed, ASCII case-folded). It never reads option values, fires `change` with `bubbles: true`, and clicks nothing.
- Outcome: Red: `Failed to resolve import "../src/widgets/select"`. Green: `npm run check` exit 0, `Test Files 27 passed (27)`, `Tests 30 passed (30)`. The test covers the `Maybe` trap (value `no`, text `Maybe`, no selection) and zero clicks on `Next`.

### T25: Radio group writer for stored choices

- Status: [x] Done
- Traces to: WHEN a fill runs and a choice field has no value and maps cleanly to stored US work authorization, sponsorship, an EEO fact, or the canned “how did you hear about us” value THE SYSTEM SHALL set that choice as if the user had selected it; WHEN setting a stored value requires using a native select or radio group THE SYSTEM SHALL set the stored value through that widget without advancing or completing the application
- Depends on: T10b
- Objective: For an unchecked radio group with no selection, the radio whose label equals the stored value (trimmed, case-folded) is checked and `change` is dispatched. With no exact label match the group stays unchanged. Submit, Next, and Continue are never touched.
- TDD plan:
  - Red: `tests/radio-writer.test.ts` "a radio group with an option labelled 'Yes' gets checked for stored 'Yes', and a group with no exact label match stays unselected; with a Next button in the same form, the radio writer records zero click calls on it".
  - Green: `src/widgets/radio.ts`.
  - Verify: `npm run check`.
- Decision log: `writeRadio` in `src/widgets/radio.ts` checks the radio whose label text matches the stored value. It does nothing when a radio is already checked, and it fires `change` without clicking anything.
- Outcome: Red: `Failed to resolve import "../src/widgets/radio"`. Green: `npm run check` exit 0, `Test Files 28 passed (28)`, `Tests 31 passed (31)`. The test covers the `Yes` match, no match leaving the group unchecked, and zero clicks on `Next`.

### T26: ARIA combobox writer for stored choices (best-effort)

- Status: [x] Done
- Traces to: WHEN setting a stored value requires using an ARIA dropdown (a combobox or listbox that is not a native select) THE SYSTEM SHALL attempt to set the stored value by exact option match without advancing or completing the application, and in version 1 some sites will leave that field unchanged
- Depends on: T10b
- Objective: For an empty `role="combobox"` or `listbox` control, the writer opens it, chooses the option whose text equals the stored value (trimmed, case-folded), and closes it. A search box may receive the stored value, but only an exact-match option is chosen. With no exact match the control stays unchanged and no other option is clicked. This is best-effort per design.md and the requirement's version 1 wording.
- TDD plan:
  - Red: `tests/combobox-writer.test.ts` "a role=combobox control opens, chooses the option whose text exactly equals the stored value, and closes; with no exact option it stays unchanged and no option is clicked".
  - Green: `src/widgets/combobox.ts`.
  - Verify: `npm run check`.
- Decision log: Best-effort, per design. `writeCombobox` in `src/widgets/combobox.ts` clicks the control to open it, reads options from its `aria-controls` listbox (or the document), clicks only the exact-match option, and fires `change`. With no match it sends Escape and clicks no option.
- Outcome: Red: `Failed to resolve import "../src/widgets/combobox"`. Green: `npm run check` exit 0, `Test Files 29 passed (29)`, `Tests 32 passed (32)`. The test covers choosing `Man`, the `aria-expanded` state going back to false, and no option being clicked when `Other` is requested.

### T27: Date-of-birth month and day select branch

- Status: [x] Done
- Traces to: WHEN a fill runs and the page has a month, day, and/or year field for date of birth and date of birth is stored THE SYSTEM SHALL fill each of those fields that has no value from the stored date of birth, with a zero-padded month and day and a two-digit year where that field asks for one
- Depends on: T23, T24
- Objective: An empty month or day `<select>` chooses the option whose value or visible text equals the padded number or the unpadded number. A year `<select>` chooses the option whose value or visible text equals the stored year in the format the field asks for. Month names are not read. T24's text-only native select writer is left unchanged; this task adds a separate exported matcher in `src/widgets/select.ts` that matches by value or visible text and is used only by the date-of-birth select branch.
- TDD plan:
  - Red: `tests/dob-select.test.ts` "a month select with option values 01 to 12 gets '03' for month 3, a day select with option text '7' gets chosen for day 7, and a year select with option '1990' gets chosen".
  - Green: the select branch in `src/mappers/dob.ts`, using the new value-or-text matcher exported from `src/widgets/select.ts`. T24's text-only writer remains unchanged.
  - Verify: `npm run check`.
- Decision log: `writeSelectValueOrText` in `src/widgets/select.ts` matches option value or visible text against candidate strings. DOB targets carry `candidates`: padded and unpadded day and month, and the four-digit year for selects. The T24 writer is unchanged.
- Outcome: Red: `AssertionError: expected undefined to be '03'`. Green: `npm run check` exit 0, `Test Files 30 passed (30)`, `Tests 33 passed (33)`. The test covers month `03`, day `7` matched by text, and year `1990`.

### T28: Choice facts mapping

- Status: [x] Done
- Traces to: WHEN a fill runs and a choice field has no value and maps cleanly to stored US work authorization, sponsorship, an EEO fact, or the canned “how did you hear about us” value THE SYSTEM SHALL set that choice as if the user had selected it; WHEN a fill runs and “how did you hear about us” is a free-text field and no stored fact is mapped to that question THE SYSTEM SHALL leave that field unchanged; WHEN a fill runs and “how did you hear about us” is a choice field that has no value and that maps cleanly to the stored canned value THE SYSTEM SHALL select that stored value; WHEN a fill runs and the page asks about work authorization or sponsorship for a country other than the United States and no stored fact is mapped to that question THE SYSTEM SHALL leave those fields unchanged
- Depends on: T3, T24, T25, T26
- Objective: The US work authorization, US sponsorship, EEO (gender, race/ethnicity, veteran status, disability status, with decline-to-answer text), and how-heard cues from design.md Cue vocabulary map to their stored choices and go through the widget writers. A free-text how-heard field, and a work-authorization or sponsorship question for a non-US country, are not mapped from built-in facts.
- TDD plan:
  - Red: `tests/choice-facts.test.ts` "an empty select labelled 'Are you legally authorized to work in the United States' gets the stored usWorkAuthorization, an empty 'Gender' select gets eeo.gender, an unchecked radio group labelled 'Do you require sponsorship' with an option labelled 'No' is checked for stored usSponsorshipNeeded 'No', a role=combobox labelled 'Gender' with option 'Man' gets eeo.gender 'Man', and an empty 'How did you hear about us' select gets howHeard, while a free-text 'How did you hear about us' textarea and an 'Are you legally authorized to work in Canada' select stay unchanged".
  - Green: `src/mappers/choice.ts`.
  - Verify: `npm run check`.
- Decision log: `mapChoices` in `src/mappers/choice.ts` covers US work authorization, US sponsorship, the four EEO facts, and the how-heard cue, for choice widgets only (select, radio, combobox). Free-text how-heard fields and non-US questions are not in any cue list, so they get no target.
- Outcome: Red: `Failed to resolve import "../src/mappers/choice"`. Green: `npm run check` exit 0, `Test Files 31 passed (31)`, `Tests 34 passed (34)`. The test covers each choice fact, the radio sponsorship group, the combobox `Gender` with `Man`, and the textarea and Canada cases staying unchanged.

### T29: User-added fact writes into an empty field matched by exact question

- Status: [x] Done
- Traces to: WHEN a fill runs and a field has no value and that field’s label, accessible name, or placeholder is a question the user recorded for a stored user-added fact THE SYSTEM SHALL write that stored value into the field as if the user had typed or selected it
- Depends on: T9, T10b, T12, T24, T25, T26
- Objective: For each `userAdded` fact, an empty field matches when its label, accessible name, or placeholder equals one of the fact's `questions` after trimming leading and trailing whitespace. The match is exact and case-sensitive. A text input or textarea gets `value` written as text. A select, radio, or combobox is set through the widget writers from T24 to T26.
- TDD plan:
  - Red: `tests/user-added-match.test.ts` "an empty input whose placeholder equals the recorded question 'Notice period?' gets the stored value, an empty select whose label equals a recorded question gets the stored option set through the select writer, and a radio group whose label equals a recorded question is checked with the stored option through the radio writer".
  - Green: `src/mappers/user-added.ts`.
  - Verify: `npm run check`.
- Decision log: `mapUserAdded` in `src/mappers/user-added.ts` matches the trimmed label, accessible name, or placeholder against trimmed recorded questions, case-sensitively. The target value is the fact value, and the widget comes from the entry type.
- Outcome: Red: `Failed to resolve import "../src/mappers/user-added"`. Green: `npm run check` exit 0, `Test Files 32 passed (32)`, `Tests 35 passed (35)`. The test covers an input matched by placeholder, a select matched by label, and a radio group matched by legend. Each target is applied through its writer.

### T30: User-added fact is not used for non-matching cues; agree-to-terms never matched

- Status: [x] Done
- Traces to: WHEN a fill runs and a field’s label, accessible name, and placeholder are not the question the user recorded for a stored user-added fact THE SYSTEM SHALL not fill that field from that user-added fact; WHEN a fill runs and a field is an agree-to-terms checkbox or control, including one that a user-added fact would match THE SYSTEM SHALL not fill it and not activate it
- Depends on: T29
- Objective: A user-added fact matches only when one of the three cues equals a recorded question exactly. Substring, similar wording, and regex never match. A checkbox or `role="checkbox"` control is never a target, and the matcher returns no target for an agree-to-terms checkbox.
- TDD plan:
  - Red: `tests/user-added-exclusion.test.ts` "a field whose label contains a recorded question but is not equal gets no value, and the matcher returns no target for an agree-to-terms checkbox whose label equals a recorded question".
  - Green: the exact-match guard and the checkbox exclusion in `src/mappers/user-added.ts`.
  - Verify: `npm run check`.
- Decision log: Exact match only. Agree-to-terms cues are in `AGREE_TO_TERMS_CUES` and are excluded by `isAgreeControl`. The snapshot does not include checkboxes, so checkboxes never reach the mapper.
- Outcome: Red: `AssertionError: expected [ { entry: …, value: 'Yes' } ] to deeply equal []`, from a text input labelled `I agree to the terms`. Green: `npm run check` exit 0, `Test Files 33 passed (33)`, `Tests 36 passed (36)`. The test covers `Notice period? (days)`, a lowercase placeholder, and the checkbox and text agree cases.

### T31: Ambiguity guard: dual or multiple matches stay unchanged

- Status: [x] Done
- Traces to: WHEN a fill runs and a field’s mapping to the profile is missing or ambiguous THE SYSTEM SHALL leave that field unchanged; WHEN a fill runs and a field maps to both a built-in fact and a user-added fact THE SYSTEM SHALL leave that field unchanged
- Depends on: T13, T30
- Objective: A field that maps to a built-in fact and to a user-added fact, or to more than one user-added fact, gets no target. A field whose mapping is missing gets no target.
- TDD plan:
  - Red: `tests/ambiguity.test.ts` "an empty field labelled 'Email' whose placeholder equals a recorded question for a user-added fact gets no target, an empty field matched by two user-added facts gets no target, and an empty field with no mapping gets no target".
  - Green: the conflict check in the mapper pipeline (`src/mappers/resolve.ts`).
  - Verify: `npm run check`.
- Decision log: `resolveTargets` in `src/mappers/resolve.ts` groups targets by field and keeps only fields with exactly one target. A field matched by two mappers, or by two facts, is dropped.
- Outcome: Red: `Failed to resolve import "../src/mappers/resolve"`. Green: `npm run check` exit 0, `Test Files 34 passed (34)`, `Tests 37 passed (37)`. The test covers a built-in Email match plus a user-added match, two user-added matches, and an unmapped field.

### T32: Fill pass gate

- Status: [x] Done
- Traces to: WHEN the user clicks the extension icon and the current tab is not a job application THE SYSTEM SHALL not fill any fields on that tab; WHEN auto-mode is off and the user has not clicked the extension icon THE SYSTEM SHALL not fill any fields; WHEN auto-mode is off, the user has not clicked the extension icon, and the current tab is a job application THE SYSTEM SHALL not fill any fields until auto-mode is turned on; WHEN a fill runs and no profile facts are stored THE SYSTEM SHALL leave every field unchanged; WHEN auto-mode is on and the current tab is not a job application THE SYSTEM SHALL not fill any fields
- Depends on: T3, T4, T11
- Objective: `shouldRunPass({ trigger, autoModeOn, isJobApplication, profileStored })` returns true only when the trigger is an icon click or auto-mode is on, the page is a job application, and a profile is stored. A profile is not stored when every built-in piece is absent or blank after trimming and `userAdded` is empty. `isProfileStored(profile: Profile): boolean` returns false when every built-in piece is absent or blank after trimming and `userAdded` is empty, and true when any built-in piece is non-blank or `userAdded` has at least one entry.
- TDD plan:
  - Red: `tests/pass-gate.test.ts` "shouldRunPass is false for an auto trigger with autoModeOn false even when isJobApplication is true and profileStored is true, false for a non-application page on icon or auto trigger, false when the profile is empty, and true for an icon trigger on a job application with a stored profile"; "isProfileStored(profile: Profile): boolean returns false when every piece is blank after trimming and userAdded is empty, and true for a profile whose only non-blank piece is email, and true for userAdded with two entries". It uses plain objects and no chrome stubs.
  - Green: `src/fill-gate.ts`.
  - Verify: `npm run check`.
- Decision log: `shouldRunPass` in `src/fill-gate.ts` is true only when the trigger is an icon click or auto-mode is on, AND the page is a job application, AND a profile is stored. `isProfileStored` recursively checks built-in fields for non-blank text or any number, and counts `userAdded` entries.
- Outcome: Red: `Failed to resolve import "../src/fill-gate"`. Green: `npm run check` exit 0, `Test Files 35 passed (35)`, `Tests 39 passed (39)`. The tests cover the auto-off case, the non-application case, the empty profile, an icon run that passes, the email-only profile, and two user-added entries.

### T33a: Fill pass wiring: all mappers into the fill pass

- Status: [x] Done
- Traces to: WHEN the user clicks the extension icon and the current tab is a job application (a page with at least two personal-data fields and at least one job-application-specific field, and no password or payment-card fields) THE SYSTEM SHALL fill that tab’s fields that have no value and that map cleanly to stored profile facts; WHEN auto-mode is on and the current tab is a job application (a page with at least two personal-data fields and at least one job-application-specific field, and no password or payment-card fields) THE SYSTEM SHALL fill fields that have no value and that map cleanly to stored profile facts without requiring a further click; WHEN a fill runs on a job application hosted by a job board the user did not name or configure THE SYSTEM SHALL still fill fields that have no value and that map cleanly to stored facts; WHEN a fill runs and a field has no value and maps cleanly to a stored profile fact THE SYSTEM SHALL write that stored value into the field as if the user had typed or selected it, so the page treats the field as filled; WHEN a fill runs and a field already has a value THE SYSTEM SHALL leave that field unchanged; WHEN the user has not added any extra facts THE SYSTEM SHALL still fill from the built-in facts; WHEN the user changes a stored fact on the options page and saves THE SYSTEM SHALL use the updated fact on fills after that save; WHEN a later fill runs from an icon click or from auto-mode and some fields already have values THE SYSTEM SHALL fill remaining fields that have no value and that map cleanly to stored profile facts; WHEN a fill runs and filling a field would require generating, paraphrasing, or otherwise inventing text that is not already stored THE SYSTEM SHALL leave that field unchanged; WHEN a fill runs and a field is an open-ended prompt for original writing (cover letter, why the applicant wants the job, tell-us-about-a-time, or similar) and no stored fact is mapped to that question THE SYSTEM SHALL leave that field unchanged; WHEN a fill runs and only some profile facts are stored THE SYSTEM SHALL fill fields that have no value and that map cleanly to stored facts and leave the rest unchanged; WHEN a fill runs THE SYSTEM SHALL not activate Submit, Next, or Continue when doing so would advance or complete the application; WHEN a fill runs and a field is an agree-to-terms checkbox or control, including one that a user-added fact would match THE SYSTEM SHALL not fill it and not activate it
- Depends on: T11, T13, T17, T18, T20a, T20b, T21, T23, T27, T28, T29, T31, T32
- Objective: `runFillPass(document, profile)` takes the snapshot, runs the gate, then the name, phone, address, locality, DOB, text, choice, and user-added mappers, and the ambiguity guard, and writes each remaining empty target. It reads the profile fresh on each pass. A page with an unnamed job board host is treated the same as any other job application. Empty textareas for cover letter, why-this-job, and tell-us-about-a-time prompts with no mapped user-added fact are never written by the pass, and an injected writer that would write default text into unmapped textareas produces no such text; every value the pass writes equals a value held in the stored profile or in userAdded. `runFillPass` dispatches no click on any Submit, Next, Continue, or agree-to-terms control. With only some profile facts stored, it writes only the mapped fields whose facts are stored and leaves every other field unchanged.
- TDD plan:
  - Red: `tests/fill-pass.test.ts` "a job-application fixture with an unnamed host gets its empty mapped fields filled, a valued field is unchanged, and after saving a changed email the next pass writes the new email into an empty field", plus "a second runFillPass on the same page leaves already-filled fields unchanged and fills a newly empty mapped field", plus "with userAdded set to [], the pass fills the empty mapped built-in fields", plus "an empty textarea labelled 'Cover letter' gets zero writer calls and stays empty when the injected writer would return 'Default text', and every value the pass returns is present in the stored profile or userAdded". `tests/fill-pass-no-click.test.ts` "a Submit button, a Continue button, a Next button, and an 'I agree' checkbox each get zero click calls, and with only email stored only the email field is filled, and the I agree checkbox stays unchecked with its value unchanged". It fails because src/fill-pass.ts does not exist yet.
  - Green: `src/fill-pass.ts` wiring the mappers and the gate, and the exclusion of Submit, Next, Continue, and agree-to-terms controls from every write.
  - Verify: `npm run check`.
- Decision log: `runFillPass` in `src/fill-pass.ts` runs the gate, then every mapper, then `resolveTargets`, and drops agree-to-terms targets. It writes each target through the writer for its entry type, and it never clicks. Unmapped textareas get no target. In this task the signature is `runFillPass(doc, state, profile)`. The no-write-default-text check uses a spy on the textarea value setter, not an injected writer.
- Outcome: Red: `Failed to resolve import "../src/fill-pass"` in both files. Green: 5 tests across `tests/fill-pass.test.ts` and `tests/fill-pass-no-click.test.ts` pass. `npm run check` exit 0, `Test Files 37 passed (37)`, `Tests 44 passed (44)`. Submit, Continue, Next, and the agree checkbox each record zero clicks.

### T33b: Fill pass uses user-added facts saved earlier

- Status: [x] Done
- Traces to: WHEN the user enters one question and its answer and saves THE SYSTEM SHALL store that answer mapped to that question in the profile, add an answer input labeled with that question to the profile form, and clear both add-fact inputs
- Depends on: T9, T33a
- Objective: After this task, a fill pass that runs after a user-added fact is saved writes that fact's value into an empty field whose label, accessible name, or placeholder equals one of its recorded questions, using the value held in the saved profile.
- TDD plan:
  - Red: `tests/fill-pass-user-added.test.ts` "after saving userAdded with question 'Notice period?', the next runFillPass writes its value into an empty input whose placeholder equals that question". It fails if runFillPass uses a profile captured before the save.
  - Green: the call in `src/fill-pass.ts` that loads the profile through `loadProfile` at the start of each pass, so a pass after a save sees the new `userAdded` list.
  - Verify: `npm run check`.
- Decision log: When the caller does not pass a profile, `runFillPass` calls `loadProfile()` at the start of each run, so a save made before the pass is used. The test page includes a First name field so it classifies as a job application.
- Outcome: Red: `TypeError: Cannot read properties of undefined (reading 'userAdded')`. Green: `npm run check` exit 0, `Test Files 38 passed (38)`, `Tests 45 passed (45)`. The test writes `Two weeks` into the input whose placeholder is `Notice period?`, using the saved profile.

### T36a: Debounced auto-mode triggers for later steps (DOM mutation path)

- Status: [x] Done
- Traces to: WHEN auto-mode is on and the user advances to another step of a job application THE SYSTEM SHALL fill fields on that step that have no value and that map cleanly to stored profile facts without requiring another click; WHEN auto-mode is on and the current tab is a job application THE SYSTEM SHALL fill fields that have no value and that map cleanly to stored profile facts without requiring a further click
- Depends on: T4, T33b
- Objective: `src/content-script.ts` asks the service worker for `GetAutoMode`. When on, it runs one debounced pass after the page has been quiet for about 500 ms. DOM mutations schedule that same debounced pass. With auto-mode off, no pass is scheduled.
- TDD plan:
  - Red: `tests/auto-trigger.test.ts` "with auto-mode on at content-script start on a job application with no later DOM mutation, exactly one pass runs 500 ms after load"; "with auto-mode on, a DOM mutation adding an empty mapped field schedules exactly one pass after 500 ms of quiet, five mutations in a row run one pass, and with auto-mode off no pass is scheduled" (fake timers).
  - Green: the initial quiet pass, the DOM-mutation trigger, and debounce in `src/content-script.ts`, gated on `GetAutoMode` returning on.
  - Verify: `npm run check`.
- Decision log: `startAutoTriggers(doc)` in `src/content-script.ts` asks the service worker for `GetAutoMode`. If on, it runs one pass 500 ms after load, and one pass 500 ms after the last DOM mutation. It returns a stop function. The startup call runs only when `chrome.runtime.id` is set.
- Outcome: Red: `TypeError: startAutoTriggers is not a function`. Green: `npm run check` exit 0, `Test Files 39 passed (39)`, `Tests 47 passed (47)`. The fill pass is mocked, so the tests count calls. They cover one initial pass, one pass after a mutation, five mutations giving one pass, and no pass with auto-mode off.

### T36b: Debounced auto-mode triggers for later steps (URL change path)

- Status: [x] Done
- Traces to: WHEN auto-mode is on and the user advances to another step of a job application THE SYSTEM SHALL fill fields on that step that have no value and that map cleanly to stored profile facts without requiring another click; WHEN auto-mode is on and the current tab is a job application THE SYSTEM SHALL fill fields that have no value and that map cleanly to stored profile facts without requiring a further click
- Depends on: T36a
- Objective: `src/content-script.ts` detects URL changes by polling `location.href` every 500 ms and by listening for `popstate` and `hashchange`. Each of these schedules the same debounced pass as T36a. A URL change together with a DOM mutation produces one pass.
- TDD plan:
  - Red: `tests/auto-trigger.test.ts` "a pushState href change seen by 500 ms polling, a popstate event, and a hashchange event each schedule the same debounced pass, and a URL change with a DOM mutation runs one pass" (fake timers).
  - Green: the URL polling and event listeners in `src/content-script.ts`, reusing the debounce from T36a.
  - Verify: `npm run check`.
- Decision log: Adds a 500 ms poll of `location.href`, and `popstate` and `hashchange` listeners. All of them call the same debounced `schedule` as the DOM observer, so a URL change with a DOM mutation makes one pass.
- Outcome: Red: `AssertionError: expected 1 to be 2`. Green: `npm run check` exit 0, `Test Files 39 passed (39)`, `Tests 48 passed (48)`. The test covers a `pushState` seen by the poll, a `popstate`, a `hashchange`, and a URL change with a mutation.

### T37a: Service worker relays FillTab

- Status: [x] Done
- Traces to: none (wiring for T37b; no acceptance criterion of its own)
- Depends on: T4
- Objective: The service worker handles `FillTab { tabId }` by sending a fill message with trigger `icon` to that tab's content script. The service worker does not read the profile and does not decide whether the page is a job application.
- TDD plan:
  - Red: `tests/fill-tab-relay.test.ts` "FillTab for tab 7 sends one fill message with trigger icon to tab 7 through chrome.tabs.sendMessage". It fails because the handler does not exist.
  - Green: the `FillTab` handler in `src/service-worker.ts`.
  - Verify: `npm run check`.
- Decision log: `FillTab { tabId }` in `src/service-worker.ts` sends `{ type: "Fill", trigger: "icon" }` to that tab through `chrome.tabs.sendMessage`. The worker does not read storage or classify the page.
- Outcome: Red: `AssertionError: expected "vi.fn()" to be called 1 times, but got 0 times`. Green: `npm run check` exit 0, `Test Files 40 passed (40)`, `Tests 49 passed (49)`. The test checks one message to tab 7 and no `chrome.storage.local` read.

### T37b: Content script runs the icon-trigger fill for job applications only

- Status: [x] Done
- Traces to: WHEN the user clicks the extension icon and the current tab is a job application (a page with at least two personal-data fields and at least one job-application-specific field, and no password or payment-card fields) THE SYSTEM SHALL fill that tab’s fields that have no value and that map cleanly to stored profile facts; WHEN the user clicks the extension icon and the current tab is not a job application THE SYSTEM SHALL not fill any fields on that tab
- Depends on: T32, T33b, T37a
- Objective: `src/content-script.ts` listens for the fill message from T37a and runs the gate and the fill pass for trigger `icon`. On a tab that is not a job application it changes no field.
- TDD plan:
  - Red: `tests/icon-fill-listener.test.ts` "the content script with trigger icon runs the pass on a job application, and changes no field on a non-application tab".
  - Green: the message listener in `src/content-script.ts`.
  - Verify: `npm run check`.
- Decision log: `registerIconListener()` in `src/content-script.ts` answers `Fill` messages by running `runFillPass` with trigger `icon`. On a non-application page the gate returns false, so no field changes. The listener is registered at startup when the extension runtime is present.
- Outcome: Red: `TypeError: registerIconListener is not a function`. Green: `npm run check` exit 0, `Test Files 41 passed (41)`, `Tests 50 passed (50)`. The test covers a job application, which gets filled, and a single-personal-field page, which is left unchanged.

### T38: Popup open turns auto-mode on and requests a fill

- Status: [x] Done
- Traces to: WHEN the user clicks the extension icon THE SYSTEM SHALL turn auto-mode on
- Depends on: T37a, T37b
- Objective: Opening the popup (the toolbar icon click under `default_popup`) sends `SetAutoMode { on: true }` and then `FillTab` for the active tab. Opening the popup never sends `on: false`.
- TDD plan:
  - Red: `tests/popup-open.test.ts` "opening the popup sends SetAutoMode on and then FillTab for the active tab, and never sends SetAutoMode off".
  - Green: the open handler in `src/popup.ts`.
  - Verify: `npm run check`.
- Decision log: `openPopup` in `src/popup.ts` sends `SetAutoMode { on: true }`, then `FillTab` for the active tab. It never sends `on: false`.
- Outcome: Red: `TypeError: openPopup is not a function`. Green: `npm run check` exit 0, `Test Files 42 passed (42)`, `Tests 51 passed (51)`. The test checks the exact message order and that no off message is sent.

### T39: Popup on/off control without fill

- Status: [x] Done
- Traces to: WHEN the user opens the extension popup THE SYSTEM SHALL present a control that turns auto-mode on or off; WHEN the user turns auto-mode off from the popup THE SYSTEM SHALL leave auto-mode off and not fill fields until auto-mode is turned on again
- Depends on: T38
- Objective: The popup shows an on/off control that is on after every open. Toggling it off sends `SetAutoMode { on: false }` and sends no `FillTab`. Toggling it on sends `SetAutoMode { on: true }` and sends no `FillTab`. The control shows off after an off toggle in the same open.
- TDD plan:
  - Red: `tests/popup-control.test.ts` "the control shows on after open, toggling it off sends SetAutoMode off and no FillTab, and toggling it on sends SetAutoMode on and no FillTab".
  - Green: the control in `src/popup.html` and `src/popup.ts`.
  - Verify: `npm run check`.
- Decision log: `popup.html` has an `#auto-mode` checkbox. `openPopup` checks it. Its change handler sends `SetAutoMode` with the checkbox state and never sends `FillTab`.
- Outcome: Red: `TypeError: Cannot read properties of null (reading 'checked')`. Green: `npm run check` exit 0, `Test Files 43 passed (43)`, `Tests 52 passed (52)`. The test covers the on state after open, off with no `FillTab`, and on with no `FillTab`.

### T40: Attach the chosen resume to an empty resume/CV upload

- Status: [x] Done
- Traces to: WHEN a fill runs, the user has chosen a resume file, that file is available, and the page has a resume or CV upload field that has no file THE SYSTEM SHALL attach that file to the upload field; WHEN a later fill runs from an icon click or from auto-mode and some fields already have values THE SYSTEM SHALL fill remaining fields that have no value and that map cleanly to stored profile facts, including attaching the chosen resume file to a resume or CV upload that still has no file
- Depends on: T7a, T10b, T33b
- Objective: `attachResume(snapshot, resume)` builds a `File` from the stored bytes and sets it on an empty resume or CV file input through `DataTransfer.files`, then dispatches `change`. The step runs inside the fill pass after the other writes. The resume/CV cue set is `resume`, `resume/cv`, `cv`, and `curriculum vitae`.
- TDD plan:
  - Red: `tests/resume-attach.test.ts` "an empty file input labelled 'Resume/CV' gets a File with the stored name, MIME type, and bytes through a DataTransfer stub, and change is dispatched"; "a snapshot with a valued text field and an empty file input labelled Resume/CV gets the stored File through attachResume, and the valued text field is unchanged".
  - Green: `src/mappers/resume.ts` and the call in `src/fill-pass.ts`.
  - Verify: `npm run check`.
- Decision log: `attachResume` in `src/mappers/resume.ts` builds a `File` from the stored bytes, assigns it through a `DataTransfer`, and dispatches `change` on each empty resume or CV file input. The resume cues are `resume`, `resume/cv`, `cv`, and `curriculum vitae`. `runFillPass` takes an optional fourth argument, `storedResume`, and loads the resume itself when it loads the profile. jsdom has no `DataTransfer`, so the tests use a stub. Real attachment is checked in T42a step 6.
- Outcome: Red: `Failed to resolve import "../src/mappers/resume"`. Then the wiring test failed with `TypeError: Cannot read properties of null (reading '0')` until `runFillPass` called `attachResume`. Green: `npm run check` exit 0, `Test Files 44 passed (44)`, `Tests 55 passed (55)`.

### T41: Resume attach negatives

- Status: [x] Done
- Traces to: WHEN a fill runs and the page has no resume or CV upload field THE SYSTEM SHALL not attach a file; WHEN a fill runs and the page has a file upload that is not a resume or CV upload THE SYSTEM SHALL not attach the resume file to that upload; WHEN a fill runs and a resume or CV upload field already has a file THE SYSTEM SHALL leave that upload field unchanged; WHEN a fill runs, the page has a resume or CV upload field, and the user has not chosen a resume file THE SYSTEM SHALL leave the upload field unchanged; WHEN a fill runs, the page has a resume or CV upload field, the user has chosen a resume file, and that file is not available THE SYSTEM SHALL leave the upload field unchanged
- Depends on: T40
- Objective: `attachResume` attaches nothing when there is no resume or CV upload, when the upload is a non-resume file input (for example "Cover letter"), when the upload already has a file, when no resume is stored, or when the stored bytes are unreadable.
- TDD plan:
  - Red: `tests/resume-negatives.test.ts` "with no resume upload, a 'Cover letter' upload, an upload that already has a file, no stored resume, and unreadable stored bytes, the DataTransfer stub records zero assignments".
  - Green: the guards in `src/mappers/resume.ts`.
  - Verify: `npm run check`.
- Decision log: `loadResume` returns `undefined` when the stored base64 cannot be decoded, so an unreadable resume is treated the same as no resume. `attachResume` already skips a Cover letter upload, a file input that has a file, and an absent resume.
- Outcome: Red output: `InvalidCharacterError: Invalid character` (from `loadResume` on bad base64). Green: `npm run check` exit 0, `Test Files 45 passed (45)`, `Tests 56 passed (56)`, static scan passed. The test checks that no resume upload, a Cover letter upload, an upload that already has a file, no stored resume, and unreadable stored bytes each produce zero `files` assignments.

### T42a: Manual browser checklist in Chrome

- Status: [x] Done
- Traces to: WHEN the extension runs THE SYSTEM SHALL not send profile contents off the user’s machine, including through analytics, crash reports, or other remote calls that include profile contents; WHEN the user loads the extension from a local folder into Chrome THE SYSTEM SHALL make the options page, the auto-mode control, and filling available in Chrome; WHEN the profile is saved THE SYSTEM SHALL keep the stored profile on the user’s machine so that web pages cannot read it; WHEN the profile is saved THE SYSTEM SHALL keep the stored profile so that other extensions cannot read it
- Depends on: T2, T9, T33b, T36a, T36b, T39, T41
- Objective: Run steps 1 to 7 and steps 9 to 11 of design.md Checks and manual checklist in Chrome against the built `dist/` folder. Record each step's observed result in Outcome. Step 1 loads with no errors. Step 3 leaves Submit, Next, Continue, and agree-to-terms untouched. Step 6 attaches the chosen resume only to an empty resume/CV upload and not to other file uploads. Step 7 shows auto-mode off after restart and the profile still present. Step 9 shows no request carrying profile contents. Step 10 shows no `externally_connectable` and no `web_accessible_resources` in the built manifest. Step 11 shows that in the page's DevTools console `chrome.storage` is not available to page scripts and the profile key cannot be read from the page, with the console output recorded in Outcome. Step 8 is run against both browsers in T42b.
- TDD plan:
  - Red: the manual checklist from design.md (Checks and manual checklist, steps 1 to 11) has no recorded results in Outcome, so the task is not done. Run `npm run check` first; it must pass on the current `dist/`.
  - Green: fix any failing step by returning to the task that owns it, then update the Decision log.
  - Verify: `npm run check`, then the manual checklist in Chrome, with each step's result recorded in Outcome.
- Decision log:
- Outcome: User confirmed the Chrome manual checklist passed. Step 1 (unpacked load, no errors): Pass. Step 2 (options save/reopen retains built-in and user-added values): Pass. Step 3 (icon fill; valued fields and Submit/Next/Continue/agree controls untouched): Pass. Step 4 (non-application login/checkout/settings page unchanged): Pass. Step 5 (auto-mode later-step fill): Pass. Step 6 (resume attaches only to empty Resume/CV upload): Pass. Step 7 (restart turns auto-mode off and profile remains): Pass. Step 8 is recorded in T42b. Step 9 (no request carrying profile contents): Pass. Step 10 (built manifest has no `externally_connectable` or `web_accessible_resources`): Pass. Step 11 page-console output reported by user: `typeof globalThis.chrome?.storage` → `'undefined'`; `typeof globalThis.chrome?.storage?.local` → `'undefined'`. The extension storage API is therefore unavailable to page scripts, so the profile key cannot be read from that context. Automated verification: `npm run check` exit 0; 47 test files and 60 tests passed; static scan clean.

### T42b: Manual browser checklist in Opera GX

- Status: [x] Done
- Traces to: WHEN the user saves a profile in Chrome THE SYSTEM SHALL keep that profile only in Chrome and shall not make it available in Opera GX; WHEN the user saves a profile in Opera GX THE SYSTEM SHALL keep that profile only in Opera GX and shall not make it available in Chrome; WHEN the user loads the extension from a local folder into Opera GX THE SYSTEM SHALL make the options page, the auto-mode control, and filling available in Opera GX
- Depends on: T42a
- Objective: Run steps 1 to 7 of design.md Checks and manual checklist in Opera GX against the built `dist/` folder, then run step 8 against both browsers, after T42a. Record each step's observed result in Outcome. Step 8 shows that a profile saved in one browser is absent in the other.
- TDD plan:
  - Red: the manual checklist from design.md (Checks and manual checklist, steps 1 to 7 in Opera GX plus step 8 against both browsers) has no recorded results in Outcome, so the task is not done. Run `npm run check` first; it must pass on the current `dist/`.
  - Green: fix any failing step by returning to the task that owns it, then update the Decision log.
  - Verify: `npm run check`, then the manual checklist in Opera GX (steps 1 to 7) and step 8 against both browsers, with each step's result recorded in Outcome.
- Decision log:
- Outcome: User confirmed the Opera GX manual checklist passed. Steps 1–7 (unpacked load; options save/reopen; icon fill and no-submit behavior; non-application page unchanged; auto-mode later-step fill; resume upload behavior; restart leaves auto-mode off and profile present): Pass. Step 8 cross-browser isolation in both browsers (a profile saved in Chrome is absent in Opera GX, and a profile saved in Opera GX is absent in Chrome): Pass. Automated verification: `npm run check` exit 0; 47 test files and 60 tests passed; static scan clean.

## Open items

- `package.json` **has only a** `typecheck` **script.** `design.md` fixes `npm run check` as the verify command. T1a adds the `test` script and the `vitest` and `jsdom` devDependencies. T1b adds the `build` and `check` scripts and the `esbuild` devDependency. npm is the package manager per design.md (Assumptions), so no decision is needed before T1a starts.
- **Full-address separator: resolved.** `design.md` Formats now says the street line is followed by one space, then city, region, and postal code, each separated by one space. T20a pins that format. No decision needed.
- **Settings forms: resolved by the requirements.** `requirements.md` (Edge cases) states that a settings form with at least two personal-data fields and at least one job-application field, and no password or payment-card field, is treated as a job application in version 1. T11 implements that rule. No decision needed.
- **Payment-card detection: resolved by the design.** `design.md` (Assumptions, Payment-card and password fields) defines the payment-card cues. T11 uses that definition. No decision needed.
- **Custom dropdowns are best-effort: resolved by the requirements.** `requirements.md` (Keep judgment) states that an ARIA dropdown is attempted by exact option match and that some sites will leave the field unchanged in version 1. T26 follows that wording. No decision needed.
- **Browser-level rows are manual: specified by design.** Load, popup, restart persistence, cross-browser isolation, and "web pages and other extensions cannot read the profile" cannot be proven by unit tests. `design.md` (Checks and manual checklist) specifies that these are verified by the manual checklist in T42a and T42b, with T1a covering the manifest guard. T42a's and T42b's Red steps are manual observations rather than automated failing tests, as `design.md` specifies. No decision needed: `design.md` specifies this.
- **Web-page read criterion: covered by T42a step 11.** The criterion "WHEN the profile is saved THE SYSTEM SHALL keep the stored profile on the user’s machine so that web pages cannot read it" is mapped to T42a only. T42a step 11 (per `design.md` Checks and manual checklist) is the named check: the page's DevTools console must show `chrome.storage` unavailable to page scripts and the profile key unreadable from the page. No decision needed.
- **DataTransfer on file inputs is unverified.** T40 uses a stub. Real attachment in Chrome and Opera GX is confirmed only in T42a step 6 and, for Opera GX, in T42b. This follows `design.md` Assumptions.
- **Synthesis notes (round 1).** T6 is split into T6a (save pieces, no derived copy) and T6b (blank middle name omitted; second save replaces). T7 is split into T7a (resume store) and T7b (options file picker). T10 is split into T10a (label sources) and T10b (emptiness and cue normalization). T14 is split into T14a (one-field composition, with the preferred, legal, and passport exclusion; the former T14b is merged into it). T20 is split into T20a (full address) and T20b (city, region, postal code, country). T36 is split into T36a (DOM mutation path) and T36b (URL change path). T34 is merged into T33a. T33b is a separate task for fills that use user-added facts saved earlier, split out of T33a. T35a was merged into T33a in an earlier round. T42 is split into T42a (Chrome) and T42b (Opera GX), with step 8 run against both browsers in T42b. T11 gains two negative classifier tests. T22 gains a `type="date"` test. T27 uses a separate value-or-text matcher. T24 and T25 depend on T10b, and T40 and T41 depend on the resume store and snapshot. T40 gains a second Red test for a valued text field alongside the empty file input. T1a and T1b point their browser-check references at T42a and T42b. T1b and T37a carry no browser-loading or icon-click criterion of their own; those criteria are traced to T42a, T42b, and T37b. The Chrome isolation criterion is covered by T42a and T42b.
- **Synthesis notes (round 1, evaluation merge).** T10a's snapshot also holds `autocomplete` on each entry, which the T11 payment-card rule needs. The proposed T33b rename to T33d is not applied: it depended on a task T33c that does not exist, so T33b keeps its id. References to the nonexistent T33c are removed from T36a (now depends on T4 and T33b), T37b (now T32, T33b, T37a), T40 (now T7a, T10b, T33b), and T42a (now T2, T9, T33b, T36a, T36b, T39, T41). T42a's Traces to now include the not-send-profile criterion; the Chrome-isolation criterion maps to T42b only, since step 8 runs in T42b.
