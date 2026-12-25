# Personal Finance Tracker – Test Case Documentation

## 1. Overview

The project has 96 automated tests (Django `TestCase`, in `expenses/tests/`) and 15 manual tests covering application behavior and responsive layouts.

**Automated test run**

| Item | Value |
|---|---|
| Command | `python manage.py test` |
| Result | `Ran 96 tests` – `OK` (96 passed, 0 failed, 0 skipped) |
| Date of run | 2026-12-24 |

All automated tests passed in this run, so every automated test below has the status **Pass**. The tests use a temporary database, so they do not touch `db.sqlite3`.

**How to read the tables**

- **Automated test** gives the class and method name, so the test can be found in the file named in the section heading (for example `LoginTests.test_login_with_wrong_password_shows_form_error`).
- **Preconditions** say whether the user is logged in. "Logged in as student" means the test logs in as `student` (password `testpass123`) before the request. "Not logged in" means the test sends the request without logging in.
- **Actual result:** for automated tests, *Matches expected* means all checks (assertions) in the test passed in the run above.
- **Status:** `Pass`, `Fail`, or `Not Run`. Manual statuses reflect the completed checks recorded in Section 10.

---

## 2. Authentication (`test_auth.py`)

| ID | Feature | Automated test | Objective | Preconditions | Test data / input | Steps | Expected result | Actual result | Status |
|---|---|---|---|---|---|---|---|---|---|
| AUTH-01 | Login | `LoginTests.test_login_uses_built_in_view_and_redirects_to_dashboard` | Log in with username | User `student` exists; not logged in | `student` / `testpass123` | POST the login form | Redirect to Dashboard | Matches expected | Pass |
| AUTH-02 | Login | `LoginTests.test_login_with_email_redirects_to_dashboard` | Log in with e-mail instead of username | User `student` (e-mail `student@example.com`) exists; not logged in | `student@example.com` / `testpass123` | POST the login form | Redirect to Dashboard | Matches expected | Pass |
| AUTH-03 | Login | `LoginTests.test_login_with_wrong_password_shows_form_error` | Reject a wrong password | User exists; not logged in | `student` / `wrong-password` | POST the login form | Login page shown again with a form error; no session | Matches expected | Pass |
| AUTH-04 | Login | `LoginTests.test_login_with_unknown_user_is_rejected` | Reject an unknown user | No user `nobody`; not logged in | `nobody` / `testpass123` | POST the login form | Login page shown again; no session | Matches expected | Pass |
| AUTH-05 | Logout | `LoginTests.test_logout_redirects_to_login_page` | Logout ends the session | Logged in as student | – | POST to the logout URL | Redirect to Login; session removed | Matches expected | Pass |
| AUTH-06 | Access control | `AccessControlTests.test_protected_pages_redirect_anonymous_users_to_login` | Private pages need a login | Not logged in | Dashboard, transactions, add transaction, categories, add category, profile, notifications | GET each URL | Redirect to `/login/?next=<url>` for all 7 pages | Matches expected | Pass |
| AUTH-07 | Home | `AccessControlTests.test_home_shows_landing_page_to_anonymous_users` | Visitors see the landing page | Not logged in | – | GET `/` | HTTP 200 | Matches expected | Pass |
| AUTH-08 | Home | `AccessControlTests.test_home_redirects_logged_in_user_to_dashboard` | Logged-in user skips the landing page | Logged in as student | – | GET `/` | Redirect to Dashboard | Matches expected | Pass |
| AUTH-09 | Registration | `RegistrationTests.test_register_page_creates_user_and_redirects_to_login` | Register a new account | Not logged in; user `newstudent` does not exist | `newstudent`, `newstudent@example.com`, password `testpass12345` twice | POST the register form | User created with the e-mail; redirect to Login | Matches expected | Pass |
| AUTH-10 | Registration | `RegistrationTests.test_register_page_shows_error_message_for_invalid_data` | Show an error message when registration data is invalid | Not logged in; user `existinguser` (`existing@example.com`) already exists | Same username and e-mail as the existing user, and two different passwords | POST the register form | Register page shown again (HTTP 200) with the message "Please correct the registration errors below." | Matches expected | Pass |
| AUTH-11 | Registration | `RegistrationTests.test_register_does_not_create_user_when_invalid` | Invalid data creates no user | Not logged in | `baduser`, two different passwords | POST the register form | No user `baduser` in the database | Matches expected | Pass |
| AUTH-12 | Registration | `RegistrationTests.test_register_redirects_logged_in_user_to_dashboard` | Logged-in user cannot open Register | Logged in as student | – | GET the register page | Redirect to Dashboard | Matches expected | Pass |
| AUTH-13 | Delete account | `DeleteAccountViewTests.test_delete_account_removes_profile_and_user_then_redirects` | Delete the account and its profile | Logged in as student; profile exists | – | POST to the delete-account URL | User and profile deleted; redirect to Login | Matches expected | Pass |
| AUTH-14 | Delete account | `DeleteAccountViewTests.test_delete_account_routes_render_and_submit` | Both delete-account URLs work | Logged in as student; profile exists | – | GET the delete-account page, then POST to the confirm URL | HTTP 200, then redirect to Login | Matches expected | Pass |
| AUTH-15 | Delete account | `DeleteAccountViewTests.test_get_request_does_not_delete_account` | A GET request does not delete the account | Logged in as student | – | GET the delete-account page | User still exists | Matches expected | Pass |
| AUTH-16 | Login | `LoginTests.test_exact_username_wins_over_another_users_email` | Prefer an exact username when it matches another user's e-mail | User `student@example.com` exists as a username; another user has that e-mail | Username `student@example.com`; exact-username user's password | POST the login form | Redirect to Dashboard; the exact-username user is authenticated | Matches expected | Pass |
| AUTH-17 | Login | `LoginTests.test_duplicate_email_lookup_is_rejected_when_ambiguous` | Reject an e-mail that matches multiple users | Two users have the same e-mail, differing only by case | `shared@example.com` and one matching user's password | POST the login form | Login page shown again; no session | Matches expected | Pass |
| AUTH-18 | Navigation | `AccessControlTests.test_logged_out_navigation_shows_login_and_register_only` | Show only Login and Register when logged out | Not logged in | – | GET the landing page | Login and Register are shown; private links are absent | Matches expected | Pass |
| AUTH-19 | Password change | `AccessControlTests.test_password_change_success_requires_login` | Protect the password-change success page | Not logged in | – | GET the success URL | Redirect to Login with the success URL as `next` | Matches expected | Pass |

