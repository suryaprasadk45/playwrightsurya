# GreenKart Test Plan

## Application Overview

Test plan for GreenKart at https://rahulshettyacademy.com/seleniumPractise/#/. Every scenario starts in a fresh browser context unless explicitly described as a continuation of the checkout flow.

## Test Scenarios

### 1. Product catalog

**Seed:** `tests/seed.spec.ts`

#### 1.1. Catalog loads and quantity controls work

**File:** `tests/catalog/catalog-load.spec.ts`

**Steps:**
  1. Navigate to the GreenKart home page.
    - expect: GREENKART header is visible.
    - expect: A search field labeled 'Search for Vegetables and Fruits' is visible.
    - expect: Product cards, cart counters, Top Deals, and Flight Booking links are available.
  2. Verify the first product and use its '+' and '-' controls.
    - expect: The quantity starts at 1.
    - expect: The '+' control increases it and the '-' control decreases it.
    - expect: The quantity never becomes negative.
  3. Search for 'Brocolli', inspect the result, and clear the field.
    - expect: Only Brocolli - 1 Kg is shown while filtered.
    - expect: The full catalog returns after clearing.
  4. Search for 'not-a-real-product'.
    - expect: No product cards are shown.
    - expect: The application remains usable and no page crash occurs.

#### 1.2. Add products and update cart totals

**File:** `tests/catalog/add-to-cart.spec.ts`

**Steps:**
  1. Open a fresh session and search for 'Brocolli - 1 Kg'.
    - expect: Exactly one matching product card is shown.
    - expect: Its price is ₹120 and quantity is 1.
  2. Increase quantity to 2 and click 'ADD TO CART'.
    - expect: Items becomes 1.
    - expect: Price becomes 240.
    - expect: The item is not duplicated in the cart.
  3. Search for Cucumber and add 1 unit to the same cart.
    - expect: Items becomes 2.
    - expect: Price becomes the sum of both product totals.
    - expect: Both product entries remain in the mini cart.
  4. Add Brocolli again after changing its quantity.
    - expect: Existing Brocolli quantity is aggregated rather than creating an invalid duplicate entry.
    - expect: Cart totals remain mathematically correct.

### 2. Mini cart

**Seed:** `tests/seed.spec.ts`

#### 2.1. Review mini-cart contents

**File:** `tests/cart/mini-cart-review.spec.ts`

**Steps:**
  1. Add Brocolli with quantity 2.
    - expect: Cart counters show Items: 1 and Price: 240.
  2. Open the cart icon.
    - expect: Brocolli - 1 Kg is listed.
    - expect: Quantity is 2 Nos. and item total is ₹240.
    - expect: The 'PROCEED TO CHECKOUT' button is visible.
  3. Remove the item with the '×' control.
    - expect: The item disappears.
    - expect: Items becomes 0 and Price becomes 0.
    - expect: Checkout is not offered with stale items.

#### 2.2. Proceed to checkout

**File:** `tests/cart/proceed-checkout.spec.ts`

**Steps:**
  1. Add Brocolli quantity 2 and open the mini cart.
    - expect: The cart summary is accurate.
  2. Click 'PROCEED TO CHECKOUT'.
    - expect: The URL becomes /#/cart.
    - expect: The checkout table shows product name, quantity 2, unit price 120, and total 240.

### 3. Checkout

**Seed:** `tests/seed.spec.ts`

#### 3.1. Verify valid promo code

**File:** `tests/checkout/promo-valid.spec.ts`

**Steps:**
  1. Add Brocolli quantity 2 and proceed to checkout.
    - expect: No. of Items is 1.
    - expect: Total Amount is 240.
    - expect: Discount is 0% and Total After Discount is 240.
  2. Enter 'rahulshettyacademy' and click Apply.
    - expect: The message 'Code applied ..!' appears.
    - expect: Discount becomes 10%.
    - expect: Total After Discount becomes 216.
  3. Apply the valid code again.
    - expect: The discount and totals do not compound or become invalid.
    - expect: The application handles repeated submission consistently.

#### 3.2. Verify invalid promo codes

**File:** `tests/checkout/promo-invalid.spec.ts`

**Steps:**
  1. Proceed to checkout with a valid cart item.
    - expect: Promo input and Apply button are visible.
    - expect: Initial discount is 0%.
  2. Enter 'INVALID' and click Apply.
    - expect: The message 'Invalid code ..!' appears.
    - expect: Total Amount and Total After Discount remain unchanged.
  3. Clear the field and click Apply.
    - expect: No discount is applied.
    - expect: The application does not crash or corrupt totals.

#### 3.3. Complete country and terms flow

**File:** `tests/checkout/place-order.spec.ts`

