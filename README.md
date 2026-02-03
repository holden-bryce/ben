# Ben Amoruso Portfolio

Professional portfolio website for Ben Amoruso, University of Michigan Ross School of Business student focused on real estate private equity and data-driven investing.

## Features

- **Responsive Portfolio Homepage** - Clean, professional design with Michigan Ross branding
- **Egg Valuation Game** - Interactive satire on valuation and negotiation with escalating dialogue
- **Ball Physics Simulation** - Real-time physics engine with gravity, collisions, and trampoline mechanics
- **Python Physics Utilities** - Command-line tools for physics calculations and trajectory analysis

## Tech Stack

- **Frontend**: Vanilla HTML5, CSS3, JavaScript (ES6+)
- **Design System**: CSS Custom Properties for consistent theming
- **Physics Engine**: HTML5 Canvas with custom collision detection
- **Python Utilities**: Pure Python 3 (no external dependencies)
- **Development**: Simple static site (no build process required)

## Project Structure

```
project_underscore/
├── index.html                  # Main portfolio homepage
├── package.json                # Dev server configuration
├── README.md                   # This file
│
├── src/
│   ├── pages/
│   │   ├── egg-value-game/
│   │   │   ├── index.html      # Egg game page
│   │   │   ├── game.js         # Game logic (~150 lines)
│   │   │   └── game.css        # Game styling
│   │   │
│   │   └── ball-physics/
│   │       ├── index.html      # Ball simulation page
│   │       ├── simulation.js   # Physics engine
│   │       └── simulation.css  # Simulation styling
│   │
│   ├── styles/
│   │   ├── variables.css       # Design tokens (colors, spacing, etc.)
│   │   ├── components.css      # Reusable component styles
│   │   └── main.css            # Main stylesheet
│   │
│   └── assets/
│       └── images/             # Future image assets
│
└── utils/
    └── physics/
        ├── balls.py            # Python physics calculations
        └── README.md           # Python utilities documentation
```

## Getting Started

### Prerequisites

- Modern web browser (Chrome, Firefox, Safari, Edge)
- Node.js (for development server) - optional
- Python 3.x (for physics utilities) - optional

### Installation

1. Clone the repository:
```bash
git clone https://github.com/benamoruso/project_underscore.git
cd project_underscore
```

2. No build step required! Open `index.html` directly in your browser, or:

3. (Optional) Use a development server:
```bash
npm run dev
```

This will serve the site locally at `http://localhost:3000`

### Development

The project uses a simple static site architecture:
- No compilation or transpilation needed
- CSS imports are handled natively by the browser
- JavaScript is vanilla ES6+ (no frameworks)
- Changes are reflected immediately on refresh

### Using Python Utilities

Run physics calculations from the command line:

```bash
cd utils/physics
python balls.py
```

See [utils/physics/README.md](utils/physics/README.md) for detailed documentation.

## Design System

The portfolio uses CSS Custom Properties for consistent theming:

### Color Palette
- **Primary**: `#C8B37E` (Gold)
- **Background**: `#062B1F`, `#073226` (Dark greens)
- **Text**: `#F5F1E6` (Off-white)

### Typography
- **Display Font**: Playfair Display (headings)
- **Body Font**: Inter (paragraphs, UI)

### Spacing Scale
- XS: 8px
- SM: 16px
- MD: 24px
- LG: 32px
- XL: 48px
- 2XL: 64px
- 3XL: 80px

All design tokens are defined in [src/styles/variables.css](src/styles/variables.css).

## Projects

### Egg Valuation Game
An interactive satire that demonstrates escalating negotiation dynamics through a humorous egg counting scenario. Features:
- 4 stages of escalation
- Dynamic dialogue system
- Visual effects (shake, pulse, color changes)
- State management without frameworks

### Ball Physics Simulation
A real-time physics demonstration showcasing:
- Gravity simulation with adjustable strength
- Ball-to-ball collision detection and response
- Trampoline mechanics with super bounce
- Canvas-based rendering with visual effects
- Click-to-add interaction

## Deployment

This is a static site that can be deployed to any web host:

### GitHub Pages
```bash
# Push to gh-pages branch
git add .
git commit -m "Deploy to GitHub Pages"
git push origin main
```

Enable GitHub Pages in repository settings.

### Netlify / Vercel
Simply connect your GitHub repository and deploy. No build configuration needed.

### Traditional Web Hosting
Upload all files to your web server via FTP/SFTP. Ensure `index.html` is in the root directory.

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

Uses modern CSS features (custom properties, grid, flexbox) - no IE11 support.

## Accessibility

- Semantic HTML structure
- ARIA labels where appropriate
- Keyboard navigation support
- `:focus-visible` styling
- `prefers-reduced-motion` media query
- Sufficient color contrast ratios

## Performance

- No external dependencies (beyond Google Fonts)
- Minimal CSS (~300 lines per page)
- Vanilla JavaScript (no framework overhead)
- Fast loading times (<100ms)
- Optimized for mobile devices

## Contact

**Ben Amoruso**
- Email: benamoruso@umich.edu
- Phone: (631) 800-6311
- LinkedIn: [linkedin.com/in/benamoruso](https://linkedin.com/in/benamoruso)
- GitHub: [github.com/benamoruso](https://github.com/benamoruso)

## License

MIT License - feel free to use this code for your own portfolio with attribution.

---

Built with care by Ben Amoruso | University of Michigan Ross School of Business