## 3. Profile (`test_profile.py`)

All tests: logged in as student.

| ID | Feature | Automated test | Objective | Preconditions | Test data / input | Steps | Expected result | Actual result | Status |
|---|---|---|---|---|---|---|---|---|---|
| PROF-01 | Profile | `UserProfileViewTests.test_profile_view_creates_profile_if_missing` | Profile is created on first visit | Logged in as student; no profile yet | – | GET the profile page | HTTP 200; profile row created | Matches expected | Pass |
| PROF-02 | Profile | `UserProfileViewTests.test_profile_view_updates_phone_number_and_redirects` | Update the phone number | Logged in as student | `1234567890` | POST the profile form | Redirect to Profile; number saved | Matches expected | Pass |
| PROF-03 | Profile | `UserProfileViewTests.test_profile_view_shows_success_message_after_update` | Show a success message after saving | Logged in as student | `1234567890` | POST the profile form | Message "Profile updated successfully." (success) | Matches expected | Pass |
| PROF-04 | Profile | `UserProfileViewTests.test_profile_view_shows_error_message_for_empty_phone_number` | Reject an empty phone number | Logged in as student | Empty phone number | POST the profile form | HTTP 200; message "Please correct the profile errors below." | Matches expected | Pass |

## 4. Categories (`test_categories.py`)

All tests: logged in as student (done in `setUp`).

