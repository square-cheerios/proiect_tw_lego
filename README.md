# BrickStore

BrickStore is a web application for managing the inventory of a LEGO store.
It allows users to organize LEGO sets and keep track of their availability,
condition and category.

## Data model

The main entity managed by the application is a LEGO set.

| Field | Type | Notes |
|---|---|---|
| name | text | required, max 100 characters |
| available | boolean | indicates whether the set is currently available |
| condition | fixed values | New, Used, Sealed |
| category | relation | Star Wars, Technic, Architecture |
| user | relation | owner of the inventory item (used from Stage 11) |
| setNumber | text | official LEGO set number |
| price | number | price of the LEGO set |
| pieces | number | number of pieces in the set |

## Sample data

The following sample data will be used throughout the project:

1. Millennium Falcon 75192 — available — Sealed — Star Wars
2. Porsche 911 RSR 42096 — unavailable — Used — Technic
3. Great Pyramid of Giza 21058 — available — New — Architecture

## How to run

Open `index.html` in a browser.

No build step or server is required for Stage 1.

## AI usage

| Tool | Used for |
|---|---|
| ChatGPT | Assistance with project structure, HTML/CSS mockup, JavaScript data logic, validation, testing and documentation for Stages 1 and 2 |

[Details for each stage are available in the `ai-log/` folder](ai-log/).

## Status

- [x] Stage 1: static mockup
- [ ] Stage 2: data logic in JavaScript
- [ ] Stage 3: React application
- [ ] Stage 4: data-driven components
- [ ] Later stages: interaction, API, server, database, authentication and Docker

## Stage 1 checklist

