---
app: contact-list
area: observations
title: Contact List observations
description: Possible bugs, quirks and inconsistencies seen while mapping and testing the Contact List app
updated: 2026-11-24
---

## Possible bugs or risks
1. **No way to delete your account in the UI.** Only the API has
   `DELETE /users/me`. UI-only tests cannot remove the accounts they create.
2. **Logged-out pages are not protected in the UI.** Opening `/contactList`,
   `/addContact`, `/contactDetails` or `/editContact` without a session shows
   the page shell (Logout button, forms) with no redirect to login; the
   contact list is just silently empty.
3. **Adding a contact while logged out shows the error "undefined"** (the
   API's 401 body has no `message`). Should say to log in.
4. **`/contactDetails` and `/editContact` have an empty `<title>`.** Other
   pages have one ("My Contacts", "Add Contact").
5. **Raw server validation text is shown to users**, e.g.
   ``User validation failed: firstName: Path `firstName` is required.``, and the
   short-password message echoes the password typed.
6. Login error says "Incorrect username or password" although the field is
   Email (cosmetic).

## Quirks that matter for tests
- No `data-testid`; every control has an `id`. Add/Edit contact inputs have
  labels; Login and Add User only placeholders.
- Each page's script sits at the end of `<body>`. A click before the `load`
  event does a native form submit (URL `/addContact?`) and reloads the empty
  form, so page objects wait for `load` in `waitUntilLoaded()`.
- Delete Contact's `confirm()` blocks the page: `click()` doesn't return
  until the dialog is answered, so answer it from a `page.once('dialog')`
  listener set up before the click (never await the dialog after the click).
- No client-side validation (`required` not set): every check is a server
  round trip that fills `#error` a moment later.
- Edit Contact fills its inputs **after** an async fetch. Wait for a field to
  hold its value before typing, or the fetch overwrites what you typed.
  Contact Details spans are filled the same way.
- The table rows are appended to `<table>`, not `<tbody>` (there is an empty
  rowgroup). `getByRole('row')` still works; header row is a row too.
- Clicking a contact row stores its id in `localStorage` and opens
  `/contactDetails` (no id in the URL), so details pages can't be deep-linked.
- After logout the `token` cookie stays in the browser but is invalid
  server-side.
- `/` and `/login` are both the login page; a logged-in visitor at `/` sees
  the login form (no redirect).
- Heroku free dyno: the first request after idle can take several seconds.

## Not checked
- Security behaviour (user's rule: no security probing).
- The API itself (UI-only scope).