| ID | Feature | Automated test | Objective | Preconditions | Test data / input | Steps | Expected result | Actual result | Status |
|---|---|---|---|---|---|---|---|---|---|
| CAT-01 | Category | `CategoryTests.test_add_category_creates_category_for_logged_in_user` | Add a category | Logged in as student | `Food` | POST the add-category form | Category saved for the user; redirect | Matches expected | Pass |
| CAT-02 | Category | `CategoryTests.test_add_category_creates_notification` | A notification is created | Logged in as student | `Food` | POST the add-category form | Notification "New category added" exists | Matches expected | Pass |
| CAT-03 | Category | `CategoryTests.test_duplicate_category_name_is_rejected_case_insensitively` | Reject a duplicate name (ignoring case) | Logged in as student; category `Food` exists | `food` | POST the add-category form | HTTP 200; error on `name`; still only 1 category | Matches expected | Pass |
| CAT-04 | Category | `CategoryTests.test_same_category_name_is_allowed_for_different_users` | Another user may use the same name | Logged in as student; a different user already has `Food` | `Food` | POST the add-category form | Category created for the current user | Matches expected | Pass |
| CAT-05 | Category | `CategoryTests.test_empty_category_name_is_rejected` | Reject an empty name | Logged in as student | Empty name | POST the add-category form | HTTP 200; error on `name`; nothing saved | Matches expected | Pass |
| CAT-06 | Category | `CategoryTests.test_category_list_shows_only_own_categories` | List shows only own categories | Logged in as student; own category `Food`, other user's `Secret` | – | GET the category list | `Food` shown, `Secret` not shown | Matches expected | Pass |
| CAT-07 | Category | `CategoryTests.test_database_rejects_case_only_duplicate_category_names` | Database rejects a case-only duplicate for the same user | Logged in as student; category `Food` exists | Category `food` | Attempt to create the category inside a transaction | Database raises `IntegrityError` | Matches expected | Pass |
| CAT-08 | Category (AJAX) | `CategoryTests.test_ajax_add_category_returns_json_and_creates_notification` | Add a category from an AJAX request | Logged in as student | `Travel` | POST the add-category URL with the AJAX header | HTTP 200; JSON contains the new category id and name; notification is created | Matches expected | Pass |
| CAT-09 | Category (AJAX) | `CategoryTests.test_ajax_duplicate_category_name_returns_400` | Reject a duplicate name in an AJAX request | Logged in as student; category `Food` exists | `food` | POST the add-category URL with the AJAX header | HTTP 400; name error returned; category count unchanged | Matches expected | Pass |
| CAT-10 | Category (AJAX) | `CategoryTests.test_ajax_empty_category_name_returns_400` | Reject an empty name in an AJAX request | Logged in as student | Empty name | POST the add-category URL with the AJAX header | HTTP 400; name error returned; no category saved | Matches expected | Pass |

## 5. Transactions (`test_transactions.py`)

Valid data used in the add tests unless stated otherwise: title `Lunch`, amount `12.50`, type `expense`, category `Food` (own category), date `2026-03-10`.