**Steps:**
  1. Place an order from a checkout containing at least one item.
    - expect: The app navigates to /#/country.
    - expect: Choose Country, country dropdown, agreement checkbox, and Proceed button are visible.
  2. Select 'India' and click Proceed without accepting terms.
    - expect: 'Please accept Terms & Conditions - Required' is shown.
    - expect: Order success is not displayed.
  3. Leave country unselected, accept terms, and click Proceed.
    - expect: Submission is blocked or a country-selection validation message appears.
    - expect: No success message is shown.
  4. Select India, accept terms, and click Proceed.
    - expect: A success message says the order was placed successfully.
    - expect: A Home link is available.
    - expect: The app remains on a valid success state.
  5. Open the Terms & Conditions link.
    - expect: The policy route opens.
    - expect: Back or Home navigation can return to the shopping flow.

### 4. Top Deals

**Seed:** `tests/seed.spec.ts`

#### 4.1. Search and clear Top Deals

**File:** `tests/offers/search.spec.ts`

**Steps:**
  1. Navigate directly to /#/offers.
    - expect: Top Deals table loads.
    - expect: Columns are Veg/fruit name, Price, and Discount price.
    - expect: Default page size is 5.
    - expect: Pagination and search controls are visible.
  2. Enter 'Rice' in the Search field.
    - expect: Only the Rice row is displayed.
    - expect: Rice has price 37 and discount price 46.
    - expect: Next and Last become disabled if no other filtered pages exist.
  3. Clear the search field.
    - expect: The default table rows return.
    - expect: Pagination controls are restored appropriately.

#### 4.2. Pagination and page size

**File:** `tests/offers/pagination.spec.ts`

**Steps:**
  1. Select page size 5.
    - expect: No more than 5 rows are shown.
    - expect: Pagination reflects the 5-row page count.
  2. Select 10 and then 20.
    - expect: The row count follows the selected page size up to available records.
    - expect: Pagination updates or disables unavailable controls.
  3. Click Next, Previous, First, and Last.
    - expect: Only the corresponding page data is displayed.
    - expect: Current-page and disabled-state indicators are correct.
    - expect: No duplicate or missing records appear across pages.

#### 4.3. Sort Top Deals columns

**File:** `tests/offers/sort.spec.ts`

**Steps:**
  1. Inspect the default sorted state.
    - expect: The table is usable and its sort status is announced.
    - expect: Rows and pagination remain consistent.
  2. Click Veg/fruit name header twice.
    - expect: Rows alternate between ascending and descending name order.
    - expect: The sort state and alert update.
  3. Click Price and Discount price headers.
    - expect: Rows reorder numerically in ascending and descending directions.
    - expect: Sorting works alongside active search and page-size settings.

#### 4.4. Delivery date control

**File:** `tests/offers/delivery-date.spec.ts`

**Steps:**
  1. Inspect the Delivery Date control on /#/offers.
    - expect: The date field and calendar controls are visible.
  2. Set a valid future date.
    - expect: The selected date is retained in the field.
    - expect: No application error occurs.
  3. Use the clear control if available.
    - expect: The date resets safely.
    - expect: Table data is unaffected.

### 5. Navigation and non-functional behavior

**Seed:** `tests/seed.spec.ts`

#### 5.1. Header navigation

**File:** `tests/navigation/header.spec.ts`

**Steps:**
  1. From the home page click Top Deals.
    - expect: The URL changes to /#/offers.
    - expect: Top Deals content loads.
  2. Use the GREENKART header or browser back to return home.
    - expect: The catalog loads correctly.
    - expect: Cart state is consistent with the journey.
  3. Open Flight Booking.
    - expect: Navigation reaches the external demo route.
    - expect: The browser remains usable if the external page loads.

#### 5.2. Direct routes and refresh

**File:** `tests/navigation/direct-routes.spec.ts`

**Steps:**
  1. Directly open /#/cart with an empty cart.
    - expect: The route is handled without a runtime crash or false order.
    - expect: An empty-cart state or safe redirect is shown.
  2. Refresh /#/offers and /#/country.
    - expect: Each route reloads predictably.
    - expect: No stale table, filter, or validation state causes a false success.

#### 5.3. Responsive layouts

**File:** `tests/navigation/responsive.spec.ts`

**Steps:**
  1. Set viewports to desktop, tablet, and mobile sizes.
    - expect: Header links, search, product cards, quantity controls, and cart remain usable.
    - expect: No controls overlap or become inaccessible.
    - expect: Catalog wraps without horizontal page overflow.
  2. Open the mini cart and complete a checkout at mobile width.
    - expect: Mini cart and checkout table remain readable.
    - expect: Buttons and form controls can be reached without clipped content.
