# Contact List Accounts Test Plan

## Application Overview

https://thinking-tester-contact-list.herokuapp.com (Login at `/`, Add User at
`/addUser`, Logout, Page Not Found). UI only. No stored credentials: every
test uses its own throwaway account with a unique `@example.com` email. A test
that needs an existing account gets one signed up through the UI in setup
(fixture `account`, in a separate browser context that logs out afterwards).
Teardown logs in through the UI, deletes the account's contacts and logs out
(fixture `newUser`); the UI has no way to delete the account itself (see
observations.md). Fresh browser state assumed. No data-testid: ids are used.

## Test Scenarios

### 1. Accounts

**Seed:** `apps/contact-list/tests/seed.spec.ts`

#### 1.1. Sign up a new user

**File:** `apps/contact-list/tests/ui/accounts-sign-up.spec.ts`

**Steps:**
  1. Open `/` and click "Sign up" (#signup)
    - expect: URL is `/addUser`; heading "Add User"; text "Sign up to begin adding your contacts!"
  2. Fill #firstName, #lastName, a new #email and a 7+ character #password; click #submit
    - expect: URL is `/contactList`; heading "Contact List"; button "Add a New Contact" visible
    - expect: the contact table shows only its header row (no contacts)

#### 1.2. Sign up with all fields empty

**File:** `apps/contact-list/tests/ui/accounts-sign-up-empty.spec.ts`

**Steps:**
  1. Open `/addUser` and click #submit without filling anything
    - expect: #error contains "User validation failed", "Path `firstName` is required.", "Path `lastName` is required.", "Email is invalid" and "Path `password` is required."
    - expect: URL stays `/addUser`

#### 1.3. Sign up with a password shorter than 7 characters

**File:** `apps/contact-list/tests/ui/accounts-sign-up-short-password.spec.ts`

**Steps:**
  1. Open `/addUser`, fill names and a new email, password "abc12"; click #submit
    - expect: #error contains "is shorter than the minimum allowed length (7)"; URL stays `/addUser`

#### 1.4. Sign up with an email already in use

**File:** `apps/contact-list/tests/ui/accounts-sign-up-existing-email.spec.ts`

**Steps:**
  1. With an existing account, open `/addUser` and sign up again with the same email
    - expect: #error shows "Email address is already in use"; URL stays `/addUser`

#### 1.5. Cancel sign up returns to login

**File:** `apps/contact-list/tests/ui/accounts-sign-up-cancel.spec.ts`

**Steps:**
  1. Open `/addUser`, type a first name, click #cancel
    - expect: URL is `/login`; heading "Contact List App"; the login form (#email, #password) is visible

#### 1.6. Log in with correct email and password

**File:** `apps/contact-list/tests/ui/accounts-login-correct.spec.ts`

**Steps:**
  1. With an existing, logged-out account, open `/`
    - expect: heading "Contact List App"; text "Log In:"
  2. Fill #email and #password with the account's values and click #submit
    - expect: URL is `/contactList`; heading "Contact List"

#### 1.7. Log in with a wrong password

**File:** `apps/contact-list/tests/ui/accounts-login-wrong-password.spec.ts`

**Steps:**
  1. With an existing account, open `/`, fill its email and a wrong password, click #submit
    - expect: #error shows "Incorrect username or password"; URL stays `/`

#### 1.8. Log out

**File:** `apps/contact-list/tests/ui/accounts-logout.spec.ts`

**Steps:**
  1. Log in and add a contact "Logout Check"
    - expect: the contact list shows "Logout Check"
  2. Click "Logout" (#logout)
    - expect: URL is `/`; the login form is visible
  3. Open `/contactList`
    - expect: no contact table and no "Logout Check" row (session ended)

#### 1.9. Logged-out visitor opening the contact list is sent to login

**File:** `apps/contact-list/tests/ui/accounts-protected-page-redirect-bug.spec.ts`

**Steps:**
  1. In a fresh browser, open `/contactList`
    - expect: the login page (`/` or `/login`) is shown
    - known bug (2026-11-24): the empty Contact List page with a Logout button is shown instead

#### 1.10. Unknown page shows Page Not Found

**File:** `apps/contact-list/tests/ui/accounts-page-not-found.spec.ts`

**Steps:**
  1. Open `/no-such-page`
    - expect: page title "404"; heading "Page Not Found"
