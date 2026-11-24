---
app: contact-list
description: contact-list (https://thinking-tester-contact-list.herokuapp.com) rules, approvals, quirks and possible bugs
updated: 2026-11-24
---

# contact-list memory

## Rules and approvals
- **Throwaway accounts approved** (2026-11-24): tests may sign up accounts
  (unique `@example.com` email per test, timestamp based) and create, edit and
  delete contacts freely. No stored credentials, so no credential defaults.
- **Each test must delete its own user account at the end** (user's rule,
  2026-11-24), even on failure where feasible. **Conflict:** the UI has no
  delete-account control, and the user also ruled **UI only, no API calls**.
  The fixture deletes the test's contacts and logs out through the UI;
  account deletion is left undone pending the user's answer (asked
  2026-11-24). Update this line when they decide.
- **UI only** (2026-11-24): setup and cleanup through the browser; no API
  calls, no API tests.
- **No security probing** (2026-11-24).

## Quirks and possible bugs
- No data-testid; use ids / labels. Edit form fills asynchronously: wait for
  values before typing. Errors are raw server text in `#error`.
- Page objects must wait for `load` before clicking (late scripts = native
  submit) and answer the delete `confirm()` from a listener set before the click.
- Setup/cleanup fixtures have their own timeouts (UI journeys on a slow dyno).
- 3 known bugs have `test.fail()` tests (`*-bug.spec.ts`): no redirect for
  logged-out `/contactList`, logged-out add shows "undefined", empty
  `/contactDetails` title. Full list in observations.md.
- Throwaway accounts pile up (no UI delete): ~60 `qa.contactlist.*@example.com`
  plus one `qa.explore.*@example.com` left on 2026-11-24.

## Docs
- Journey map: `apps/contact-list/docs/journey-map.md`
- Observations (bugs found): `apps/contact-list/docs/observations.md`
- Plans: `apps/contact-list/specs/`
