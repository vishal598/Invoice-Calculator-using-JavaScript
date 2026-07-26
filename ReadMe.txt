# 🧾 Bill Calculator (JavaScript + LocalStorage)

A browser‑based Bill Calculator that lets you add items to a cart using product codes, calculates totals with GST, and generates a printable invoice.

---

## 🚀 Features
- Add items by entering **product codes** (prebuilt + custom)(Click Enter after writing code).
- Auto‑fill product name and price when a valid code is entered.
- Cart stored in **localStorage** (persists after reload).
- **GST (18%)** applied automatically.
- Invoice generation with date, invoice number, and summary.
- Delete items from cart dynamically.

---

## 📦 Prebuilt Product Codes
The app includes **4 prebuilt codes**:

| Code | Product      | Price (₹) |
|------|--------------|-----------|
| 101  | Samosa       | 12        |
| 102  | Pizza        | 300       |
| 103  | Pasta        | 1000      |
| 104  | Cold‑Drink   | 50        |

👉 You can also add **other products** by extending the `products[]` array in the code.

---

## 🛠️ How It Works
1. Enter a product code (e.g., `101`).
2. Press **Enter** → product name & price auto‑fill.
3. Enter quantity and click **Add to Cart**.
4. Cart updates with item total, subtotal, GST, and grand total.
5. Click **Generate Invoice** → invoice saved in localStorage and displayed on `invoice.html`.

---

## 📂 Example Flow
```text
Enter product code: 101
Auto-fill: Samosa, ₹12
Enter quantity: 5
Cart → Samosa x5 = ₹60

Subtotal: ₹60
GST (18%): ₹10.80
Grand Total: ₹70.80

Invoice Example:

Restaurant Vishal Bagga
Date: 26 July 2026
Invoice No: INV-1658841234567

Product       Price   Qty   Total
---------------------------------
Samosa        12      5     60
Cold-Drink    50      2     100

Subtotal: ₹160
GST (18%): ₹28.80
Grand Total: ₹188.80
Payment Method: Cash
