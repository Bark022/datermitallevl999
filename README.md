# The Classified Terminal & Digital Grimoire of Sins

An immersive, lore-rich web experience combining retro analog interfaces, interactive storytelling, and dark gothic themes. This project is divided into two main components: The **Hadal Division Classified Terminal** and **The Digital Grimoire of Sins**.

## 📖 Overview

The application is built entirely using vanilla Web Technologies (HTML5, CSS3, JavaScript) to ensure high performance and precise control over complex visual effects. It avoids heavy frameworks in favor of custom CSS animations, DOM manipulation, and interactive state management.

### Part 1: Hadal Division Classified Terminal (`index.html`)
A highly atmospheric, CRT-styled monitor interface representing a classified database terminal.
- **Hardware Aesthetic**: Designed to look like a physical machine with glowing LEDs, an analog bezel, side displays (Signal, Radiation, Depth), and physical buttons.
- **CRT & Screen Effects**: Features scanlines, screen curvature, edge glow, text flickering, and an alien scrolling ticker.
- **Document Management System**: A functional OS interface containing classified documents. 
  - **Redaction System**: Hovering over blacked-out text reveals sensitive information.
  - **Power-Cycle Transitions**: Switching documents triggers a blackout and reboot sequence of the terminal screen.
  - **Rich Content**: Supports warning blocks, annotations, footnotes, and entity images (e.g., Z-367 "Pandemonium").
- **Hadal A.I. Advisor**: An automated console that occasionally boots up to provide atmospheric, eerie status updates using a typewriter effect.
- **The CuriousLight Event**: A hidden interaction triggered by a near-invisible toggle button. The terminal physical body slides away, revealing a celestial entity (CuriousLight). The entity asks psychological/moral questions, tracks the user's choices (Evil, Hope, Lay) on a HUD, and judges them (Devil, Wanderer, Fallen, Sinner) before throwing a book and redirecting them to Part 2.

### Part 2: The Digital Grimoire of Sins (`grimoire.html`)
A dark, interactive codex cataloging the "Seven Deadly Sins," accessed after the CuriousLight judgment.
- **Immersive Book UI**: A gothic book interface with a Table of Contents and dedicated chapters for different entities. Ambient lighting changes based on the chapter being read.
- **Interactive Sin Pages**:
  - **III. Pride (Dozer)**: Features a radiant gold theme with falling golden dust particles (Canvas API) and a floating, glowing entity.
  - **VII. Sloth (Litany)**: Features an inactivity mechanic. If the user stops interacting with the page, the screen gradually blurs and darkens as if falling asleep. The user must click a "WAKE UP" button to restore vision.
- **Future Expansion**: Infrastructure is in place to expand to the remaining sins (Lust, Wrath, Envy, Gluttony, Greed), each with unique interactive visual behaviors.

## 🛠️ Technology Stack

- **HTML5**: Semantic structure, UI layout.
- **CSS3 (Vanilla)**: 
  - Extensive use of CSS Variables (`--colors`, `--fonts`) for theming.
  - Advanced CSS Animations and Keyframes (flicker, floating, fading, CRT scanlines).
  - CSS Grid and Flexbox for responsive, complex component layouts.
  - Visual filters (`blur`, `drop-shadow`, `contrast`).
- **JavaScript (ES6+)**:
  - DOM Manipulation and state tracking (AI timers, Document rendering).
  - HTML5 Canvas API (Particle systems for Pride's gold dust).
  - Intersection Observers (For dynamically changing the ambient background in the Grimoire).
  - Idle tracking (For Sloth's blur mechanic).

## 🚀 How to Run

Since the project uses purely static front-end files without external module dependencies, no build step is required.

1. Clone or download the repository.
2. Open `index.html` in any modern web browser.
3. Explore the terminal, read the documents, and try to find the hidden toggle button in the bottom right corner to trigger the CuriousLight event and access the Grimoire.

## 📁 File Structure

```text
pressure/
├── index.html            # The main Hadal Division Terminal entry point
├── grimoire.html         # The interactive Digital Grimoire of Sins
├── style.css             # Global styles, CRT effects, and terminal layouts
├── script.js             # Terminal logic, OS engine, CuriousLight engine
├── README.md             # Project documentation
├── detail.txt            # Initial project design details & requirements
├── CuriousLight.png      # Entity image: CuriousLight
├── DozerSprite.webp      # Entity image: Dozer (Pride)
├── Litany.png            # Entity image: Litany (Sloth)
└── enetity/              # Source lore and original entity assets
    ├── detailbook.txt    # Grimoire design concept and interaction rules
    ├── CuriousLight.png  
    ├── pandamodium.png   
    ├── dozer/
    │   ├── dozer explain.txt
    │   └── DozerSprite.webp
    └── litany/
        ├── litany explain.txt
        └── Litany.png
```

## 🎨 Design Philosophy

- **Tactile Interface**: Every button press, screen transition, and text reveal is designed to feel physical and deliberate.
- **Psychological Engagement**: Through mechanics like redaction, moral questioning, and inactivity penalties (Sloth), the user is forced to actively participate in the narrative.
- **Atmosphere Over Everything**: Visual fidelity, glow effects, and timing are meticulously tuned to create an unsettling, isolated mood.