| ID | Feature | Automated test | Objective | Preconditions | Test data / input | Steps | Expected result | Actual result | Status |
|---|---|---|---|---|---|---|---|---|---|
| TRX-01 | Add transaction | `AddTransactionTests.test_add_transaction_creates_record_and_redirects` | Create a valid transaction | Logged in as student; category `Food` exists | Valid data | POST the add form | Saved with the correct user, amount and type; redirect to the list | Matches expected | Pass |
| TRX-02 | Add transaction | `AddTransactionTests.test_add_transaction_creates_notification` | A notification is created | Logged in as student; category `Food` exists | Valid data | POST the add form | Notification linked to the new transaction | Matches expected | Pass |
| TRX-03 | Add transaction | `AddTransactionTests.test_add_transaction_rejects_zero_amount` | Reject amount 0 | Logged in as student; category `Food` exists | Amount `0` | POST the add form | HTTP 200; error on `amount`; nothing saved | Matches expected | Pass |
| TRX-04 | Add transaction | `AddTransactionTests.test_add_transaction_rejects_negative_amount` | Reject a negative amount | Logged in as student; category `Food` exists | Amount `-5.00` | POST the add form | HTTP 200; error on `amount`; nothing saved | Matches expected | Pass |
| TRX-05 | Add transaction | `AddTransactionTests.test_add_transaction_rejects_non_numeric_amount` | Reject a non-numeric amount | Logged in as student; category `Food` exists | Amount `abc` | POST the add form | HTTP 200; error on `amount`; nothing saved | Matches expected | Pass |
| TRX-06 | Add transaction | `AddTransactionTests.test_add_transaction_requires_category` | Category is required | Logged in as student; category `Food` exists | Category empty | POST the add form | HTTP 200; error on `category`; nothing saved | Matches expected | Pass |
| TRX-07 | Add transaction | `AddTransactionTests.test_add_transaction_requires_title_and_date` | Title and date are required | Logged in as student; category `Food` exists | Title and date empty | POST the add form | Errors on `title` and `date` | Matches expected | Pass |
| TRX-08 | Add transaction | `AddTransactionTests.test_add_transaction_without_categories_asks_user_to_add_one` | User without categories is told to add one first | Logged in as student; no categories | – | GET the add page | No form; message "Please add a category first before creating a transaction." | Matches expected | Pass |
| TRX-09 | List | `TransactionListTests.test_transaction_list_is_paginated_by_ten` | 10 transactions per page | Logged in as student; 12 transactions | – | GET page 1 and page 2 | 10 items on page 1, 2 on page 2 | Matches expected | Pass |
| TRX-10 | List | `TransactionListTests.test_transaction_list_orders_newest_first` | Newest transaction first | Logged in as student; transactions dated day 1, 3 and 2 | – | GET the list | Order: Day 3, Day 2, Day 1 | Matches expected | Pass |
| TRX-11 | Edit | `EditTransactionTests.test_edit_transaction_prefills_existing_data` | Edit form shows the saved data | Logged in as student; own transaction `Groceries` | – | GET the edit page | Title and description are shown | Matches expected | Pass |
| TRX-12 | Edit (URL routing) | `EditTransactionTests.test_edit_transaction_url_uses_plural_transactions_path` | Check that the edit URL routes to the edit view; this test does not edit a transaction | Not logged in (no login needed); transaction exists | Route name `expenses:edit_transaction` with the transaction id | Reverse the URL and resolve it | URL is `/transactions/edit/<id>/` and resolves to the `edit_transaction` view | Matches expected | Pass |
| TRX-13 | Edit | `EditTransactionTests.test_edit_transaction_updates_and_redirects` | Update a transaction | Logged in as student; own transaction `Groceries` | Title `Updated Groceries`, amount `30.00` | POST the edit form | New values saved; redirect to the list | Matches expected | Pass |
| TRX-14 | Edit | `EditTransactionTests.test_edit_transaction_rejects_invalid_amount_and_keeps_data` | Invalid amount does not change the data | Logged in as student; own transaction with amount `25.50` | Amount `-1` | POST the edit form | HTTP 200; error on `amount`; amount still `25.50` | Matches expected | Pass |
| TRX-15 | Delete | `DeleteTransactionTests.test_delete_transaction_removes_item_and_redirects` | Delete own transaction | Logged in as student; own transaction | – | POST to the delete URL | Transaction removed; redirect to the list | Matches expected | Pass |
| TRX-16 | Delete | `DeleteTransactionTests.test_delete_transaction_rejects_get_requests` | Delete does not work with GET | Logged in as student; own transaction | – | GET the delete URL | HTTP 405; transaction still exists | Matches expected | Pass |
| TRX-17 | Delete | `DeleteTransactionTests.test_transaction_list_shows_delete_link` | Transaction list contains the delete URL of the transaction | Logged in; own transaction | – | GET the list | The delete URL of the transaction appears in the page | Matches expected | Pass |
| TRX-18 | Delete | `DeleteTransactionTests.test_delete_non_existing_transaction_shows_error_and_redirects` | Deleting a missing id is handled | Logged in as student | Id `9999` | POST to the delete URL | Error message "Transaction not found."; redirect to the list | Matches expected | Pass |
| TRX-19 | Add transaction | `AddTransactionTests.test_add_transaction_uses_native_date_input` | Use the browser's native date input | Logged in as student; category `Food` exists | – | GET the add form | Form contains `type="date"` and no custom "Open calendar" button | Matches expected | Pass |
| TRX-20 | Add transaction | `AddTransactionTests.test_database_rejects_zero_or_negative_transaction_amounts` | Database rejects non-positive transaction amounts | Logged in as student; category `Food` exists | Amounts `0.00` and `-5.00` | Attempt to create each transaction inside a transaction | Database raises `IntegrityError` for each amount | Matches expected | Pass |
| TRX-21 | Delete (AJAX) | `DeleteTransactionTests.test_ajax_delete_transaction_returns_json_and_removes_item` | Delete a transaction through AJAX | Logged in as student; own transaction exists | Transaction id | POST the delete URL with the AJAX header | HTTP 200; JSON reports success; transaction is removed | Matches expected | Pass |
| TRX-22 | Delete (AJAX) | `DeleteTransactionTests.test_ajax_delete_of_another_users_transaction_returns_404` | Keep another user's transaction protected | Logged in as student; another user's transaction exists | Other user's transaction id | POST the delete URL with the AJAX header | HTTP 404; transaction remains | Matches expected | Pass |
| TRX-23 | Delete (AJAX) | `DeleteTransactionTests.test_ajax_delete_without_csrf_token_returns_403` | Require a CSRF token for AJAX deletion | Logged in as student; own transaction exists; CSRF checks enabled | No CSRF token | POST the delete URL with the AJAX header | HTTP 403; transaction remains | Matches expected | Pass |

