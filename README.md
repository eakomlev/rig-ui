# RIG UI

A compact React and TypeScript component library for operator panels. Themes are CSS variables. Gauges and trends are drawn with inline SVG. The demo generates its data locally. The live dashboard is at <a href="https://eakomlev.github.io/rig-ui/" target="_blank" rel="noopener noreferrer">eakomlev.github.io/rig-ui</a>. The package is at <a href="https://www.npmjs.com/package/rig-ui" target="_blank" rel="noopener noreferrer">npmjs.com/package/rig-ui</a>.

Requires React 18 or newer. React and React DOM stay in the host application.

## Components

| | | | |
| --- | --- | --- | --- |
| Alert | Button | Checkbox | DataTable |
| Dialog | Gauge | LinearMeter | LinearProgress |
| Metric | NumberField | Panel | RadioGroup |
| Segmented | Select | Slider | Status |
| Tabs | TextArea | TextField | ThemeProvider |
| Toggle | TreeView | Trend | |

Each public component lives in `src/<Component>/` with `index.tsx` and `style.css` beside it.

## Install

```sh
npm run build
npm pack
```

Install the produced archive in a React application, then wrap the interface in `ThemeProvider`. A direct import pulls in the provider CSS and the CSS of the components you use.

```tsx
import { ThemeProvider } from 'rig-ui/ThemeProvider';
import { Metric } from 'rig-ui/Metric';
import { Status } from 'rig-ui/Status';

export function PressureReading() {
  return (
    <ThemeProvider mode="dark">
      <Metric
        label="Discharge pressure"
        value="6.42"
        unit="bar"
        detail={<Status tone="ok">Running</Status>}
      />
    </ThemeProvider>
  );
}
```

Named imports from `rig-ui` work as well. `Theme` is kept as an alias of `ThemeProvider`, and `rig-ui/style.css` remains available.

## Theme

`ThemeProvider` accepts `mode="dark"` (the default) or `mode="light"`. `useRigTheme()` returns the current mode. Color tokens use the `--rig-` prefix and can be overridden in CSS.

Font and palette settings go through `theme`. `fontSize` is in CSS pixels and defaults to 14. Headings, captions, and readings scale with it. `fontFamily` also applies to instrument readings. Set `monoFontFamily` when readings need their own face.

```tsx
import { ThemeProvider, type RigTheme } from 'rig-ui/ThemeProvider';

const theme: RigTheme = {
  fontSize: 16,
  fontFamily: 'Arial, sans-serif',
  monoFontFamily: 'Consolas, monospace',
  colors: {
    light: { bg: '#f5f7fb', accent: '#2049a3' },
    dark: { bg: '#121722', accent: '#98bcff' }
  }
};

<ThemeProvider mode="dark" theme={theme}><App /></ThemeProvider>
```

Each mode can override `bg`, `panel`, `raised`, `line`, `grid`, `text`, `muted`, `accent`, `ok`, `warn`, `danger`, and `backdrop`. See **Components → ThemeProvider → Custom Theme** and **Dashboard → Pump station → Custom Theme**.

Every component, including `ThemeProvider`, accepts `className`. The class is added on the root element next to the component’s base class. `<Panel className="station-controls" title="Controller">…</Panel>` renders a section with the classes `rig-panel station-controls`.

On `TextField`, `NumberField`, `TextArea`, and `Checkbox`, the class is also kept on the nested control so existing styles keep matching.

## Development

Node.js 22.12+ and npm.

```sh
npm ci
npm run storybook
```

In the catalog, open **Dashboard → Pump station → Live**. Each component has its own story under **Components**. The theme switches from the Storybook toolbar, and the dashboard has its own control. `npm run dev` opens the dashboard through Vite.

`npm run build-storybook` writes a static catalog to `storybook-static/`.

## Demo

The pump-station dashboard samples once a second, keeps up to two minutes of pressure history, and stores up to 40 events. In Auto the controller drives pressure toward the applied setpoint. In Manual it uses a fixed operating point. Stop requires confirmation. Pausing live sampling freezes the sample. Operator commands are written to the log. The interface is available in English, Russian, and German.
