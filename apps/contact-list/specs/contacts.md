# Contact List Contacts Test Plan

## Application Overview

https://thinking-tester-contact-list.herokuapp.com (Contact List
`/contactList`, Add Contact `/addContact`, Contact Details `/contactDetails`,
Edit Contact `/editContact`). UI only. Every test starts with its own
throwaway account, signed up through the UI and logged in (fixture
`loggedIn`); scenarios that need an existing contact add it through the UI
first (fixture `savedContact`). Teardown deletes the account's contacts and
logs out through the UI. Fresh browser state assumed. Ids are used as
locators (no data-testid); Add/Edit inputs also have labels. Edit Contact and
Contact Details fill their fields asynchronously after load.

Test contact (all fields): Ann Lee, 1990-05-10, ann.lee@example.com,
8005551234, 1 Main St, Apt 2, Austin, TX, 78701, USA.

## Test Scenarios

### 2. Contacts

**Seed:** `apps/contact-list/tests/seed.spec.ts`

#### 2.1. Add a contact with every field

**File:** `apps/contact-list/tests/ui/contacts-add-all-fields.spec.ts`

**Steps:**
  1. Logged in, on `/contactList`, click "Add a New Contact" (#add-contact)
    - expect: URL `/addContact`; heading "Add Contact"
  2. Fill all 11 fields with the test contact and click #submit
    - expect: URL `/contactList`; one row: "Ann Lee", "1990-05-10", "ann.lee@example.com", "8005551234", "1 Main St Apt 2", "Austin TX 78701", "USA"

#### 2.2. Add a contact with only the required names

**File:** `apps/contact-list/tests/ui/contacts-add-required-only.spec.ts`

**Steps:**
  1. Logged in, open Add Contact, fill only #firstName "Solo" and #lastName "Name", click #submit
    - expect: URL `/contactList`; a row "Solo Name" with empty Birthdate, Email, Phone and Country cells

#### 2.3. Add a contact without first and last name

**File:** `apps/contact-list/tests/ui/contacts-add-missing-names.spec.ts`

**Steps:**
  1. Logged in, open Add Contact, fill only #email "x@example.com", click #submit
    - expect: #error shows "Contact validation failed: firstName: Path `firstName` is required., lastName: Path `lastName` is required."; URL stays `/addContact`

#### 2.4. Add a contact with invalid birthdate, email and phone

**File:** `apps/contact-list/tests/ui/contacts-add-invalid-values.spec.ts`

**Steps:**
  1. Logged in, open Add Contact, fill names, #birthdate "1990-13-45", #email "bad", #phone "abc"; click #submit
    - expect: #error contains "Birthdate is invalid", "Email is invalid" and "Phone number is invalid"; URL stays `/addContact`
  2. Click #cancel
    - expect: the contact list has no contact rows

#### 2.5. Cancel adding a contact

**File:** `apps/contact-list/tests/ui/contacts-add-cancel.spec.ts`

**Steps:**
  1. Logged in, open Add Contact, fill names "Never Saved", click #cancel
    - expect: URL `/contactList`; no "Never Saved" row

#### 2.6. View a contact's details

**File:** `apps/contact-list/tests/ui/contacts-view-details.spec.ts`

**Steps:**
  1. With the saved test contact, click its row on the contact list
    - expect: URL `/contactDetails`; heading "Contact Details"; every span shows the saved value (#firstName "Ann" ... #country "USA")
  2. Click "Return to Contact List" (#return)
    - expect: URL `/contactList`; the "Ann Lee" row is still there

#### 2.7. Edit a contact

**File:** `apps/contact-list/tests/ui/contacts-edit.spec.ts`

**Steps:**
  1. With the saved test contact, open its details and click "Edit Contact" (#edit-contact)
    - expect: URL `/editContact`; heading "Edit Contact"; inputs pre-filled (#firstName "Ann", #city "Austin")
  2. Change #firstName to "Anna", #city to "Dallas", clear #phone; click #submit
    - expect: URL `/contactDetails`; #firstName "Anna", #city "Dallas", #phone empty; other fields unchanged
  3. Click #return
    - expect: the list shows "Anna Lee" and "Dallas TX 78701"; no "Ann Lee"

#### 2.8. Edit a contact with an invalid email

**File:** `apps/contact-list/tests/ui/contacts-edit-invalid-email.spec.ts`

**Steps:**
  1. With the saved test contact, open Edit Contact, set #email "bad", click #submit
    - expect: #error shows "Validation failed: email: Email is invalid"; URL stays `/editContact`
  2. Click #cancel
    - expect: URL `/contactDetails`; #email still "ann.lee@example.com"

#### 2.9. Cancel editing a contact

**File:** `apps/contact-list/tests/ui/contacts-edit-cancel.spec.ts`

**Steps:**
  1. With the saved test contact, open Edit Contact, change #lastName to "Changed", click #cancel
    - expect: URL `/contactDetails`; #lastName still "Lee"

#### 2.10. Delete a contact

**File:** `apps/contact-list/tests/ui/contacts-delete.spec.ts`

**Steps:**
  1. With the saved test contact, open its details and click "Delete Contact" (#delete)
    - expect: a confirm dialog "Are you sure you want to delete this contact?"
  2. Accept the dialog
    - expect: URL `/contactList`; no "Ann Lee" row

#### 2.11. Keep a contact when deletion is dismissed

**File:** `apps/contact-list/tests/ui/contacts-delete-dismiss.spec.ts`

**Steps:**
  1. With the saved test contact, open its details, click #delete and dismiss the dialog
    - expect: URL stays `/contactDetails`; #firstName still "Ann"
  2. Click #return
    - expect: the "Ann Lee" row is still listed

#### 2.12. Adding a contact while logged out tells the user to log in

**File:** `apps/contact-list/tests/ui/contacts-add-logged-out-bug.spec.ts`

**Steps:**
  1. In a fresh browser (no account), open `/addContact`, fill names "No Auth", click #submit
    - expect: #error has a meaningful message (not "undefined"), or the login page is shown
    - known bug (2026-11-24): #error shows "undefined"

#### 2.13. Contact Details page has a page title

**File:** `apps/contact-list/tests/ui/contacts-details-title-bug.spec.ts`

**Steps:**
  1. With the saved test contact, open its details
    - expect: the browser tab title is not empty
    - known bug (2026-11-24): `/contactDetails` has an empty `<title>`