## 6. Dashboard (`test_dashboard.py`)

All tests: logged in as student.

| ID | Feature | Automated test | Objective | Preconditions | Test data / input | Steps | Expected result | Actual result | Status |
|---|---|---|---|---|---|---|---|---|---|
| DASH-01 | Dashboard | `DashboardRecentTransactionsTests.test_dashboard_shows_only_latest_five_transactions` | Show only the latest 5 transactions | Logged in as student; 6 transactions on different days | – | GET the dashboard | 5 shown, newest first; the oldest is not shown | Matches expected | Pass |
| DASH-02 | Dashboard | `DashboardRecentTransactionsTests.test_dashboard_shows_profile_info_section` | Show profile information | Logged in as student; profile with phone `1234567890` | – | GET the dashboard | Username, e-mail and phone are shown | Matches expected | Pass |
| DASH-03 | Dashboard | `DashboardTotalsTests.test_dashboard_with_no_transactions_shows_zero_totals` | Totals are 0 with no data | Logged in as student; no transactions | – | GET the dashboard | Income, expenses and balance are all 0 | Matches expected | Pass |
| DASH-04 | Dashboard | `DashboardTotalsTests.test_dashboard_totals_and_balance_are_correct` | Correct income, expense and balance | Logged in as student; income 100.00 and 50.00; expenses 30.50 and 19.50 | – | GET the dashboard | Income 150.00, expenses 50.00, balance 100.00 | Matches expected | Pass |
| DASH-05 | Dashboard | `DashboardTotalsTests.test_balance_is_negative_when_expenses_exceed_income` | Balance can be negative | Logged in as student; income 10.00, expense 25.00 | – | GET the dashboard | Balance -15.00 | Matches expected | Pass |
| DASH-06 | Dashboard | `DashboardTotalsTests.test_category_expenses_are_grouped_and_exclude_income` | Expenses are grouped by category, income excluded | Logged in as student; Food 30.50 and 10.00, Travel 19.50, income 500.00 | – | GET the dashboard | Food 40.50, Travel 19.50; income not counted | Matches expected | Pass |
| DASH-07 | Dashboard | `DashboardTotalsTests.test_monthly_and_yearly_expenses_are_grouped` | Expenses are grouped by month and year | Logged in as student; expenses in Jan 2026 (10.00 + 15.00), Feb 2026 (20.00), Dec 2025 (5.00) | – | GET the dashboard | Jan 25.00, Feb 20.00; year 2026 = 45.00, year 2025 = 5.00 | Matches expected | Pass |
| DASH-08 | Dashboard | `DashboardTotalsTests.test_dashboard_formats_amounts_to_two_decimal_places` | Show dashboard amounts with two decimal places | Logged in as student; no income; expenses 10.10 and 20.20 | – | GET the dashboard | Income `0.00`, expenses `30.30`, balance `-30.30`; no `30.300` text | Matches expected | Pass |

## 7. Data isolation (`test_isolation.py`)

All tests use the same setup: user `alice` owns the category `AliceCategory`, the transaction `Alice Rent` (700.00) and one notification. User `bob` is logged in and has no access to Alice's data.

