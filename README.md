# Senior Frontend Developer Coding Challenge

## Product Inventory Dashboard

**Duration: 40 minutes**

Welcome! This coding challenge is designed to assess your skills in Next.js, React, TypeScript, and CSS.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the application.

---

## Challenge Overview

You will be building a **Product Inventory Dashboard** that allows users to:
- View a list of products
- Search products by name
- Filter products by category
- Add new products

The project structure and boilerplate code have been provided. Your task is to **complete the implementation** by filling in the `TODO` sections marked with `--- START YOUR CODE HERE ---` and `--- END YOUR CODE HERE ---`.

---

## Requirements

### 1. TypeScript (5 minutes)
**File:** `src/types/product.ts`

- [ ] Define the `NewProduct` type using TypeScript utility types

### 2. API Route (5 minutes)
**File:** `src/app/api/products/route.ts`

- [ ] Implement the GET handler filtering logic (by category, search term, stock status)
- [ ] Implement the POST handler to create new products

### 3. Components (20 minutes)

#### ProductCard (`src/components/ProductCard/`)
- [ ] Display product information (name, description, price, category)
- [ ] Show stock status with appropriate styling
- [ ] Format price with currency symbol
- [ ] Style differently for out-of-stock items

#### ProductGrid (`src/components/ProductGrid/`)
- [ ] Render products in a responsive grid
- [ ] Handle empty state when no products match filters

#### SearchBar (`src/components/SearchBar/`)
- [ ] Implement debounced search (300ms delay)
- [ ] Add clear button functionality

#### CategoryFilter (`src/components/CategoryFilter/`)
- [ ] Render "All" button and category buttons
- [ ] Highlight selected category

#### AddProductForm (`src/components/AddProductForm/`)
- [ ] Add form fields for all product properties
- [ ] Implement client-side validation
- [ ] Handle form submission

### 4. Main Page Integration (5 minutes)
**File:** `src/app/page.tsx`

- [ ] Fetch products from API on mount and when filters change
- [ ] Implement search and category filter handlers
- [ ] Implement add product functionality

### 5. CSS Styling (5 minutes)
- [ ] Complete the responsive grid layout
- [ ] Style product cards with hover effects
- [ ] Ensure mobile responsiveness

---

## Evaluation Criteria

We will evaluate your submission based on:

1. **TypeScript Usage**
   - Proper type definitions
   - Type safety (no `any` types)
   - Use of utility types where appropriate

2. **React Best Practices**
   - Proper use of hooks (useState, useEffect, useCallback)
   - Component composition
   - State management patterns
   - Performance considerations (debouncing, memoization)

3. **CSS Skills**
   - Clean, maintainable CSS
   - Responsive design
   - Proper use of CSS Grid/Flexbox
   - Consistent styling

4. **Code Quality**
   - Readable, well-organized code
   - Error handling
   - Edge cases consideration

---

## Project Structure

```
src/
├── app/
│   ├── api/products/
│   │   └── route.ts          # API route for products
│   ├── globals.css           # Global styles
│   ├── layout.tsx            # Root layout
│   ├── page.tsx              # Main dashboard page
│   └── page.module.css       # Page styles
├── components/
│   ├── AddProductForm/
│   ├── CategoryFilter/
│   ├── ProductCard/
│   ├── ProductGrid/
│   └── SearchBar/
├── data/
│   └── products.ts           # Mock product data
└── types/
    └── product.ts            # TypeScript types
```

---

## Tips

- Focus on functionality first, then polish the styling
- Use the browser dev tools to debug API calls
- Test your implementation with different filter combinations
- Don't forget to handle loading and error states
- The mock data in `src/data/products.ts` is your reference for the data structure

---

## Bonus (if time permits)

- Add keyboard accessibility
- Implement optimistic updates when adding products
- Add animations/transitions
- Implement product deletion

---

Good luck! If you have any questions, please ask the interviewer.
