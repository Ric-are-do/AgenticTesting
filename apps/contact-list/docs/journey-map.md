---
app: contact-list
area: journey-map
title: Contact List journey map
description: How the Thinking Tester Contact List app's pages connect, routes, page types, locators and exits
updated: 2026-11-24
---

# Contact List: how the site fits together

Explored 2026-11-24. Base URL: https://thinking-tester-contact-list.herokuapp.com.
No version shown; footer "Created by Kristin Jackvony, Copyright 2021". A
small Node/Express + MongoDB demo built for testing practice ("The database
will be purged as needed"). Public pages were mapped read-only; the
logged-in pages were seen with one throwaway account (approved by the user
for this app), which added, edited and deleted its own contacts.

## Overview

```mermaid
flowchart TD
    L["Login<br/>/ (also /login)"] -->|Sign up| U["Add User<br/>/addUser"]
    U -->|Cancel| L
    U -->|Submit OK| CL["Contact List<br/>/contactList"]
    L -->|Submit OK| CL
    L ==>|external| PM["API docs<br/>documenter.getpostman.com"]
    CL -->|Add a New Contact| AC["Add Contact<br/>/addContact"]
    AC -->|Submit OK / Cancel| CL
    CL -->|click a row| CD["Contact Details<br/>/contactDetails"]
    CD -->|Edit Contact| EC["Edit Contact<br/>/editContact"]
    EC -->|Submit OK / Cancel| CD
    CD -->|Delete Contact + confirm| CL
    CD -->|Return to Contact List| CL
    CL & AC & CD & EC -->|Logout| LO["/logout"] --> L
    X["Any other path"] --> NF["Page Not Found<br/>(title 404)"]
```

## How you move around

- No menu. Navigation is by buttons; every logged-in page has a header with
  its `h1` and a **Logout** button (`#logout`, `onclick="location.href='/logout'"`).
  `/logout` ends the session server-side (POST `/users/logout`) and redirects to `/`.
- Session: a `token` cookie set at signup or login. Pages read it in JS and
  call the REST API (`/contacts`, `/users/...`) with fetch.
- **Logged-out visitors are not redirected**: `/contactList`, `/addContact`,
  `/contactDetails`, `/editContact` render their empty shell; the API answers 401.
- Contact Details / Edit Contact know the contact through `localStorage.id`,
  set when a list row is clicked. They have no id in the URL.
- No UI anywhere to delete the user account (the API has `DELETE /users/me`).

## Pages

```
Page              route            type    title           locators (no data-testid; ids everywhere)
├── Login         / and /login     form    Contact List App  #email #password #submit, #signup "Sign up", #error, link "here" (API docs)
├── Add User      /addUser         form    Add User          #firstName #lastName #email #password, #submit #cancel, #error
├── Contact List  /contactList     list    My Contacts       #add-contact, table.contactTable#myTable, tr.contactTableBodyRow (one per contact)
│   ├── Add Contact     /addContact      form    Add Contact   11 inputs (below), #submit #cancel, #error
│   └── Contact Details /contactDetails  detail  (empty)       11 spans (same ids), #edit-contact #delete #return
│       └── Edit Contact /editContact    form    (empty)       11 inputs (same ids), #submit #cancel, #error
├── Page Not Found  any other path   static  404             h1 "Page Not Found", Logout button
└── Exit to API docs ───► documenter.getpostman.com (same tab, external)
```

Contact fields (ids, labels): `firstName` "* First Name:", `lastName`
"* Last Name:", `birthdate` "Date of Birth:" (yyyy-MM-dd), `email` "Email:",
`phone` "Phone:", `street1` "Street Address 1:", `street2` "Street Address 2:",
`city` "City:", `stateProvince` "State or Province:", `postalCode`
"Postal Code:", `country` "Country:". On Add/Edit the inputs have labels
(`getByLabel` works); on Add User / Login only placeholders.

Contact table columns: Name ("first last"), Birthdate, Email, Phone, Address
("street1 street2"), "City, State/Province, Postal Code" ("city state postal"),
Country. A hidden first cell holds the contact id. The whole row is clickable.

## Messages (shown in `#error`, raw server validation text)

| Where | Input | Message |
|------|------|---------|
| Add User | all empty | `User validation failed: firstName: Path \`firstName\` is required., lastName: ..., email: Email is invalid, password: Path \`password\` is required.` |
| Add User | password < 7 | `... password: Path \`password\` (\`<value>\`) is shorter than the minimum allowed length (7).` |
| Add User | email taken | `Email address is already in use` |
| Login | empty or wrong | `Incorrect username or password` |
| Add Contact | no names | `Contact validation failed: firstName: Path \`firstName\` is required., lastName: Path \`lastName\` is required.` |
| Add Contact | bad values | `birthdate: Birthdate is invalid`, `email: Email is invalid`, `phone: Phone number is invalid`, postal code > 10 chars |
| Edit Contact | bad email | `Validation failed: email: Email is invalid` |
| Add Contact | logged out | `undefined` (bug) |

Delete Contact opens a `confirm()`: "Are you sure you want to delete this contact?".

## Not reached

- Deleting the user account: no UI for it (API only).

## Counts at a glance

| Node | Pages | Opens how |
|------|-------|-----------|
| Public | 2 (Login, Add User) | URL |
| Logged in | 4 (List, Add, Details, Edit) | after signup/login |
| Other | 404 page, external API docs | any path / link "here" |
