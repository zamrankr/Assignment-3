# Campus Admin — React Dashboard

University Assignment 03: a frontend-only dashboard built with React.js, Vite and plain CSS.

## Run in VS Code

1. Extract the ZIP and open the `university-dashboard` folder in VS Code.
2. Install Node.js 22 LTS (or another supported recent Node.js release) if necessary.
3. Open Terminal → New Terminal.
4. Run:

   ```bash
   npm install
   npm run dev
   ```

5. Open the local URL shown by Vite (usually http://localhost:5173).

Stop the server with Ctrl+C. Internet is required for the initial npm install, but the app uses no external assets or services when running.

## Theme

The dashboard uses a dark charcoal and crimson color palette, with Space Grotesk for headings and Inter for body text. Both fonts are bundled locally with their respective OFL licenses. The interface features a left-side navigation panel, a compact statistics section, a two-column user directory, and a notification system, providing a clean and responsive user experience.

## Assignment requirements

| Requirement | Implementation |
| --- | --- |
| Show dummy data | Eight fictional accounts in `src/data.js` |
| Show user data | User management cards and recent users table |
| Create graphs | CSS registration bars, segmented access bar and horizontal role bars |
| Change role | Admin / Editor / User dropdown in View profile |
| Change access | Enabled / Disabled dropdown in View profile |
| Update information | Edit name, email, city and phone |
| Manage changes | React useState; changes last until the page is refreshed |

### Demonstration

1. Start on Overview and observe the computed totals and registration/access charts.
2. Open Users and search or filter by role or access.
3. Open a user profile. Edit a name, role or access; select Save changes.
4. Return to Overview or Analytics to see updated statistics.
5. Refresh the browser to verify that the original dummy data is restored.
6. Try entering an email already assigned to another user. The form rejects duplicates.
7. Cancel an edit to discard unsaved changes.

All data is fictional. This is an admin-view simulation, not an authenticated application. Role/access settings are stored in React state and reflected in the interface and charts; they do not enforce real security or sign-in restrictions. Changes last until the page is refreshed.

## Project structure

```
src/
├── main.jsx        Starts React
├── App.jsx         Main state and navigation
├── Dashboard.jsx   Overview, analytics and graphs
├── Users.jsx       User cards, filters and edit form
├── data.js         Dummy users and helper functions
└── App.css        Styling and responsive layout
```

## Tests and build

```bash
npm test
npm run build
npm run preview
```

The tests cover statistics, combined filters, updating information/role/access and chart counts. The production build is created in `dist/`. There are no external UI or chart libraries.