| ID | Feature | Automated test | Objective | Preconditions | Test data / input | Steps | Expected result | Actual result | Status |
|---|---|---|---|---|---|---|---|---|---|
| ISO-01 | Isolation | `UserDataIsolationTests.test_edit_page_of_other_users_transaction_returns_404` | Cannot open another user's edit page | Logged in as bob | Id of Alice's transaction | GET the edit URL | HTTP 404 | Matches expected | Pass |
| ISO-02 | Isolation | `UserDataIsolationTests.test_edit_post_to_other_users_transaction_is_rejected_and_data_unchanged` | Cannot edit another user's transaction | Logged in as bob | Title `Hacked`, amount `1.00` | POST to Alice's edit URL | HTTP 404; title and amount unchanged | Matches expected | Pass |
| ISO-03 | Isolation | `UserDataIsolationTests.test_delete_of_other_users_transaction_does_nothing` | Cannot delete another user's transaction | Logged in as bob | Id of Alice's transaction | POST to the delete URL | Transaction still exists | Matches expected | Pass |
| ISO-04 | Isolation | `UserDataIsolationTests.test_cannot_create_transaction_with_other_users_category` | Cannot use another user's category | Logged in as bob; Bob has his own category `BobCategory`; Alice has `AliceCategory` | New transaction `Sneaky` using the id of Alice's category | POST the add form | HTTP 200; error on `category`; transaction not saved | Matches expected | Pass |
| ISO-05 | Isolation | `UserDataIsolationTests.test_transaction_list_hides_other_users_transactions` | Transaction list is private | Logged in as bob | – | GET the list | `Alice Rent` is not shown | Matches expected | Pass |
| ISO-06 | Isolation | `UserDataIsolationTests.test_dashboard_totals_ignore_other_users_transactions` | Dashboard totals are private | Logged in as bob | – | GET the dashboard | Expenses and balance are 0; `Alice Rent` not shown | Matches expected | Pass |
| ISO-07 | Isolation | `UserDataIsolationTests.test_category_list_hides_other_users_categories` | Category list is private | Logged in as bob | – | GET the category list | `AliceCategory` is not shown | Matches expected | Pass |
| ISO-08 | Isolation | `UserDataIsolationTests.test_notifications_hide_other_users_notifications` | Notifications are private | Logged in as bob | – | GET the notifications page | Alice's notification text is not shown | Matches expected | Pass |

## 8. Form validation (`test_forms.py`)

These tests check the form classes directly, so no login is needed.

| ID | Feature | Automated test | Objective | Preconditions | Test data / input | Steps | Expected result | Actual result | Status |
|---|---|---|---|---|---|---|---|---|---|
| FORM-01 | RegisterForm | `RegisterFormTests.test_valid_data_is_accepted` | Valid data is accepted | No login needed | Username, e-mail, matching passwords | Validate the form | Form is valid | Matches expected | Pass |
| FORM-02 | RegisterForm | `RegisterFormTests.test_duplicate_email_is_rejected` | Reject an e-mail that is already used | Another user has the same e-mail | Same e-mail, otherwise valid data | Validate the form | Error on `email` | Matches expected | Pass |
| FORM-03 | RegisterForm | `RegisterFormTests.test_mismatched_passwords_are_rejected` | Reject different passwords | No login needed | `password1` and `password2` differ | Validate the form | Error on `password2` | Matches expected | Pass |
| FORM-04 | RegisterForm | `RegisterFormTests.test_invalid_email_is_rejected` | Reject an invalid e-mail | No login needed | `not-an-email` | Validate the form | Error on `email` | Matches expected | Pass |
| FORM-05 | TransactionForm | `TransactionFormTests.test_valid_data_is_accepted` | Valid data is accepted | User with own category `Food` | Valid transaction data | Validate the form | Form is valid | Matches expected | Pass |
| FORM-06 | TransactionForm | `TransactionFormTests.test_zero_and_negative_amounts_are_rejected` | Amount must be greater than 0 | User with own category `Food` | Amounts `0`, `0.00` and `-1` (3 cases in one test) | Validate the form for each amount | Error on `amount` each time | Matches expected | Pass |
| FORM-07 | TransactionForm | `TransactionFormTests.test_invalid_transaction_type_is_rejected` | Reject an unknown type | User with own category `Food` | Type `gift` | Validate the form | Error on `transaction_type` | Matches expected | Pass |
| FORM-08 | TransactionForm | `TransactionFormTests.test_category_choices_are_limited_to_the_users_categories` | Only the user's categories are offered | Two users, each with a category | – | Create the form for one user | Only that user's category is available | Matches expected | Pass |
| FORM-09 | TransactionForm | `TransactionFormTests.test_without_user_no_categories_are_available` | No categories without a user | No login needed | – | Create the form without a user | Category choices are empty | Matches expected | Pass |
| FORM-10 | TransactionForm | `TransactionFormTests.test_save_assigns_the_user` | Saving sets the owner | User with own category `Food` | Valid transaction data | Validate and save the form | Saved transaction belongs to the user | Matches expected | Pass |
| FORM-11 | CategoryForm | `CategoryFormTests.test_duplicate_name_is_rejected_ignoring_case` | Reject a duplicate name (ignoring case) | User has category `Food` | `FOOD` | Validate the form | Error on `name` | Matches expected | Pass |
| FORM-12 | CategoryForm | `CategoryFormTests.test_new_name_is_accepted_and_saved_for_user` | Accept a new name and set the owner | User has category `Food` | `Travel` | Validate and save the form | Form is valid; category belongs to the user | Matches expected | Pass |
| FORM-13 | UserProfileForm | `UserProfileFormTests.test_phone_number_is_required` | Phone number is required | No login needed | Empty phone number | Validate the form | Error on `phone_number` | Matches expected | Pass |
| FORM-14 | UserProfileForm | `UserProfileFormTests.test_phone_number_is_accepted` | Accept a phone number | No login needed | `123456` | Validate the form | Form is valid | Matches expected | Pass |
| FORM-15 | ContactMessageForm | `ContactMessageFormTests.test_all_fields_are_required` | All fields are required | No login needed | Empty data | Validate the form | Errors on name, email, subject and message | Matches expected | Pass |
| FORM-16 | ContactMessageForm | `ContactMessageFormTests.test_save_assigns_the_user` | Saving sets the owner | User `student` exists | Valid contact data | Validate and save the form | Saved message belongs to the user | Matches expected | Pass |
| FORM-17 | RegisterForm | `RegisterFormTests.test_duplicate_email_is_rejected_ignoring_case` | Reject an e-mail already used with different casing | Another user has e-mail `student@example.com` | `Student@Example.com` | Validate the form | Error on `email` | Matches expected | Pass |
| FORM-18 | RegisterForm | `RegisterFormTests.test_registration_normalizes_email` | Normalize the e-mail when saving | No login needed | `  NewStudent@Example.COM  ` | Validate and save the form | Form is valid; saved e-mail is `newstudent@example.com` | Matches expected | Pass |

