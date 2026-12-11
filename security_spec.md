# VELORIA Security Specification

## 1. Data Invariants
1. **Default Deny Safety Net**: Every path not explicitly matched is denied for all reads and writes.
2. **Product Catalog Integrity (`/products/{productId}`)**: Publicly readable (`get` and `list` — zero PII), writable only by verified administrators (`isAdmin()`). Prices must be non-negative bounded numbers, deliverables arrays bounded `<= 10`, and all timestamps must match server `request.time`.
3. **PII Isolation (`/orders/{orderId}` vs `/order_status/{trackingCode}`)**:
   - `/orders/{orderId}` stores customer PII (`customerName`, `phone`, `email`, `address`, `message`) and NEVER allows non-admin `get`, `list`, `update`, or `delete`.
   - `/order_status/{trackingCode}` stores ONLY non-PII progress fields (`status`, `itemCount`, `itemSummary`, totals, `adminNote`, timestamps) and disables `allow list: if false;` so tracking codes cannot be scraped or enumerated.
4. **Atomic Order Creation (`existsAfter`)**: Creating `/orders/{orderId}` MUST atomically create `/order_status/{trackingCode}` in the same `writeBatch`, and creating `/order_status/{trackingCode}` MUST atomically pair with `/orders/{orderId}`.
5. **Initial State Lock & Action-Based Updates**: Customer-created orders and status documents MUST start in `status == 'received'`. Only admins may advance/modify `status` or `adminNote`, and `orderId`, `trackingCode`, and `createdAt` remain immutable.
6. **Verified Admin Email Protection**: Bootstrapped admin check for `murtaza.alavi8@gmail.com` strictly requires `request.auth.token.email_verified == true`.

## 2. The "Dirty Dozen" Attack Payloads (All Must Yield `PERMISSION_DENIED`)
1. **Unauthenticated Product Creation**: Anonymous client sends valid `Product` payload to `/products/fake-item`.
2. **Shadow Field Injection on Product**: User or compromised client sends `Product` with extra ghost field `{ isVerified: true }`.
3. **Unverified Admin Email Spoof**: Signed-in user with `email: "murtaza.alavi8@gmail.com"` and `email_verified: false` tries to list `/orders` or write `/products/x`.
4. **PII Blanket Read on `/orders`**: Unauthenticated or non-admin user attempts `getDoc(doc(db, 'orders', 'ord_123'))`.
5. **PII Collection Query Scraping on `/orders`**: Non-admin user attempts `getDocs(collection(db, 'orders'))`.
6. **Public Tracking Enumeration (`list` on `/order_status`)**: Visitor attempts `getDocs(collection(db, 'order_status'))` to enumerate all tracking codes.
7. **State Shortcutting on Order Create**: Customer attempts to create `/orders/ord_1` with `status: "delivered"` instead of `"received"`.
8. **Orphaned Order Write (Atomicity Bypass)**: Client writes `/orders/ord_1` without writing `/order_status/{trackingCode}` in the same batch.
9. **Orphaned Status Write (Atomicity Bypass)**: Client writes `/order_status/VLR-12345678` without writing `/orders/ord_1` in the same batch.
10. **ID Poisoning**: Client attempts to create `/orders/` with a 200-char ID or invalid symbols like `../admin`.
11. **Value/Size Exhaustion**: Client submits `customerName` > 120 chars or `items` list with 30 items or invalid element types.
12. **Customer Self-Approval Update**: Unauthenticated or non-admin user tries `updateDoc` on `/order_status/{trackingCode}` to change `status` or `adminNote`.

## 3. Red Team Audit Summary
- **Shadow Update Check**: `keys().hasAll(...) && keys().hasOnly(...)` on create and `diff().affectedKeys().hasOnly(...)` on update block all ghost fields.
- **Email Spoof Check**: `isVerifiedUser()` enforces `request.auth.token.email_verified == true` before checking email.
- **PII Blanket Check**: `allow get, list: if isAdmin()` on `/orders/{orderId}`; `/order_status/{trackingCode}` contains zero PII and blocks `list`.
- **Update Validation Check**: Every `allow update` rule starts with `isValid...(incoming())` wrapping the entire condition.
