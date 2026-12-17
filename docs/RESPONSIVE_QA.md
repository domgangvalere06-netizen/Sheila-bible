# Selah responsive manual QA

Status: checklist prepared; real-device visual testing still needs to be completed.

## Viewports

Test the deployed preview or local development server at these viewport widths:

- 320 px: narrow Android phone
- 360–375 px: common Android/iPhone widths
- 390–430 px: larger phones
- 768 px: tablet portrait
- 1024 px: tablet landscape / small laptop
- 1280 px and above: desktop

## Shared checks

- [ ] No horizontal page overflow at any viewport.
- [ ] Header controls wrap cleanly; EN/FR, My Study, mode and Bible translation remain reachable.
- [ ] Language selection remains selected after refresh.
- [ ] Keyboard focus is visible and controls have meaningful accessible labels.
- [ ] Text remains readable at 200% browser zoom.
- [ ] Long verse references, reflections and notes wrap without covering controls.
- [ ] Fixed composer does not cover the last visible content; page can scroll to the bottom.
- [ ] Browser back/refresh does not unexpectedly erase local study progress.

## Home and Daily Selah

- [ ] Daily devotional title, Scripture card, reflection and prayer fit on narrow screens.
- [ ] Scripture text loads for English (KJV/BSB) and French (LSG).
- [ ] Switching interface language changes the devotional content without changing the selected Bible translation unexpectedly.
- [ ] Suggestion chips wrap and remain tappable.
- [ ] Microphone, text entry and send controls remain usable on mobile.

## Personal study

- [ ] My Study opens and returns to the home screen.
- [ ] Library tabs wrap on narrow screens.
- [ ] Bookmarks, highlights and notes remain readable and editable.
- [ ] Reading-plan progress is visible and can be toggled.
- [ ] Local-storage limitations are clearly disclosed.

## Desktop

- [ ] Content remains comfortably readable at wide widths and does not stretch edge-to-edge.
- [ ] Header remains aligned and all controls fit without overlap.
- [ ] Hover and keyboard focus states are visible.
- [ ] Scripture and teaching cards retain consistent spacing.

## Browser matrix

At minimum, test current Chrome on Android and desktop Chrome. Also test Safari on iPhone/macOS and Firefox desktop where available. Record device, browser version, viewport, result and screenshot for each issue.

## Release gate

Do not mark mobile/desktop testing complete until the checklist has been run against a live preview on real devices. CI typecheck and production build are necessary but do not replace visual or interaction testing.