## 9. Information pages, contact and notifications (`test_pages.py`)

| ID | Feature | Automated test | Objective | Preconditions | Test data / input | Steps | Expected result | Actual result | Status |
|---|---|---|---|---|---|---|---|---|---|
| PAGE-01 | Info pages | `InfoPagesTests.test_info_pages_render_for_logged_in_user` | Info pages open for a logged-in user | Logged in as student | Help, terms, privacy, about, FAQ (5 pages in one test) | GET each page | HTTP 200 for every page | Matches expected | Pass |
| PAGE-02 | Info pages | `InfoPagesTests.test_info_pages_redirect_anonymous_users` | Info pages need a login | Not logged in | FAQ page | GET the page | HTTP 302 (redirect) | Matches expected | Pass |
| PAGE-03 | Contact | `ContactTests.test_contact_message_is_saved_for_user` | Send a contact message | Logged in as student | Name, e-mail, subject `Hi`, message | POST the contact form | Message saved for the user; redirect | Matches expected | Pass |
| PAGE-04 | Contact | `ContactTests.test_invalid_contact_message_shows_error` | Invalid message shows an error | Logged in as student | Only the name filled in | POST the contact form | Message "Please correct the errors below."; nothing saved | Matches expected | Pass |
| PAGE-05 | Notifications | `NotificationsTests.test_notifications_page_lists_own_notifications` | Own notifications are listed | Logged in as student; one notification | – | GET the notifications page | Notification text is shown | Matches expected | Pass |
| PAGE-06 | Notifications | `NotificationsTests.test_notifications_are_paginated_by_ten` | 10 notifications per page | Logged in as student; 11 notifications | – | GET page 1 and page 2 | 10 items on page 1, 1 on page 2 | Matches expected | Pass |

## 10. Manual test cases

These tests cover normal application functions in the browser and responsive layouts. Layout and the mobile menu cannot be checked by the Django tests. Fourteen manual tests are recorded as passed; one has not been run.

The responsive checks used the browser developer tools (device toolbar).

