# Previous Typography Configuration (Rollback Reference)

- **Rollback Git Commit:** `fadbfc7`
- **Rollback Git Tag:** `pre-libre-caslon-typography`

To revert the Libre Caslon Display typography migration back to the previous Anton + Bodoni Moda Italic + Cormorant Garamond pairing:

```bash
git checkout pre-libre-caslon-typography -- src/
```

Or revert the migration commit directly with `git revert <commit-sha>`.

## Previous `src/app/globals.css` Typography Rules

```css
@import url('https://fonts.googleapis.com/css2?family=Anton&family=Bodoni+Moda:ital,opsz,wght@0,6..96,400..900;1,6..96,400..900&family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400;1,500;1,600&family=DM+Sans:ital,opsz,wght@0,9..40,100..1000;1,9..40,100..1000&family=Rouge+Script&display=swap');

@theme {
  --font-display: "Anton", Impact, sans-serif;
  --font-editorial: "Bodoni Moda", Georgia, serif;
  --font-cormorant: "Cormorant Garamond", Garamond, Georgia, serif;
  --font-rouge: "Rouge Script", cursive;
  --font-sans: "DM Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
}

.font-display {
  font-family: "Anton", Impact, sans-serif;
  font-weight: 400;
  letter-spacing: -0.015em;
  text-transform: uppercase;
  line-height: 0.95;
}

.font-editorial {
  font-family: "Bodoni Moda", Georgia, serif;
  font-style: italic;
  font-weight: 400;
  text-transform: none;
}

.font-cormorant {
  font-family: "Cormorant Garamond", Garamond, Georgia, serif;
}

.font-rouge {
  font-family: "Rouge Script", cursive;
}

.font-body {
  font-family: "DM Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
}
```
