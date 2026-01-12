# Frontend Developer Coding Challenge

## Superhero Registry

**Duration: 30 minutes**

Welcome! This coding challenge assesses your skills in React, TypeScript, Redux, and CSS.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the application.

---

## Challenge Overview

You will complete a **Superhero Registry** application that allows users to:
- View a list of superheros
- Add new superheros
- Delete superheros

The project uses **Redux** for state management. Your task is to complete the `TODO` sections.

---

## Tasks

### Task 1: Redux Actions & Reducer (15 minutes)
**File:** `src/store/superheroSlice.ts`

#### 1.1 Implement Action Creators
- [ ] `getSuperheros()` - Return action with type `GET_SUPERHEROS`
- [ ] `addSuperhero(superhero)` - Return action with type `ADD_SUPERHERO` and payload
- [ ] `deleteSuperhero(id)` - Return action with type `DELETE_SUPERHERO` and payload

#### 1.2 Implement Reducer Cases
- [ ] `GET_SUPERHEROS` - Load the hardcoded `superheroData` into state
- [ ] `ADD_SUPERHERO` - Add new superhero to the list
  - Generate `id` using `Date.now().toString()`
  - Generate `avatar` using the provided URL pattern
- [ ] `DELETE_SUPERHERO` - Remove superhero by id from the list

---

### Task 2: Connect Components to Redux (10 minutes)

#### 2.1 Load Initial Data
**File:** `src/app/page.tsx`
- [ ] Dispatch `getSuperheros()` action on component mount using `useEffect`

#### 2.2 Add Superhero
**File:** `src/components/AddSuperheroForm.tsx`
- [ ] Dispatch `addSuperhero()` action with form data on submit

#### 2.3 Delete Superhero
**File:** `src/components/SuperheroCard.tsx`
- [ ] Dispatch `deleteSuperhero()` action with hero id on delete button click

---

### Task 3: CSS Styling (5 minutes)
**File:** `src/components/SuperheroCard.module.css`

- [ ] Add hover effect to `.card` - card should lift up (`translateY`) and have a shadow
- [ ] Add gradient background to `.powerBadge` - purple to blue gradient

---

## Project Structure

```
src/
├── app/
│   ├── page.tsx              # Main page - dispatch getSuperheros here
│   └── page.module.css
├── components/
│   ├── AddSuperheroForm.tsx  # Form - dispatch addSuperhero here
│   ├── SuperheroCard.tsx     # Card - dispatch deleteSuperhero here
│   └── Providers.tsx         # Redux provider (done)
├── store/
│   ├── store.ts              # Redux store setup (done)
│   ├── hooks.ts              # Typed hooks (done)
│   └── superheroSlice.ts     # Actions & Reducer - implement here
└── types/
    └── superhero.ts          # Types (done)
```

---

## Evaluation Criteria

1. **Redux Understanding**
   - Correct action creator implementation
   - Proper reducer logic with immutable state updates
   - Correct use of dispatch and selectors

2. **React Patterns**
   - Proper use of hooks (useEffect, useDispatch, useSelector)
   - Component integration with Redux

3. **CSS Skills**
   - Hover effects and transitions
   - Gradient backgrounds

4. **Code Quality**
   - Clean, readable code
   - No TypeScript errors

---

## Tips

- The hardcoded superhero data is provided in `superheroSlice.ts` as `superheroData`
- Use spread operator for immutable state updates in reducer
- Check browser console for any errors
- Test all three operations: load, add, delete

---

Good luck!