| ID | Feature | Objective | Preconditions | Test data / input | Steps | Expected result | Actual result | Status |
|---|---|---|---|---|---|---|---|---|
| MAN-01 | Registration | Register and log in through the UI | Server running; not logged in | New username, e-mail, password | Open Register, submit, then log in | Account created; Dashboard shown | Passed | Pass |
| MAN-02 | Add transaction | Full flow including a category | Logged in; no categories yet | Category `Food`; expense `12.50` | Add the category, then add the transaction | Transaction appears in the list; dashboard totals update | Passed | Pass |
| MAN-03 | Edit and delete | Edit and delete a transaction in the UI | Logged in; one transaction | New title and amount | Edit and save; then delete and confirm the dialog | Changes are shown; the item is removed after confirming | Passed | Pass |
| MAN-04 | Validation messages | Error text is visible | Logged in; one category | Amount `0` | Submit the add-transaction form | A readable error message appears next to the amount field | Passed | Pass |
| MAN-05 | Desktop layout | Pages are usable on a desktop screen | Logged in; browser at least 1200 px wide | – | Open Dashboard, Transactions and Categories | No overlapping or cut-off content; tables are readable | Passed | Pass |
| MAN-06 | Mobile layout | Pages are usable on a phone screen | Logged in; device toolbar at 375 px width | – | Open the same pages | Content is readable; no broken horizontal scrolling | Passed | Pass |
| MAN-07 | Mobile menu | Menu opens and closes in all ways | Logged in; 375 px width | – | Open the menu with the menu button and close it with the close (×) button; open it again and tap a menu link; open it again and tap the dark backdrop; open it again and press Esc | The menu opens each time and closes with the × button, the backdrop and Esc; a menu link opens its page and closes the menu | Passed | Pass |
| MAN-08 | Transactions table | Table is usable on a phone | Logged in; 375 px width; several transactions | – | Open Transactions | Table is readable and the edit and delete actions can be reached | Passed | Pass |
| MAN-09 | Logout | Logout works in both layouts | Logged in as student | – | Click logout on desktop; log in again and use logout in the mobile menu | Login page is shown both times | Passed | Pass |
| MAN-10 | Delete account | Delete the account in the UI | Logged in with a disposable test account | – | Open Delete account and confirm | Account removed; Login page shown | Passed | Pass |
| MAN-11 | Change password | Change the password in the UI | Logged in as student | Current password and new password entered twice | Enter the current password and the new password twice, submit the form, log out, then log in with the new password | Success page shown; new password works | Passed | Pass |
| MAN-12 | Screencast | Check the screencast deliverable | Screencast recorded | – | Watch the whole video | Length 1–2 minutes; desktop and mobile views shown; subtitles visible | Not Run | Not Run |
| MAN-13 | Tablet layout | Pages are usable on a tablet screen | Logged in; device toolbar at 768 px width | – | Open Dashboard, Transactions and Categories; check the navigation drawer | Dashboard, Transactions, Categories and the drawer are checked; drawer sections are vertical, scrolling works, and Logout is accessible | Passed — 768 px viewport; Dashboard, Transactions, Categories and navigation drawer checked; sections are vertical, scrolling works, and Logout is accessible | Pass |
| MAN-14 | Delete transaction | Check cancel, confirmed deletion, and error handling | Logged in; at least two transactions | Existing transactions | Cancel a delete; confirm another; check row numbering; test deleting the last row and a failed request; try a rapid second click | Cancel keeps the row; confirmation removes it and renumbers rows; deleting the last row shows the empty state; failures show an error; rapid clicks send one request | Passed: cancel kept the row; confirm removed it; last row showed the empty message; server off showed an error; one delete sent one POST request | Pass |
| MAN-15 | Quick category add | Add a category from a transaction form | Logged in; transaction form has a category field | A new category name; duplicate and empty names | On add and edit forms, add a category with the button and Enter; check selection and existing field values; try duplicate and empty names | New category appears selected without clearing other fields; duplicate and empty names show errors | Passed: on the edit form, button and Enter added and selected a new category, and duplicate and empty names showed errors; on the add form, a new category was added and selected | Pass |

## 11. Summary

| Type | Total | Pass | Fail | Not Run |
|---|---|---|---|---|
| Automated | 96 | 96 | 0 | 0 |
| Manual | 15 | 14 | 0 | 1 |

The automated numbers come from the run described in section 1 (`python manage.py test`, 2026-12-24). Rows per section: 19 + 4 + 10 + 23 + 8 + 8 + 18 + 6 = 96. Some tests check several inputs inside one test method (AUTH-06, FORM-06, PAGE-01); this is stated in the Test data column.