| ID | Requirement | Where | How to check |
|---|---|---|---|
| S1-R1 | README: description, fields, sample data, how to run | [README.md](https://github.com/square-cheerios/proiect_tw_lego/blob/8cd16c6097a202f0575dfbfa03b3081d7f29b69b/README.md) | Read README |
| S1-R2 | AI usage section | [README.md#ai-usage](https://github.com/square-cheerios/proiect_tw_lego/blob/8cd16c6097a202f0575dfbfa03b3081d7f29b69b/README.md#ai-usage) | Read AI usage section |
| S1-R3 | AI log for Stage 1 | [ai-log/etapa-01.md](https://github.com/square-cheerios/proiect_tw_lego/blob/8cd16c6097a202f0575dfbfa03b3081d7f29b69b/ai-log/etapa-01.md) | Read AI log |
| S1-R4 | Header, form and 3 LEGO set cards | [index.html](https://github.com/square-cheerios/proiect_tw_lego/blob/8cd16c6097a202f0575dfbfa03b3081d7f29b69b/index.html) | Open page |
| S1-R5 | Unavailable set has a different style | [style.css](https://github.com/square-cheerios/proiect_tw_lego/blob/8cd16c6097a202f0575dfbfa03b3081d7f29b69b/style.css) | Check Porsche card |
| S1-R6 | Two columns on desktop, one under 700px | [style.css](https://github.com/square-cheerios/proiect_tw_lego/blob/8cd16c6097a202f0575dfbfa03b3081d7f29b69b/style.css) | Resize browser below 700px |
| S1-R7 | Visible keyboard focus and readable dark theme | [style.css](https://github.com/square-cheerios/proiect_tw_lego/blob/8cd16c6097a202f0575dfbfa03b3081d7f29b69b/style.css) | Use Tab and enable dark mode |
| S1-R8 | Stage 1 commit pushed | [d6017e6](https://github.com/square-cheerios/proiect_tw_lego/commit/d6017e6d47146ceb3ce7dcbacf5d9a1e7dabff3d) | Check commit history |

## Stage 2: Data Logic

Stage 2 introduces the data logic of the BrickStore application using plain
JavaScript, without DOM manipulation.

The `legoSets.js` file contains the LEGO set data and functions for:

- listing LEGO sets;
- counting available sets;
- searching sets;
- adding new sets with validation;
- toggling availability;
- deleting sets.

All functions follow an immutable approach and return new arrays instead of
modifying the original data.

Results and manual tests are displayed in the browser console (F12).

## Status

- [x] Stage 1: static mockup
- [x] Stage 2: data logic in JavaScript
- [ ] Stage 3: Vite and React project

## Stage 2 checklist

| ID | Requirement | Where | How to check |
|---|---|---|---|
| S2-R1 | JS file linked, logs on page load | [index.html - script](https://github.com/square-cheerios/proiect_tw_lego/blob/8cd16c6097a202f0575dfbfa03b3081d7f29b69b/index.html#L211-L212) | Open the page and check the browser console (F12) |
| S2-R2 | 3+ items with id, name, state and tag | [legoSets.js - initial data](https://github.com/square-cheerios/proiect_tw_lego/blob/8cd16c6097a202f0575dfbfa03b3081d7f29b69b/legoSets.js#L1-L32) | Check the initial `legoSets` array |
| S2-R3 | List, count, search, add, toggle and delete implemented | [legoSets.js - functions](https://github.com/square-cheerios/proiect_tw_lego/blob/8cd16c6097a202f0575dfbfa03b3081d7f29b69b/legoSets.js#L41-L155) | Check the functions and console output |
| S2-R4 | Add rejects empty name and invalid condition | [legoSets.js - validation](https://github.com/square-cheerios/proiect_tw_lego/blob/8cd16c6097a202f0575dfbfa03b3081d7f29b69b/legoSets.js#L95-L107) | Check the validation tests in the console |
| S2-R5 | Original array remains unchanged after add | [legoSets.js - immutability test](https://github.com/square-cheerios/proiect_tw_lego/blob/8cd16c6097a202f0575dfbfa03b3081d7f29b69b/legoSets.js#L182-L201) | Check `Original still contains: 3 LEGO sets` in the console |
| S2-R6 | README Stage 2 section and AI log | [README.md](https://github.com/square-cheerios/proiect_tw_lego/blob/8cd16c6097a202f0575dfbfa03b3081d7f29b69b/README.md#stage-2-data-logic), [ai-log/etapa-02.md](https://github.com/square-cheerios/proiect_tw_lego/blob/8cd16c6097a202f0575dfbfa03b3081d7f29b69b/ai-log/etapa-02.md) | Read the documentation files |
| S2-R7 | Stage 2 commit pushed | [Stage 2 commit](https://github.com/square-cheerios/proiect_tw_lego/commit/8cd16c6097a202f0575dfbfa03b3081d7f29b69b) | Check the GitHub commit history |

## Stage 3: Vite and React Project

BrickStore has been migrated from a static HTML/CSS/JavaScript application to a React application using Vite.

The original files from Stages 1 and 2 are preserved in the `mockup/` directory.

The LEGO inventory data is now defined in `frontend/src/App.jsx`. The application dynamically calculates the total number of LEGO sets and the number of available sets.

At this stage, inventory data is displayed as formatted JSON. Individual LEGO set cards will be implemented as reusable React components in Stage 4.

The original pastel design, floating LEGO bricks, glassmorphism effects and CSS-only Light/Dark switch have been preserved.

## How to Run

From the repository root:

```bash
cd frontend
npm install
npm run dev
```

Open the local address displayed in the terminal (usually `http://localhost:5174/`).

To verify the production build:

```bash
npm run build
```

## Project Status

- [x] Stage 1: Static HTML/CSS mockup
- [x] Stage 2: JavaScript data logic
- [x] Stage 3: Vite and React initialization
- [ ] Stage 4: Reusable React components

## AI Usage — Stage 3

ChatGPT was used to assist with setting up the Vite and React project, migrating the existing BrickStore interface to JSX, preserving the original CSS design, and preparing documentation.

The generated code was reviewed and tested locally.

## Stage 3 Checklist

| ID | Requirement | Where (permalink) | How to check |
|---|---|---|---|
| S3-R1 | `npm run dev` starts without errors | [frontend/package.json](https://github.com/square-cheerios/proiect_tw_lego/blob/94814e0e828e1c15749ccde04c9dcc628d4d9d2a/frontend/package.json) | Run `npm install` and `npm run dev` |
| S3-R2 | App name and counter computed from data | [frontend/src/App.jsx](https://github.com/square-cheerios/proiect_tw_lego/blob/94814e0e828e1c15749ccde04c9dcc628d4d9d2a/frontend/src/App.jsx) | Change availability and save |
| S3-R3 | Original LEGO inventory data used | [frontend/src/App.jsx](https://github.com/square-cheerios/proiect_tw_lego/blob/94814e0e828e1c15749ccde04c9dcc628d4d9d2a/frontend/src/App.jsx) | Compare the data with README |
| S3-R4 | Stage 1 styles reused | [frontend/src/App.css](https://github.com/square-cheerios/proiect_tw_lego/blob/94814e0e828e1c15749ccde04c9dcc628d4d9d2a/frontend/src/App.css) | Inspect the application |
| S3-R5 | `node_modules` ignored and build passes | [frontend/.gitignore](https://github.com/square-cheerios/proiect_tw_lego/blob/94814e0e828e1c15749ccde04c9dcc628d4d9d2a/frontend/.gitignore) | Run `npm run build` |
| S3-R6 | README Stage 3 section and AI log | [README.md](https://github.com/square-cheerios/proiect_tw_lego/blob/94814e0e828e1c15749ccde04c9dcc628d4d9d2a/README.md#stage-3-checklist), [ai-log/etapa-03.md](https://github.com/square-cheerios/proiect_tw_lego/blob/94814e0e828e1c15749ccde04c9dcc628d4d9d2a/ai-log/etapa-03.md) | Read the documentation |
| S3-R7 | Stage 3 commit pushed | [Stage 3 commit](https://github.com/square-cheerios/proiect_tw_lego/commit/94814e0e828e1c15749ccde04c9dcc628d4d9d2a) | Check GitHub commit history |

## Stage 3: Vite and React Project

BrickStore has been migrated from a static HTML/CSS/JavaScript website to a React application using Vite.

The original files from Stages 1 and 2 are preserved in the `mockup/` directory.

The LEGO inventory data is now stored in `frontend/src/App.jsx`. The application automatically calculates the total number of LEGO sets and the number of available sets.

The inventory is temporarily displayed as formatted JSON. Reusable React components for displaying LEGO set cards will be introduced in Stage 4.

The original pastel design, floating LEGO bricks, glassmorphism effects and Light/Dark mode switch have been preserved.

### How to Run

From the repository root:

```bash
cd frontend
npm install
npm run dev
```

Open the local address displayed by Vite, usually `http://localhost:5173/`.

### Build Verification

```bash
npm run build
```

The production build was successfully tested using Vite v8.3.4.

### Project Status

- [x] Stage 1: Static HTML/CSS mockup
- [x] Stage 2: JavaScript data logic
- [x] Stage 3: Vite and React initialization
- [ ] Stage 4: Reusable React components



## Stage 4: React Components

In Stage 4, the LEGO inventory display was migrated from raw JSON to reusable React components.

Two components were created:

- **LegoCard.jsx** — displays an individual LEGO set, including its name, set number, condition and availability.
- **LegoList.jsx** — receives the inventory array through props and renders a LegoCard component for each set using `map()` and a unique `key`.

The components use conditional rendering to display an empty inventory message when no sets are available in the list.

LEGO cards also change their appearance depending on the availability status. Unavailable sets are displayed with reduced opacity and a strikethrough title.

The existing BrickStore design, including pastel colors, floating LEGO bricks and the Light/Dark mode switch, was preserved.

### Testing

- React components render the three initial LEGO sets.
- The inventory counter displays 3 sets, 2 available.
- The empty inventory case displays the appropriate message.
- Changing the availability of a set updates its visual status.
- No React errors or key warnings in the browser console.
- `npm run build` completes successfully.

### Project Status

- [x] Stage 1: Static HTML/CSS mockup
- [x] Stage 2: JavaScript data logic
- [x] Stage 3: Vite and React initialization
- [x] Stage 4: React components
- [ ] Stage 5: Next development stage


## Stage 4 Checklist

| ID | Requirement | Where (permalink) | How to check |
|---|---|---|---|
| S4-R1 | LegoCard component receives data through props | [LegoCard.jsx](https://github.com/square-cheerios/proiect_tw_lego/blob/caef0e57cd832dadea47a3d5ca1e5b83f70c86f1/frontend/src/components/LegoCard.jsx) | Check the component props and displayed fields |
| S4-R2 | LegoList renders cards using map() and unique keys | [LegoList.jsx](https://github.com/square-cheerios/proiect_tw_lego/blob/caef0e57cd832dadea47a3d5ca1e5b83f70c86f1/frontend/src/components/LegoList.jsx) | Check `map()` and `key={set.id}` |
| S4-R3 | App passes inventory data to LegoList | [App.jsx](https://github.com/square-cheerios/proiect_tw_lego/blob/caef0e57cd832dadea47a3d5ca1e5b83f70c86f1/frontend/src/App.jsx) | Check the component import and props |
| S4-R4 | Empty inventory is handled | [LegoList.jsx](https://github.com/square-cheerios/proiect_tw_lego/blob/caef0e57cd832dadea47a3d5ca1e5b83f70c86f1/frontend/src/components/LegoList.jsx) | Replace the inventory array with `[]` |
| S4-R5 | Card appearance changes based on availability | [LegoCard.jsx](https://github.com/square-cheerios/proiect_tw_lego/blob/caef0e57cd832dadea47a3d5ca1e5b83f70c86f1/frontend/src/components/LegoCard.jsx) | Change `available` and inspect the card |
| S4-R6 | README and Stage 4 AI log updated | [README.md](https://github.com/square-cheerios/proiect_tw_lego/blob/caef0e57cd832dadea47a3d5ca1e5b83f70c86f1/README.md#stage-4-checklist), [etapa-04.md](https://github.com/square-cheerios/proiect_tw_lego/blob/caef0e57cd832dadea47a3d5ca1e5b83f70c86f1/ai-log/etapa-04.md) | Read the documentation |
| S4-R7 | Stage 4 commit pushed to GitHub | [Stage 4 commit](https://github.com/square-cheerios/proiect_tw_lego/commit/caef0e57cd832dadea47a3d5ca1e5b83f70c86f1) | Check GitHub commit history |


## Stage 5: React State and Interactive Inventory

In Stage 5, BrickStore was extended from a component-based LEGO inventory display into an interactive application using React state.

The inventory is managed through the `useState()` hook in `App.jsx`. Users can change the availability of individual LEGO sets and remove sets from the inventory.

Two main operations were implemented:

- **Availability toggle** — uses `map()` to update the selected LEGO set without mutating the original array.
- **Delete functionality** — uses `filter()` to remove a selected set from the inventory.

The inventory counter updates automatically whenever the state changes.

The initial inventory was also expanded from three to twelve LEGO sets. Product data was moved into `legoSets.js`, separating the inventory information from the React components.

Each LEGO set now includes additional information such as its category, set number, number of pieces, condition, availability, and price when available.

The original vertical inventory layout was replaced with a responsive card grid displaying three columns on desktop, two on tablets, and one on mobile devices.

Product images are stored locally in the `public/images/` directory, with individual folders organized by LEGO set number. Sets without available images display a placeholder.

A new component was introduced:

- **`SearchBar.jsx`** — provides a controlled search input that filters LEGO sets by name, category, or set number.

The application also displays the number of matching search results and an appropriate message when no sets match the search.

The existing BrickStore design, including pastel colors, floating LEGO bricks, glassmorphism-inspired elements, and the Light/Dark Mode switch, was preserved.

Inventory modifications are currently stored in React state and are reset when the page is refreshed.

### Testing

- Initial inventory renders twelve LEGO sets.
- Inventory counter displays 12 sets, 9 available.
- Availability checkbox updates the selected LEGO set.
- Delete button removes the selected set from the inventory.
- Inventory counters update automatically after state changes.
- Light/Dark Mode switch works correctly.
- Search by name, category, and set number returns matching sets.
- Search results counter updates dynamically.
- Searches without matching sets display an appropriate message.
- Available LEGO product images are displayed correctly.
- Sets without images display placeholders.
- Responsive layout: [record final testing results].
- `npm run lint`: [record result].
- `npm run build`: [record result].

### Project Status

- [x] Stage 1: Static HTML/CSS mockup
- [x] Stage 2: JavaScript data logic
- [x] Stage 3: Vite and React initialization
- [x] Stage 4: React components
- [x] Stage 5: React state and interactive inventory

## Stage 5 Checklist

| ID | Requirement | Where (permalink) | How to check |
|---|---|---|---|
| S5-R1 | Inventory is managed using React state | [App.jsx](https://github.com/square-cheerios/proiect_tw_lego/blob/main/frontend/src/App.jsx) | Check `useState(INITIAL_LEGO_SETS)` |
| S5-R2 | Availability is updated immutably | [App.jsx](https://github.com/square-cheerios/proiect_tw_lego/blob/main/frontend/src/App.jsx) | Check `handleToggle()` and the use of `map()` |
| S5-R3 | LEGO sets can be deleted immutably | [App.jsx](https://github.com/square-cheerios/proiect_tw_lego/blob/main/frontend/src/App.jsx) | Check `handleDelete()` and the use of `filter()` |
| S5-R4 | Child components receive callback functions through props | [LegoCard.jsx](https://github.com/square-cheerios/proiect_tw_lego/blob/main/frontend/src/components/LegoCard.jsx), [LegoList.jsx](https://github.com/square-cheerios/proiect_tw_lego/blob/main/frontend/src/components/LegoList.jsx) | Check `onToggle`, `onDelete` and the corresponding event handlers |
| S5-R5 | Inventory counters update dynamically | [App.jsx](https://github.com/square-cheerios/proiect_tw_lego/blob/main/frontend/src/App.jsx) | Toggle or delete a set and check the counter |
| S5-R6 | Interactive inventory controls work correctly | [LegoCard.jsx](https://github.com/square-cheerios/proiect_tw_lego/blob/main/frontend/src/components/LegoCard.jsx) | Test the availability checkbox and Delete button |
| S5-R7 | README and Stage 5 AI log updated | [README.md](https://github.com/square-cheerios/proiect_tw_lego/blob/main/README.md), [etapa-05.md](https://github.com/square-cheerios/proiect_tw_lego/blob/main/ai-log/etapa-05.md) | Read the documentation |
| S5-R8 | Stage 5 commit pushed to GitHub | [Commit history](https://github.com/square-cheerios/proiect_tw_lego/commits/main/) | Check the Stage 5 commit in GitHub history |

### Additional Features

The following features were implemented beyond the basic React state requirements:

- Expanded inventory containing twelve LEGO sets.
- Separate inventory data file (`legoSets.js`).
- Responsive three-column LEGO catalog.
- Product photographs and fallback placeholders.
- Real-time search by name, category, and set number.
- Dynamic search results counter.
- Improved empty-search messaging.
- React-controlled Light/Dark Mode.

Individual LEGO set pages and React Router integration are planned for future development.

## Stage 6: Data from a Mock REST API (useEffect)

In Stage 6, BrickStore was updated to retrieve its LEGO inventory from a local REST API instead of importing the inventory directly from a JavaScript file.

The application uses `json-server` to expose the 12 LEGO sets stored in `frontend/db.json` through the endpoint `GET /legoSets`.

### Implementation

- Installed `json-server@0.17.4` as a development dependency.
- Created `frontend/db.json`, containing the 12 LEGO sets previously defined in `legoSets.js`.
- Added the `npm run api` script to start the mock REST API on port `3001`.
- Created `frontend/src/api.js` to centralize HTTP requests using `fetch()`, `async/await`, and `res.ok` validation.
- Added `frontend/.env.example` to document the `VITE_API_URL` environment variable.
- Updated `App.jsx` to load inventory data using `useEffect()` and React state.
- Implemented loading, success, and error states.
- Preserved existing features, including searching, availability toggling, deleting items, and light/dark mode.

### Running the Application

The application requires two development servers running simultaneously.

**Terminal 1 — Mock REST API**

```bash
cd frontend
npm run api
```

The API is available at `http://localhost:3001/legoSets`.

**Terminal 2 — React Application**

```bash
cd frontend
npm run dev
```

The React application is available at `http://localhost:5173`.

### Testing

The following scenarios were tested successfully:

1. **Successful API response:** All 12 LEGO sets are loaded and displayed correctly.
2. **Loading state:** A four-second artificial API delay was introduced to verify the loading message.
3. **Error state:** The API server was stopped, and the application displayed an appropriate error message.
4. **Network request:** The browser's developer tools confirmed a successful `GET /legoSets` request with HTTP status `200`.
5. **Existing functionality:** Searching, availability toggling, and deleting LEGO sets continued to work.

### Data Persistence

Changes made through the React interface are currently stored only in component state. Deleting a LEGO set or changing its availability does not modify `db.json`.

Therefore, refreshing the page restores the inventory from the API. This behavior is intentional for Stage 6. Persistent modifications will be introduced in a later stage.


### Stage 6 Checklist

| ID | Requirement | Where (permalink) | How to check |
|---|---|---|---|
| S6-R1 | Mock REST API serves LEGO inventory | [db.json](https://github.com/square-cheerios/proiect_tw_lego/blob/747f7e3a4b3af9681c0c6d41f64c8b672ca477b1/frontend/db.json), [package.json](https://github.com/square-cheerios/proiect_tw_lego/blob/747f7e3a4b3af9681c0c6d41f64c8b672ca477b1/frontend/package.json) | Run `npm run api` and open `http://localhost:3001/legoSets` |
| S6-R2 | Inventory data is loaded from the API | [App.jsx](https://github.com/square-cheerios/proiect_tw_lego/blob/747f7e3a4b3af9681c0c6d41f64c8b672ca477b1/frontend/src/App.jsx) | Verify that `useEffect()` calls `fetchLegoSets()` instead of importing `INITIAL_LEGO_SETS` |
| S6-R3 | Loading state is implemented | [App.jsx](https://github.com/square-cheerios/proiect_tw_lego/blob/747f7e3a4b3af9681c0c6d41f64c8b672ca477b1/frontend/src/App.jsx) | Start the API with `--delay 4000` and refresh the page |
| S6-R4 | API errors are handled | [App.jsx](https://github.com/square-cheerios/proiect_tw_lego/blob/747f7e3a4b3af9681c0c6d41f64c8b672ca477b1/frontend/src/App.jsx) | Stop the API and refresh the page to display the error message |
| S6-R5 | HTTP requests are centralized and API URL is configurable | [api.js](https://github.com/square-cheerios/proiect_tw_lego/blob/747f7e3a4b3af9681c0c6d41f64c8b672ca477b1/frontend/src/api.js), [.env.example](https://github.com/square-cheerios/proiect_tw_lego/blob/747f7e3a4b3af9681c0c6d41f64c8b672ca477b1/frontend/.env.example) | Verify `fetch()`, `res.ok`, and `VITE_API_URL` |
| S6-R6 | README and AI usage log are updated | [README.md](https://github.com/square-cheerios/proiect_tw_lego/blob/747f7e3a4b3af9681c0c6d41f64c8b672ca477b1/README.md), [etapa-06.md](https://github.com/square-cheerios/proiect_tw_lego/blob/747f7e3a4b3af9681c0c6d41f64c8b672ca477b1/ai-log/etapa-06.md) | Review the Stage 6 documentation and AI log |
| S6-R7 | Stage 6 changes are committed and pushed | [Stage 6 commit](https://github.com/square-cheerios/proiect_tw_lego/commit/747f7e3a4b3af9681c0c6d41f64c8b672ca477b1) | Open the commit and inspect the changed files |



## Stage 7: Form and Validation

BrickStore now supports persistent CRUD operations through the
local JSON Server API.

### Features implemented
- Controlled LEGO set creation form using React state.
- Validation for required fields, set numbers, piece counts,
  prices, and duplicate set numbers.
- Additional validation limiting LEGO set names to 100 characters.
- POST requests for adding LEGO sets.
- PATCH requests for updating product availability.
- DELETE requests for removing LEGO sets.
- React state updates only after successful API responses.
- Error messages displayed directly in the interface.
- Form values preserved when an API request fails.
- Submit button disabled while saving.
- Automated testing support using `tw.json` and `data-testid`.

All inventory changes persist after refreshing the page.

## Project Status

- [x] Stage 1: HTML and CSS
- [x] Stage 2: UI improvements
- [x] Stage 3: React and Vite
- [x] Stage 4: React components
- [x] Stage 5: Production build
- [x] Stage 6: Mock API integration
- [x] Stage 7: Form and validation
- [ ] Stage 8: Routing and detail pages


## Stage 7 Checklist

| ID | Requirement | Where (permalink) | How to check |
|---|---|---|---|
| S7-R1 | Controlled form for adding LEGO sets | [AddLegoForm.jsx](https://github.com/square-cheerios/proiect_tw_lego/blob/011280dd0c048e4917d9b1c90547690922d24576/frontend/src/components/AddLegoForm.jsx) | Open the form and verify that input values are managed using React state |
| S7-R2 | Client-side validation before POST | [AddLegoForm.jsx](https://github.com/square-cheerios/proiect_tw_lego/blob/011280dd0c048e4917d9b1c90547690922d24576/frontend/src/components/AddLegoForm.jsx) | Submit invalid data and verify that an error appears without sending a POST request |
| S7-R3 | Persistent creation using POST | [api.js](https://github.com/square-cheerios/proiect_tw_lego/blob/011280dd0c048e4917d9b1c90547690922d24576/frontend/src/api.js), [App.jsx](https://github.com/square-cheerios/proiect_tw_lego/blob/011280dd0c048e4917d9b1c90547690922d24576/frontend/src/App.jsx) | Add a LEGO set, refresh the page and verify that it remains in the inventory |
| S7-R4 | Persistent availability updates and deletion using PATCH and DELETE | [api.js](https://github.com/square-cheerios/proiect_tw_lego/blob/011280dd0c048e4917d9b1c90547690922d24576/frontend/src/api.js), [App.jsx](https://github.com/square-cheerios/proiect_tw_lego/blob/011280dd0c048e4917d9b1c90547690922d24576/frontend/src/App.jsx) | Toggle availability or delete a LEGO set and verify persistence after refresh |
| S7-R5 | Submission state and API error handling | [AddLegoForm.jsx](https://github.com/square-cheerios/proiect_tw_lego/blob/011280dd0c048e4917d9b1c90547690922d24576/frontend/src/components/AddLegoForm.jsx) | Test with a delayed API and an unavailable API; verify the disabled button, error message and preserved values |
| S7-R6 | Automated testing configuration and selectors | [tw.json](https://github.com/square-cheerios/proiect_tw_lego/blob/011280dd0c048e4917d9b1c90547690922d24576/tw.json), [LegoCard.jsx](https://github.com/square-cheerios/proiect_tw_lego/blob/011280dd0c048e4917d9b1c90547690922d24576/frontend/src/components/LegoCard.jsx), [LegoList.jsx](https://github.com/square-cheerios/proiect_tw_lego/blob/011280dd0c048e4917d9b1c90547690922d24576/frontend/src/components/LegoList.jsx) | Check the configuration and data-testid attributes in the browser |
| S7-R7 | README and AI usage log updated | [README.md](https://github.com/square-cheerios/proiect_tw_lego/blob/011280dd0c048e4917d9b1c90547690922d24576/README.md), [etapa-07.md](https://github.com/square-cheerios/proiect_tw_lego/blob/011280dd0c048e4917d9b1c90547690922d24576/ai-log/etapa-07.md) | Review the Stage 7 documentation and AI log |
| S7-R8 | Stage 7 implementation committed and pushed | [Stage 7 commit](https://github.com/square-cheerios/proiect_tw_lego/commit/011280dd0c048e4917d9b1c90547690922d24576) | Open the commit and inspect the changed files |


## Stage 8: Routing and detail page

BrickStore now uses React Router for client-side navigation between the LEGO inventory (`/`), individual set details (`/legoSets/:id`), the About page (`/despre`), and a custom 404 page. A shared `Layout` component renders the navigation and common page structure with `Outlet`, while `NavLink` identifies the active route.

The detail page loads a LEGO set from the JSON Server API using its route parameter and displays product information, an image gallery, and an image lightbox. Invalid set IDs are handled with an error state. Component-specific styling has been migrated to CSS Modules, while `App.css` retains shared theme variables, global layout rules, and accessibility styles. The light/dark theme remains available.

### Running locally

From `frontend/`, install dependencies with `npm install`. Run the API with `npm run api` and the frontend in another terminal with `npm run dev`. The frontend is normally available at `http://localhost:5173` and the API at `http://localhost:3001`.

### Stage 8 verification

Check the inventory-to-detail navigation, browser Back button, refreshing `/legoSets/1`, missing set `/legoSets/999999`, unknown route `/unknown-page`, image gallery, dark mode, and the Stage 7 add/toggle/delete features. Run `npm run lint` and `npm run build` before committing.

### Stage 8 checklist

| ID | Requirement | Where (permalink) | How to check |
| --- | --- | --- | --- |
| S8-R1 | Header navigation without full page reload | `src/App.jsx`, `src/components/Layout.jsx` | Navigate between Inventory and About; inspect Network |
| S8-R2 | LEGO card links to details | `src/components/LegoCard.jsx`, `src/pages/LegoDetails.jsx` | Click a LEGO title |
| S8-R3 | Detail URL refresh and missing ID handling | `src/pages/LegoDetails.jsx` | Refresh `/legoSets/1`; visit `/legoSets/999999` |
| S8-R4 | Unknown route renders app 404 | `src/App.jsx`, `src/pages/NotFoundPage.jsx` | Visit `/unknown-page` |
| S8-R5 | Component-scoped CSS Modules | `src/components/`, `src/pages/`, `src/App.css` | Inspect CSS imports and shared styles |
| S8-R6 | Required `data-testid` attributes and detail route | `src/components/Layout.jsx`, `src/components/LegoCard.jsx`, `src/pages/LegoDetails.jsx`, `src/pages/NotFoundPage.jsx` | Inspect DOM / automated checks |
| S8-R7 | README and AI log | `README.md`, `ai-log/etapa-08.md` | Open both files |
| S8-R8 | Stage 8 commit published | Add commit URL after first push | Inspect GitHub commit history |

**Important:** Replace the file paths in the checklist with commit-pinned GitHub permalinks after pushing the Stage 8 implementation. Confirm that `tw.json` and all Stage 7/8 test IDs are retained.

## Status
- [x] Stage 7: form and validation
- [x] Stage 8: routing and detail page (implementation; final tests pending)
- [ ] Stage 9: own backend with Express

| ID | Cerință | Permalink |
|---|---|---|
| S8-R1 | React Router și rutele aplicației | [App.jsx](https://github.com/square-cheerios/proiect_tw_lego/blob/a1b6b2844f0c7397274373bd751834a41c4af134/frontend/src/App.jsx) |
| S8-R2 | Layout și navigare | [components/Layout.jsx](https://github.com/square-cheerios/proiect_tw_lego/blob/a1b6b2844f0c7397274373bd751834a41c4af134/frontend/src/components/Layout.jsx) |
| S8-R3 | Pagina inventarului | [pages/InventoryPage.jsx](https://github.com/square-cheerios/proiect_tw_lego/blob/a1b6b2844f0c7397274373bd751834a41c4af134/frontend/src/pages/InventoryPage.jsx) |
| S8-R4 | Pagina individuală LEGO | [pages/LegoDetails.jsx](https://github.com/square-cheerios/proiect_tw_lego/blob/a1b6b2844f0c7397274373bd751834a41c4af134/frontend/src/pages/LegoDetails.jsx) |
| S8-R5 | CSS Modules pentru carduri | [components/LegoCard.module.css](https://github.com/square-cheerios/proiect_tw_lego/blob/a1b6b2844f0c7397274373bd751834a41c4af134/frontend/src/components/LegoCard.module.css) |
| S8-R6 | CSS Modules pentru formular | [components/AddLegoForm.module.css](https://github.com/square-cheerios/proiect_tw_lego/blob/a1b6b2844f0c7397274373bd751834a41c4af134/frontend/src/components/AddLegoForm.module.css) |
| S8-R7 | Pagina About | [pages/AboutPage.jsx](https://github.com/square-cheerios/proiect_tw_lego/blob/a1b6b2844f0c7397274373bd751834a41c4af134/frontend/src/pages/AboutPage.jsx) |
| S8-R8 | Pagina 404 | [pages/NotFoundPage.jsx](https://github.com/square-cheerios/proiect_tw_lego/blob/a1b6b2844f0c7397274373bd751834a41c4af134/frontend/src/pages/NotFoundPage.jsx) |

## Stage 9: Own Backend with Express

BrickStore now uses a custom REST API built with Node.js and Express 5, replacing the previous json-server mock API.

### Implemented features

- Custom Express backend with modular routing.
- Five REST API endpoints for LEGO inventory management.
- Server-side validation and field whitelisting.
- Server-generated unique IDs.
- Duplicate LEGO set number validation.
- Centralized error handling.
- Appropriate HTTP status codes.
- CORS configuration for frontend-backend communication.
- Health check endpoint.
- Initial LEGO inventory loaded into server memory.
- Complete removal of json-server.
- Compatibility with the existing React frontend, React Router and CSS Modules.
- Preservation of Stage 7 and Stage 8 automated testing attributes.

### API endpoints

| Method | Endpoint | Description | Success status |
|---|---|---|---|
| GET | /health | Server health check | 200 |
| GET | /legoSets | Retrieve all LEGO sets | 200 |
| GET | /legoSets/:id | Retrieve a specific LEGO set | 200 |
| POST | /legoSets | Create a LEGO set | 201 |
| PATCH | /legoSets/:id | Partially update a LEGO set | 200 |
| DELETE | /legoSets/:id | Delete a LEGO set | 204 |

Invalid requests return HTTP 400, missing resources return HTTP 404, and internal server errors return HTTP 500.

### Backend structure

```text
backend/
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
└── src/
    ├── app.js
    ├── server.js
    ├── validation.js
    ├── data/
    │   └── initialLegoSets.json
    └── routes/
        └── legoSets.js
```

### How to run

Terminal 1 — Backend:

```bash
cd backend
npm ci
npm run dev
```

Backend: http://localhost:3001

Terminal 2 — Frontend:

```bash
cd frontend
npm ci
npm run dev
```

Frontend: http://localhost:5173

### API testing

The following commands can be executed in PowerShell using curl.exe.

```powershell
curl.exe -i http://localhost:3001/health

curl.exe -i http://localhost:3001/legoSets

$body = @{
    name = "Test Express LEGO"
    setNumber = "99998"
    category = "Test"
    pieces = 100
    price = 19.99
    condition = "new"
    available = $true
} | ConvertTo-Json

$body | curl.exe -i -X POST http://localhost:3001/legoSets -H "Content-Type: application/json" --data-binary "@-"
```

Replace 13 with the ID returned by the POST request.

```powershell
$id = 13

curl.exe -i "http://localhost:3001/legoSets/$id"

$patch = @{ available = $false } | ConvertTo-Json

$patch | curl.exe -i -X PATCH "http://localhost:3001/legoSets/$id" -H "Content-Type: application/json" --data-binary "@-"

curl.exe -i -X DELETE "http://localhost:3001/legoSets/$id"

curl.exe -i "http://localhost:3001/legoSets/$id"

'{}' | curl.exe -i -X POST http://localhost:3001/legoSets -H "Content-Type: application/json" --data-binary "@-"

curl.exe -i -H "Origin: http://localhost:5173" http://localhost:3001/health
```

### Validation and quality checks

- Valid CRUD requests tested using curl.
- Invalid requests correctly rejected.
- CORS response headers verified.
- Frontend connected to the Express backend.
- ESLint completed without errors or warnings.
- Production build completed successfully.
- json-server dependency removed.

### Data persistence

Data is currently stored in the backend's memory. Changes survive browser refreshes but are reset when the backend restarts. Permanent database persistence will be implemented in Stage 10 using MariaDB.

### Project Status

- [x] Stage 7: Form and validation
- [x] Stage 8: Routing and detail page
- [x] Stage 9: Own backend with Express
- [ ] Stage 10: MariaDB and full CRUD

### Stage 9 Checklist

| ID | Requirement | Where (permalink) | How to check |
|---|---|---|---|
| S9-R1 | Express backend starts on port 3001 | [package.json](https://github.com/square-cheerios/proiect_tw_lego/blob/38363de0ba56ea7007dceb62b530981f7a8bcca3/backend/package.json), [server.js](https://github.com/square-cheerios/proiect_tw_lego/blob/38363de0ba56ea7007dceb62b530981f7a8bcca3/backend/src/server.js) | Run `npm run dev` in backend/ and open `/health` |
| S9-R2 | All five REST routes return correct HTTP status codes | [legoSets.js](https://github.com/square-cheerios/proiect_tw_lego/blob/38363de0ba56ea7007dceb62b530981f7a8bcca3/backend/src/routes/legoSets.js) | Execute the curl commands from the README |
| S9-R3 | Invalid data returns HTTP 400 with a clear error message | [validation.js](https://github.com/square-cheerios/proiect_tw_lego/blob/38363de0ba56ea7007dceb62b530981f7a8bcca3/backend/src/validation.js) | Send a POST request with an empty name or body |
| S9-R4 | React frontend works without json-server | [package.json](https://github.com/square-cheerios/proiect_tw_lego/blob/38363de0ba56ea7007dceb62b530981f7a8bcca3/frontend/package.json), [api.js](https://github.com/square-cheerios/proiect_tw_lego/blob/38363de0ba56ea7007dceb62b530981f7a8bcca3/frontend/src/api.js) | Run Express and React; test add, toggle, delete and refresh |
| S9-R5 | CORS is configured correctly | [app.js](https://github.com/square-cheerios/proiect_tw_lego/blob/38363de0ba56ea7007dceb62b530981f7a8bcca3/backend/src/app.js) | Check the CORS response header and browser console |
| S9-R6 | README and Stage 9 AI log updated | [README.md](https://github.com/square-cheerios/proiect_tw_lego/blob/38363de0ba56ea7007dceb62b530981f7a8bcca3/README.md), [etapa-09.md](https://github.com/square-cheerios/proiect_tw_lego/blob/38363de0ba56ea7007dceb62b530981f7a8bcca3/ai-log/etapa-09.md) | Read the documentation |
| S9-R7 | Stage 9 implementation committed and pushed | [Stage 9 commit](https://github.com/square-cheerios/proiect_tw_lego/commit/38363de0ba56ea7007dceb62b530981f7a8bcca3) | Inspect the GitHub commit history |

## Stage 10: MariaDB and full CRUD

BrickStore now uses a persistent MariaDB database running in a Docker container, replacing the previous in-memory storage.

### Implemented features

- MariaDB 11.4 running through Docker Compose.
- Persistent storage using Docker volumes.
- Three relational tables: users, categories and legoSets.
- Primary and foreign keys, ENUM and BOOLEAN fields.
- Initial inventory containing twelve LEGO sets.
- Database connection pool using mysql2 and dotenv.
- Parameterized SQL queries.
- LEFT JOIN queries for retrieving category names.
- Dynamic category selection.
- Reusable form for adding and editing LEGO sets.
- Full CRUD functionality.
- Edit and Delete actions on the product detail page.
- Server-side validation and foreign key error handling.
- Preservation of the existing design, image gallery and dark mode.
- Updated automated testing configuration.

### How to run

Terminal 1 — Database (repository root):

```powershell
Copy-Item .env.example .env
docker compose up -d
docker compose ps
```

Wait until the database container is healthy.

Terminal 2 — Backend:

```powershell
cd backend
Copy-Item .env.example .env
npm ci
npm run dev
```

Terminal 3 — Frontend:

```powershell
cd frontend
npm ci
npm run dev
```

The environment files only need to be created during the initial setup. Database credentials must match in both files.

- Frontend: http://localhost:5173
- Backend: http://localhost:3001
- MariaDB: localhost:3306

### Testing results

- Full CRUD operations: passed.
- Category selection and display: passed.
- Persistence after backend restart: passed.
- Persistence after container restart: passed.
- Foreign key validation: passed.
- SQL injection protection: passed.
- Database reset: passed.
- ESLint: 0 errors and 0 warnings.
- Vite production build: successful (740 ms, 43 modules transformed).

### Database reset

```powershell
docker compose down -v
docker compose up -d
docker compose ps
```

This operation deletes all database changes and restores the twelve original LEGO sets from database/schema.sql. The backend must be restarted after the database becomes healthy.

### Project Status

- [x] Stage 1: Static HTML/CSS mockup
- [x] Stage 2: JavaScript data logic
- [x] Stage 3: Vite and React initialization
- [x] Stage 4: React components
- [x] Stage 5: React state and interactive inventory
- [x] Stage 6: Mock REST API
- [x] Stage 7: Form and validation
- [x] Stage 8: Routing and detail page
- [x] Stage 9: Own backend with Express
- [x] Stage 10: MariaDB and full CRUD
- [ ] Stage 11: Authentication with JWT

### Stage 10 Checklist

| ID | Requirement | Where (permalink) | How to check |
|---|---|---|---|
| S10-R1 | Three tables with primary and foreign keys | [schema.sql](https://github.com/square-cheerios/proiect_tw_lego/blob/79e5e14285e247e4e6fc17a01d445469d48b41bc/database/schema.sql) | Inspect the database schema |
| S10-R2 | Data survives server and container restart | [docker-compose.yml](https://github.com/square-cheerios/proiect_tw_lego/blob/79e5e14285e247e4e6fc17a01d445469d48b41bc/docker-compose.yml), [db.js](https://github.com/square-cheerios/proiect_tw_lego/blob/79e5e14285e247e4e6fc17a01d445469d48b41bc/backend/src/db.js) | Add a LEGO set, restart both services and refresh |
| S10-R3 | List shows category names via LEFT JOIN | [legoSets.js](https://github.com/square-cheerios/proiect_tw_lego/blob/79e5e14285e247e4e6fc17a01d445469d48b41bc/backend/src/routes/legoSets.js), [LegoCard.jsx](https://github.com/square-cheerios/proiect_tw_lego/blob/79e5e14285e247e4e6fc17a01d445469d48b41bc/frontend/src/components/LegoCard.jsx) | Open inventory and inspect categories |
| S10-R4 | Add, edit, toggle and delete from the UI | [AddLegoForm.jsx](https://github.com/square-cheerios/proiect_tw_lego/blob/79e5e14285e247e4e6fc17a01d445469d48b41bc/frontend/src/components/AddLegoForm.jsx), [InventoryPage.jsx](https://github.com/square-cheerios/proiect_tw_lego/blob/79e5e14285e247e4e6fc17a01d445469d48b41bc/frontend/src/pages/InventoryPage.jsx), [LegoDetails.jsx](https://github.com/square-cheerios/proiect_tw_lego/blob/79e5e14285e247e4e6fc17a01d445469d48b41bc/frontend/src/pages/LegoDetails.jsx) | Test all CRUD operations |
| S10-R5 | Parameterized SQL queries prevent SQL injection | [legoSets.js](https://github.com/square-cheerios/proiect_tw_lego/blob/79e5e14285e247e4e6fc17a01d445469d48b41bc/backend/src/routes/legoSets.js) | Inspect SQL parameters and test SQL injection input |
| S10-R6 | Environment credentials are excluded from Git; application uses a non-root database user | [.gitignore](https://github.com/square-cheerios/proiect_tw_lego/blob/79e5e14285e247e4e6fc17a01d445469d48b41bc/.gitignore), [.env.example](https://github.com/square-cheerios/proiect_tw_lego/blob/79e5e14285e247e4e6fc17a01d445469d48b41bc/backend/.env.example) | Inspect repository files and database configuration |
| S10-R7 | Docker Compose starts and resets the database | [docker-compose.yml](https://github.com/square-cheerios/proiect_tw_lego/blob/79e5e14285e247e4e6fc17a01d445469d48b41bc/docker-compose.yml), [schema.sql](https://github.com/square-cheerios/proiect_tw_lego/blob/79e5e14285e247e4e6fc17a01d445469d48b41bc/database/schema.sql) | Run docker compose down -v and docker compose up -d |
| S10-R8 | README Stage 10 section and AI log | [README.md](https://github.com/square-cheerios/proiect_tw_lego/blob/main/README.md#stage-10-mariadb-and-full-crud), [etapa-10.md](https://github.com/square-cheerios/proiect_tw_lego/blob/79e5e14285e247e4e6fc17a01d445469d48b41bc/ai-log/etapa-10.md) | Read the documentation |
| S10-R9 | Stage 10 implementation committed and pushed | [Stage 10 commit](https://github.com/square-cheerios/proiect_tw_lego/commit/79e5e14285e247e4e6fc17a01d445469d48b41bc) | Inspect GitHub commit history |

## Stage 11: Authentication with JWT

BrickStore now supports user registration, authentication and individual LEGO inventories. Every LEGO set belongs to a specific user, and all inventory operations require authentication.

### Implemented features

- User registration and login.
- Password hashing using bcryptjs with a cost factor of 10.
- JWT authentication with a two-hour token expiration.
- JWT secret configured through environment variables.
- Authentication middleware for protected API routes.
- User ownership enforced through parameterized SQL queries.
- Separate LEGO inventories for different users.
- User ID obtained exclusively from the verified JWT.
- React authentication context and protected routes.
- Login and Register pages.
- Session persistence after browser refresh.
- Automatic logout when the API rejects an invalid or expired token.
- Username and Logout button displayed in the application header.
- Preservation of the existing CRUD functionality, design, image gallery and dark mode.

### Authentication endpoints

| Method | Endpoint | Description | Success status |
|---|---|---|---|
| POST | /auth/register | Create a user account | 201 |
| POST | /auth/login | Authenticate a user | 200 |
| GET | /auth/me | Retrieve the authenticated user | 200 |

All five CRUD endpoints under /legoSets require a valid JWT provided through the Authorization: Bearer header.

### Demo accounts

| Name | Email | Password | Initial inventory |
|---|---|---|---|
| Ana Demo | ana@brickstore.local | parola123 | 6 LEGO sets |
| Bogdan Demo | bogdan@brickstore.local | parola123 | 6 LEGO sets |

These accounts are intended exclusively for development and testing.

Newly registered users start with an empty inventory.

### JWT configuration

The backend/.env file requires the following additional environment variables:

- JWT_SECRET: a randomly generated secret containing at least 32 characters.
- JWT_EXPIRES_IN: 2h.

Generate a secure secret from the backend directory:

```powershell
node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
```

The actual secret must never be committed to GitHub.

### Running the application

Terminal 1 — Database:

```powershell
docker compose up -d
docker compose ps
```

Wait until the database container becomes healthy.

Terminal 2 — Backend:

```powershell
cd backend
npm ci
npm run dev
```

Terminal 3 — Frontend:

```powershell
cd frontend
npm ci
npm run dev
```

The application is available at http://localhost:5173.

For a fresh installation, create the environment files from their corresponding .env.example files and configure the database credentials and JWT secret.

When upgrading an existing Stage 10 database, reset the development database using docker compose down -v followed by docker compose up -d. This deletes existing database changes and initializes the Stage 11 demo accounts.

### Security and testing

- Passwords are stored exclusively as bcrypt hashes.
- Password hashes are never returned to the frontend.
- Incorrect passwords and unknown email addresses return the same HTTP 401 error.
- Missing or invalid JWT tokens return HTTP 401.
- Users can access only their own LEGO sets.
- Reading, updating or deleting another user's LEGO set returns HTTP 404.
- Client-provided user IDs are ignored.
- Login sessions survive browser refresh.
- Logout removes the stored authentication token.
- Existing CRUD functionality remains operational.
- ESLint and production build complete successfully.

JWT tokens are stored in localStorage for simplicity, as permitted by the project requirements. Production applications may prefer secure HTTP-only cookies to reduce token exposure to client-side scripts.

### Project Status

- [x] Stage 1: Static HTML/CSS mockup
- [x] Stage 2: JavaScript data logic
- [x] Stage 3: Vite
### Stage 11 Checklist

| ID | Requirement | Where (permalink) | How to check |
|---|---|---|---|
| S11-R1 | Registration creates an account; passwords are stored as bcrypt hashes | [auth.js](https://github.com/square-cheerios/proiect_tw_lego/blob/d10cfe4a683a508164ab15ba0244797078c6ebc4/backend/src/routes/auth.js) | Register a user and inspect parola_hash in MariaDB |
| S11-R2 | Incorrect login returns HTTP 401 with a generic error message | [auth.js](https://github.com/square-cheerios/proiect_tw_lego/blob/d10cfe4a683a508164ab15ba0244797078c6ebc4/backend/src/routes/auth.js) | Test an incorrect password and an unknown email |
| S11-R3 | Protected routes return HTTP 401 without a valid token | [app.js](https://github.com/square-cheerios/proiect_tw_lego/blob/d10cfe4a683a508164ab15ba0244797078c6ebc4/backend/src/app.js), [auth.js](https://github.com/square-cheerios/proiect_tw_lego/blob/d10cfe4a683a508164ab15ba0244797078c6ebc4/backend/src/middleware/auth.js) | Send a request without a token and with an invalid token |
| S11-R4 | Two users have separate inventories | [legoSets.js](https://github.com/square-cheerios/proiect_tw_lego/blob/d10cfe4a683a508164ab15ba0244797078c6ebc4/backend/src/routes/legoSets.js) | Log in as Ana and Bogdan and compare inventories |
| S11-R5 | Reading, updating or deleting another user's LEGO set returns HTTP 404 | [legoSets.js](https://github.com/square-cheerios/proiect_tw_lego/blob/d10cfe4a683a508164ab15ba0244797078c6ebc4/backend/src/routes/legoSets.js) | Test unauthorized GET, PATCH and DELETE requests |
| S11-R6 | User ID comes exclusively from req.user.id | [legoSets.js](https://github.com/square-cheerios/proiect_tw_lego/blob/d10cfe4a683a508164ab15ba0244797078c6ebc4/backend/src/routes/legoSets.js), [auth.js](https://github.com/square-cheerios/proiect_tw_lego/blob/d10cfe4a683a508164ab15ba0244797078c6ebc4/backend/src/middleware/auth.js) | Inspect ownership checks and verify that client-provided user IDs are ignored |
| S11-R7 | Refresh preserves the session and logout closes it | [AuthContext.jsx](https://github.com/square-cheerios/proiect_tw_lego/blob/d10cfe4a683a508164ab15ba0244797078c6ebc4/frontend/src/auth/AuthContext.jsx), [ProtectedRoute.jsx](https://github.com/square-cheerios/proiect_tw_lego/blob/d10cfe4a683a508164ab15ba0244797078c6ebc4/frontend/src/auth/ProtectedRoute.jsx), [api.js](https://github.com/square-cheerios/proiect_tw_lego/blob/d10cfe4a683a508164ab15ba0244797078c6ebc4/frontend/src/api.js), [Layout.jsx](https://github.com/square-cheerios/proiect_tw_lego/blob/d10cfe4a683a508164ab15ba0244797078c6ebc4/frontend/src/components/Layout.jsx) | Log in, refresh the page and log out |
| S11-R8 | README Stage 11 section and AI log | [README.md](https://github.com/square-cheerios/proiect_tw_lego/blob/d10cfe4a683a508164ab15ba0244797078c6ebc4/README.md), [etapa-11.md](https://github.com/square-cheerios/proiect_tw_lego/blob/d10cfe4a683a508164ab15ba0244797078c6ebc4/ai-log/etapa-11.md) | Read the documentation |
| S11-R9 | Stage 11 implementation committed and pushed | [Stage 11 commit](https://github.com/square-cheerios/proiect_tw_lego/commit/d10cfe4a683a508164ab15ba0244797078c6ebc4) | Inspect GitHub commit history |

## Stage 12: Docker Compose

BrickStore is now fully containerized using Docker Compose. The entire application can be built and started using a single command, without requiring a local Node.js or MariaDB installation.

### Implemented features

- Docker Compose configuration with three services: database, backend and frontend.
- MariaDB 11.4 with persistent volume storage.
- Backend container based on Node.js 22 Alpine.
- Backend execution as a non-root user.
- Database connection retry mechanism.
- MariaDB healthcheck and controlled service startup order.
- Multi-stage Docker build for the React frontend.
- Production frontend served by Nginx.
- React Router support through the Nginx try_files directive.
- VITE_API_URL configured as a build argument.
- Environment-based configuration for database credentials, JWT secret and published ports.
- Internal Docker networking between the backend and database.
- Database port isolated from the host.
- Docker ignore files excluding local dependencies and sensitive environment files.
- Preservation of all authentication, authorization and CRUD features from previous stages.

### Application architecture

| Service | Technology | Port |
|---|---|---|
| db | MariaDB 11.4 | 3306 (internal) |
| backend | Node.js 22 and Express | 3001 |
| frontend | React and Nginx | 8080 |

### Prerequisites

- Docker Desktop or Docker Engine with Docker Compose.
- Git.

A local Node.js or MariaDB installation is not required.

### Quick start

Clone the repository:

```bash
git clone https://github.com/square-cheerios/proiect_tw_lego.git
cd proiect_tw_lego
```

Create the environment file.

Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

Linux/macOS:

```bash
cp .env.example .env
```

The example credentials and JWT secret are intended for local evaluation only. Replace them with secure values for any non-demo deployment.

Build and start all services:

```bash
docker compose up --build -d
```

Check the container status:

```bash
docker compose ps
```

### Application URLs

- Frontend: http://localhost:8080
- Backend API: http://localhost:3001
- Health endpoint: http://localhost:3001/health

### Demo accounts

| Name | Email | Password |
|---|---|---|
| Ana Demo | ana@brickstore.local | parola123 |
| Bogdan Demo | bogdan@brickstore.local | parola123 |

Each demonstration account has its own inventory.

### Docker commands

| Command | Description |
|---|---|
| docker compose up --build -d | Build and start all services |
| docker compose up -d | Start existing services |
| docker compose ps | Display container status |
| docker compose logs -f backend | Display backend logs |
| docker compose logs -f frontend | Display frontend logs |
| docker compose down | Stop services while preserving data |
| docker compose down -v | Stop services and permanently reset database data |

### Testing results

- Backend and frontend Docker images built successfully.
- All three containers started successfully.
- MariaDB healthcheck passed.
- Frontend accessible on port 8080.
- Authentication and inventory operations functional.
- React Router detail pages support direct access and browser refresh.
- Database data persists after stopping and restarting the Compose stack.

### Security

Database credentials and JWT configuration are managed using environment variables.

The actual .env file is excluded from Git. The repository contains only .env.example with demonstration configuration values.

The database is accessible through the internal Docker network and does not expose its port to the host.

### Project Status

- [x] Stage 1: Static HTML/CSS mockup
- [x] Stage 2: JavaScript data logic
- [x] Stage 3: Vite and React initialization
- [x] Stage 4: React components
- [x] Stage 5: React state and interactive inventory
- [x] Stage 6: Mock REST API
- [x] Stage 7: Form and validation
- [x] Stage 8: Routing and detail page
- [x] Stage 9: Own backend with Express
- [x] Stage 10: MariaDB and full CRUD
- [x] Stage 11: Authentication with JWT
- [x] Stage 12: Docker Compose
- [ ] Stage 13: Final presentation

### Stage 12 Checklist

| ID | Requirement | Where (permalink) | How to check |
|---|---|---|---|
| S12-R1 | On a clean clone, Docker Compose builds and starts all three services | [docker-compose.yml](https://github.com/square-cheerios/proiect_tw_lego/blob/3b6c4856fa97dd0c5e7944d99c6eadb6f311a0bf/docker-compose.yml), [backend/Dockerfile](https://github.com/square-cheerios/proiect_tw_lego/blob/3b6c4856fa97dd0c5e7944d99c6eadb6f311a0bf/backend/Dockerfile), [frontend/Dockerfile](https://github.com/square-cheerios/proiect_tw_lego/blob/3b6c4856fa97dd0c5e7944d99c6eadb6f311a0bf/frontend/Dockerfile) | Clone repository, copy .env.example to .env and run docker compose up --build -d |
| S12-R2 | Application opens on port 8080 and authentication works | [docker-compose.yml](https://github.com/square-cheerios/proiect_tw_lego/blob/3b6c4856fa97dd0c5e7944d99c6eadb6f311a0bf/docker-compose.yml) | Open localhost:8080 and log in |
| S12-R3 | Refreshing a detail page does not return an Nginx 404 | [frontend/nginx.conf](https://github.com/square-cheerios/proiect_tw_lego/blob/3b6c4856fa97dd0c5e7944d99c6eadb6f311a0bf/frontend/nginx.conf) | Open /legoSets/1 and refresh |
| S12-R4 | Data survives Docker Compose shutdown and restart | [docker-compose.yml](https://github.com/square-cheerios/proiect_tw_lego/blob/3b6c4856fa97dd0c5e7944d99c6eadb6f311a0bf/docker-compose.yml) | Create a LEGO set, run docker compose down and up -d, then check inventory |
| S12-R5 | Repository contains .env.example but not .env | [.env.example](https://github.com/square-cheerios/proiect_tw_lego/blob/3b6c4856fa97dd0c5e7944d99c6eadb6f311a0bf/.env.example), [.gitignore](https://github.com/square-cheerios/proiect_tw_lego/blob/3b6c4856fa97dd0c5e7944d99c6eadb6f311a0bf/.gitignore) | Inspect repository file list |
| S12-R6 | Both package-lock.json files are committed | [backend/package-lock.json](https://github.com/square-cheerios/proiect_tw_lego/blob/3b6c4856fa97dd0c5e7944d99c6eadb6f311a0bf/backend/package-lock.json), [frontend/package-lock.json](https://github.com/square-cheerios/proiect_tw_lego/blob/3b6c4856fa97dd0c5e7944d99c6eadb6f311a0bf/frontend/package-lock.json) | Inspect backend and frontend directories |
| S12-R7 | README Stage 12 section and AI log | [README.md](https://github.com/square-cheerios/proiect_tw_lego/blob/3b6c4856fa97dd0c5e7944d99c6eadb6f311a0bf/README.md), [ai-log/etapa-12.md](https://github.com/square-cheerios/proiect_tw_lego/blob/3b6c4856fa97dd0c5e7944d99c6eadb6f311a0bf/ai-log/etapa-12.md) | Read project documentation |
| S12-R8 | Stage 12 implementation committed and pushed | [Stage 12 commit](https://github.com/square-cheerios/proiect_tw_lego/commit/3b6c4856fa97dd0c5e7944d99c6eadb6f311a0bf) | Inspect GitHub commit history |