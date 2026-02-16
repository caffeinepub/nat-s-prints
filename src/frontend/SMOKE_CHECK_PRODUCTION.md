# Production Smoke Test Checklist

Run these checks immediately after production deployment to verify core functionality.

## Environment Verification
- [ ] **Production URL loads**: Navigate to the production URL
- [ ] **No console errors**: Open browser DevTools Console (F12) - should show no red errors
- [ ] **Correct canister**: Verify in Network tab that API calls go to production backend canister ID
- [ ] **Assets load**: Check that logo, hero banner, and product images display correctly

## Core User Flows

### 1. Homepage
- [ ] Homepage loads successfully
- [ ] Hero banner image displays (`/assets/generated/hero-banner.dim_1600x600.png`)
- [ ] Nat's Prints logo displays in header (`/assets/generated/logo-nats-prints.dim_512x512.png`)
- [ ] Features grid displays
- [ ] "Shop Now" and "View All Products" buttons work
- [ ] Footer displays with correct year and caffeine.ai attribution link

### 2. Products Listing
- [ ] Navigate to `/products` page
- [ ] Products load from backend (check Network tab for `getAllProducts` call)
- [ ] Product cards display with images, names, descriptions, and prices
- [ ] "View Details" button on each product works
- [ ] No loading spinner stuck indefinitely

### 3. Product Detail
- [ ] Click on a product to view details
- [ ] Product detail page loads at `/products/[id]`
- [ ] Product information displays correctly
- [ ] Price formatted as currency (e.g., $29.99)
- [ ] "Add to Cart" button is functional
- [ ] Quantity selector works (increase/decrease)

### 4. Shopping Cart
- [ ] Add a product to cart
- [ ] Cart badge in header updates with item count
- [ ] Navigate to `/cart` page
- [ ] Cart items display correctly
- [ ] Quantity controls work (increase/decrease)
- [ ] Remove item button works
- [ ] Subtotal calculates correctly
- [ ] "Proceed to Checkout" button navigates to checkout

### 5. Checkout Flow
- [ ] Navigate to `/checkout` from cart
- [ ] Checkout form displays
- [ ] Form validation works (required fields)
- [ ] **Authentication required**: User must log in to complete checkout
- [ ] After login, form can be submitted
- [ ] Order creation succeeds (check Network tab for `createOrder` call)
- [ ] Redirects to order confirmation page

### 6. Order Confirmation
- [ ] Order confirmation page loads at `/order/[orderId]`
- [ ] Order details display correctly
- [ ] Shipping address shows
- [ ] Order items list displays
- [ ] Total amount is correct
- [ ] "Continue Shopping" button works

### 7. Admin Panel (Admin Users Only)
- [ ] Navigate to `/admin`
- [ ] **Non-admin users**: Should see "Access Denied" message
- [ ] **Admin users**: After login, admin panel loads
- [ ] Product list displays in table format
- [ ] "Add Product" button opens dialog
- [ ] Can add a new product successfully
- [ ] Edit button opens product edit dialog
- [ ] Can update product successfully
- [ ] Delete button shows confirmation dialog
- [ ] Can delete product successfully

## Authentication Tests
- [ ] Login button in header works
- [ ] Internet Identity authentication flow completes
- [ ] After login, user principal is authenticated
- [ ] Logout clears session and cart data
- [ ] Protected routes (checkout, admin) enforce authentication

## Error Handling
- [ ] Navigate to non-existent product ID: Should show error state
- [ ] Navigate to non-existent order ID: Should show error message
- [ ] Try to access admin panel without permissions: Should show "Access Denied"
- [ ] Network errors display user-friendly messages (not raw error objects)

## Performance Checks
- [ ] Initial page load < 3 seconds
- [ ] Product list loads < 2 seconds
- [ ] Navigation between pages is smooth
- [ ] No memory leaks (check DevTools Memory tab after using app for 5 minutes)

## Browser Compatibility
Test on at least two browsers:
- [ ] Chrome/Edge (Chromium)
- [ ] Firefox
- [ ] Safari (if available)

## Mobile Responsiveness
- [ ] Open DevTools and toggle device toolbar (Ctrl+Shift+M)
- [ ] Test on mobile viewport (375px width)
- [ ] Header navigation works on mobile
- [ ] Product grid is responsive
- [ ] Cart and checkout forms are usable on mobile
- [ ] Footer displays correctly on mobile

## Known Issues to Watch For
- **Cart persistence**: Cart should persist in sessionStorage during the session
- **BigInt serialization**: Prices and IDs should display correctly (not as objects)
- **Admin gate flash**: Profile setup modal should not flash on admin page load
- **CORS errors**: Should not see CORS errors in console (backend is on same domain)

## Reporting Issues
If any check fails:
1. Document the exact steps to reproduce
2. Capture screenshot or screen recording
3. Copy console errors (if any)
4. Note browser and OS version
5. Report to development team with all details

## Sign-Off
- [ ] All critical flows tested and working
- [ ] No blocking issues found
- [ ] Production deployment approved

**Tested by**: _______________  
**Date**: _______________  
**Production URL**: _______________  
**Backend Canister ID**: _______________

