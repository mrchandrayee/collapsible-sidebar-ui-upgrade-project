# Collapsible Sidebar UI Upgrade — Runnable Project

Recreation of the uploaded **“COLLAPSIBLE SIDEBAR UI UPGRADE — HTML | CSS | JS”** video.

## Video UI recreated

### Basic Sidebar UI
- ProPanel brand with purple P mark.
- Dashboard, Messages (badge 3), Projects, Calendar, Analytics, Team and Settings.
- Active Dashboard highlight.
- Bottom AV profile: Alex Morgan / Administrator.
- Compact sidebar preview.

### Premium Sidebar UI
- Same ProPanel visual language and white rounded sidebar.
- Collapsible icon-only sidebar.
- Dashboard dropdown group with Overview, Performance and Reports.
- Messages with notification badge 3.
- Projects, Calendar, Analytics, Team and Settings.
- Bottom AV profile: Alex Morgan / Pro Member, with profile options.
- Active navigation and submenu states.
- Smooth width and dropdown transitions.
- Responsive layout for mobile widths.

## Working interactions
- Collapse and expand the Premium sidebar.
- Expand/collapse Dashboard submenu.
- Select submenu or navigation items; active state and status line update.
- Basic sidebar navigation updates its active item.
- Profile options button shows a status message.

## Readable code transcribed from the video

### HTML (visible source structure)

```html
<aside class="sidebar premium-sidebar">
  <div class="sidebar-header">
    <a href="#" class="brand"></a>
    <button class="toggle-btn"></button>
  </div>
  <div class="sidebar-nav">
    <div class="nav-group open">
      <button class="nav-item active dropdown-trigger"
        onclick="toggleDropdown(this)">
        Dashboard
      </button>
      <div class="submenu"></div>
    </div>
    <a href="#" class="nav-item"></a>
    <div class="nav-divider"></div>
  </div>
  <div class="sidebar-footer"></div>
</aside>
```

### CSS (legible on-screen portions)

```css
.premium-card {
  position: relative;
  isolation: isolate;
  overflow: visible;
  border-radius: 62px;
  background: var(--purple);
  box-shadow: -10px 14px 18px -11px #24203412;
}

.corner-shape {
  background-color: var(--page);
}

.corner-shape::before {
  border-top-right-radius: 62px;
  background-color: var(--purple);
}
```

The editor text is small and partially blurred. The snippets above preserve the legible class names and visible values; the complete sidebar markup, CSS and interactions are reconstructed to match the rendered UI. The video does not provide a fully readable original source dump.

## Run locally

No dependencies or build step required.

1. Extract the ZIP.
2. Open `index.html` in a modern browser.

Optional local server:

```bash
python3 -m http.server 8000
```

Open `http://localhost:8000`.

## Project structure

```text
collapsible-sidebar-ui-upgrade-project/
├── index.html
├── README.md
├── css/
│   └── styles.css
└── js/
    └── app.js
```

## Accuracy note

This is a functional recreation based on the video UI and readable source fragments, not a byte-for-byte extraction of the creator's complete original source project.
