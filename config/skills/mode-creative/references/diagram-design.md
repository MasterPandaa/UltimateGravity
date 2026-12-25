# Editorial HTML/SVG Architecture & Technical Diagrams

Produces publication-grade technical diagrams (system architectures, pipelines, flowcharts, sequence diagrams, ERDs, and precision dataviz) as self-contained HTML + inline SVG files with deterministic layouts and zero Mermaid spaghetti.

## 1. Visual Style & Layout Formulas

### Swiss Typographic Grid (`swiss-motion`)
- **Palette (Max 4 Values)**: Page `#EAE9E5` (or `#F4F4F0`), Surface `#FFFFFF`, Ink `#111111`, and **ONE** signal color (`#E30613` Swiss Red, `#FF5A00` International Orange, or `#1F3FFF` Cobalt Blue). Zero rainbow gradients or blurry drop shadows.
- **Composition**: Align cards to a 12-column grid, pair extreme scale contrast (`72px` bold metrics beside `11px` uppercase mono labels), and let one focal component cross columns in the signal color.

### Technical Blueprint & CAD (`blueprint`)
- **Palette**: Navy `#0A192F` / `#081220`, 20px subtle grid `rgba(56, 189, 248, 0.08)`, hairline vectors `#38BDF8` (`0.75px–1px`), muted annotations `#64748B` / `#94A3B8`.
- **Annotations**: Hairline `1px solid rgba(56, 189, 248, 0.3)` boxes, dimension SLA arrows (`|<--- 250ms SLA --->|`), corner crosshair markers (`+`), and monospaced spec badges.

### Exploded Teardown (`teardown`)
- **Layer Separation**: Stack separated modular planes (`Client/Edge` -> `API Gateway` -> `Domain Core` -> `Storage`) linked by dashed guide wires (`stroke-dasharray: 4, 4`) and numbered callout badges (`1`, `2`, `3`, `4`).

### Precision Dataviz (`dataviz`)
- **Direct Labeling**: Attach metric names and values directly onto bars/lines; ban detached corner legends.
- **Inline Sparklines & Monochromatic Value**: Place compact sparklines beside metrics (`42.8k req/s`) and use single-hue intensity gradations.

### Dark Obsidian Keynote (`dark-keynote`)
- **Surface**: `#08080A` obsidian background, `1px solid rgba(255, 255, 255, 0.08)` borders (`border-radius: 12px`), one subtle directional radial glow behind the focal module, crisp `#FFFFFF` titles and `#94A3B8` descriptions.

---

## 2. Routing & Companion Engines
- **Standalone Architecture / Pipeline / ERD / Sequence**: Self-contained HTML + inline SVG with clean horizontal/vertical lanes, `1px` borders, and direct inline labels.
- **Interactive D3 Datasets**: Load Tier-2 `the D3 section below` on-demand when interactive force graphs or mathematical scales are required.
- **Collaborative FigJam**: Use the `figma-generate-diagram` plugin skill when signed in to Figma.
- **3D WebGL Scenes**: Route to `references/threejs-webgl.md` instead.

---

## 3. Non-Negotiable Visual Direction Guardrails
1. **3-Second Hook**: Put the core architectural payload above the fold—no giant empty cover headers.
2. **One Native Move**: Feature one unmistakable focal graphic flow or exploded mechanism.
3. **Deterministic Flow (No Spaghetti Routing)**: Enforce Left-to-Right or Top-to-Bottom reading flow; use clean modular grids, aligned connectors, and inline direct labels instead of detached corner legends or tangled feedback loops.

---

## D3.js: Interactive & Explanatory Data Visualization

Implementation guide for editorial-grade interactive data charts and high-performance analytics dashboards utilizing **D3.js (v7+)**.

### Table of Contents

- [1. Foundational Conventions & Standard Layout](#1-foundational-conventions-standard-layout)
- [2. Primary Chart Typologies & Implementation](#2-primary-chart-typologies-implementation)
- [3. Interactivity, Tooltips & Zoom](#3-interactivity-tooltips-zoom)
- [4. Idempotency Rules & React Integration](#4-idempotency-rules-react-integration)

---

### 1. Foundational Conventions & Standard Layout

Always adhere to the standard D3 Margin Convention to prevent graphical marks and axes from clipping against SVG container boundaries:

```typescript
const margin = { top: 30, right: 30, bottom: 50, left: 60 };
const width = containerWidth - margin.left - margin.right;
const height = containerHeight - margin.top - margin.bottom;

const svg = d3.select(containerRef)
  .append('svg')
  .attr('viewBox', `0 0 ${containerWidth} ${containerHeight}`)
  .attr('preserveAspectRatio', 'xMidYMid meet')
  .classed('w-full h-auto', true);

const g = svg.append('g')
  .attr('transform', `translate(${margin.left},${margin.top})`);
```

---

### 2. Primary Chart Typologies & Implementation

#### A. Responsive Time-Series Line / Area Chart
```typescript
import * as d3 from 'd3';

export function renderLineChart(container: HTMLElement, data: Array<{ date: Date; value: number }>) {
  // Idempotent clean-up before re-rendering
  d3.select(container).selectAll('*').remove();

  const width = container.clientWidth - 80;
  const height = 350;

  const svg = d3.select(container)
    .append('svg')
    .attr('viewBox', `0 0 ${width + 80} ${height + 60}`)
    .append('g')
    .attr('transform', 'translate(50, 20)');

  // Scales
  const xScale = d3.scaleTime()
    .domain(d3.extent(data, d => d.date) as [Date, Date])
    .range([0, width]);

  const yScale = d3.scaleLinear()
    .domain([0, d3.max(data, d => d.value) || 100])
    .nice()
    .range([height, 0]);

  // Line Generator
  const line = d3.line<{ date: Date; value: number }>()
    .x(d => xScale(d.date))
    .y(d => yScale(d.value))
    .curve(d3.curveMonotoneX);

  // Axes
  svg.append('g')
    .attr('transform', `translate(0, ${height})`)
    .call(d3.axisBottom(xScale).ticks(6))
    .attr('color', 'currentColor')
    .classed('text-xs opacity-75', true);

  svg.append('g')
    .call(d3.axisLeft(yScale).ticks(5))
    .attr('color', 'currentColor')
    .classed('text-xs opacity-75', true);

  // Line Path
  svg.append('path')
    .datum(data)
    .attr('fill', 'none')
    .attr('stroke', '#3b82f6')
    .attr('stroke-width', 2.5)
    .attr('d', line);
}
```

#### B. Force-Directed Graph (Network Topology)
Used for mapping code dependencies, entity relationships, and service graphs:
- Initialize the physics simulation:
  ```typescript
  const simulation = d3.forceSimulation(nodes)
    .force('link', d3.forceLink(links).id((d: any) => d.id).distance(70))
    .force('charge', d3.forceManyBody().strength(-250))
    .force('center', d3.forceCenter(width / 2, height / 2))
    .force('collision', d3.forceCollide().radius(25));
  ```
- Bind node and link coordinates inside the `simulation.on('tick', () => { ... })` handler.

---

### 3. Interactivity, Tooltips & Zoom

1. **HTML Overlay Tooltips**:
   - Always use an absolute/fixed HTML `div` overlay positioned outside the SVG for dynamic text tooltips.
   - Never embed tooltip text inside SVG `<text>` elements due to word-wrap and layout styling constraints.
2. **Smooth Transitions**:
   - Apply organic transitions: `d3.transition().duration(400).ease(d3.easeCubicOut)`.
3. **D3 Zoom & Pan**:
   - Implement zoom gestures via `d3.zoom().scaleExtent([0.5, 5]).on('zoom', (event) => g.attr('transform', event.transform))`.

---

### 4. Idempotency Rules & React Integration
- **Mandatory Cleanup**: In React `useEffect`, always return a cleanup function calling `d3.select(ref.current).selectAll('*').remove()` or invoke `simulation.stop()` to eliminate memory leaks and duplicate SVG loops.
- **Semantic Palettes**: Avoid random rainbow colors. Employ continuous interpolators (`d3.interpolateBlues`, `d3.interpolateViridis`) or adhere strictly to the project's Tailwind design tokens.
