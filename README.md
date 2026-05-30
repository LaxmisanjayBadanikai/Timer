# Pomodoro Timer 🍅

A clean, feature-rich Pomodoro Timer web application to boost productivity using the proven Pomodoro Technique. This timer helps you alternate between focused work sessions and strategic breaks to maintain mental freshness throughout your workday.

## ✨ Features

- **Three Timer Modes**: Work (25 min), Short Break (5 min), and Long Break (15 min)
- **Visual Progress Ring**: Circular progress indicator showing remaining time
- **Session Tracking**: Automatically counts completed work sessions with localStorage persistence
- **Control Options**: Start, Pause, Reset, Skip to next session, and New Session (reset all progress)
- **Smart Break Scheduling**: Long break automatically triggers after every 4 work sessions
- **Responsive Design**: Works on desktop and mobile devices

## 🎯 Pomodoro Technique Explained

The Pomodoro Technique is a time management method that breaks work into intervals, traditionally 25 minutes in length, separated by short breaks. Here's how this timer implements the cycle:

```mermaid
stateDiagram-v2
    [*] --> WorkSession: Start Timer
    WorkSession --> ShortBreak: Complete 25 min work
    ShortBreak --> WorkSession: Complete 5 min break
    WorkSession --> LongBreak: After 4 work sessions
    LongBreak --> WorkSession: Complete 15 min break
    WorkSession --> [*]: Reset/New Session
    ShortBreak --> [*]: Reset/New Session
    LongBreak --> [*]: Reset/New Session
```

## 📊 Application Workflow
Diagram is empty.#mermaid-svg-11{font-family:"trebuchet ms",verdana,arial,sans-serif;font-size:16px;fill:#ccc;}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#mermaid-svg-11 .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#mermaid-svg-11 .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#mermaid-svg-11 .error-icon{fill:#a44141;}#mermaid-svg-11 .error-text{fill:#ddd;stroke:#ddd;}#mermaid-svg-11 .edge-thickness-normal{stroke-width:1px;}#mermaid-svg-11 .edge-thickness-thick{stroke-width:3.5px;}#mermaid-svg-11 .edge-pattern-solid{stroke-dasharray:0;}#mermaid-svg-11 .edge-thickness-invisible{stroke-width:0;fill:none;}#mermaid-svg-11 .edge-pattern-dashed{stroke-dasharray:3;}#mermaid-svg-11 .edge-pattern-dotted{stroke-dasharray:2;}#mermaid-svg-11 .marker{fill:lightgrey;stroke:lightgrey;}#mermaid-svg-11 .marker.cross{stroke:lightgrey;}#mermaid-svg-11 svg{font-family:"trebuchet ms",verdana,arial,sans-serif;font-size:16px;}#mermaid-svg-11 p{margin:0;}#mermaid-svg-11 .label{font-family:"trebuchet ms",verdana,arial,sans-serif;color:#ccc;}#mermaid-svg-11 .cluster-label text{fill:#F9FFFE;}#mermaid-svg-11 .cluster-label span{color:#F9FFFE;}#mermaid-svg-11 .cluster-label span p{background-color:transparent;}#mermaid-svg-11 .label text,#mermaid-svg-11 span{fill:#ccc;color:#ccc;}#mermaid-svg-11 .node rect,#mermaid-svg-11 .node circle,#mermaid-svg-11 .node ellipse,#mermaid-svg-11 .node polygon,#mermaid-svg-11 .node path{fill:#1f2020;stroke:#ccc;stroke-width:1px;}#mermaid-svg-11 .rough-node .label text,#mermaid-svg-11 .node .label text,#mermaid-svg-11 .image-shape .label,#mermaid-svg-11 .icon-shape .label{text-anchor:middle;}#mermaid-svg-11 .node .katex path{fill:#000;stroke:#000;stroke-width:1px;}#mermaid-svg-11 .rough-node .label,#mermaid-svg-11 .node .label,#mermaid-svg-11 .image-shape .label,#mermaid-svg-11 .icon-shape .label{text-align:center;}#mermaid-svg-11 .node.clickable{cursor:pointer;}#mermaid-svg-11 .root .anchor path{fill:lightgrey!important;stroke-width:0;stroke:lightgrey;}#mermaid-svg-11 .arrowheadPath{fill:lightgrey;}#mermaid-svg-11 .edgePath .path{stroke:lightgrey;stroke-width:2.0px;}#mermaid-svg-11 .flowchart-link{stroke:lightgrey;fill:none;}#mermaid-svg-11 .edgeLabel{background-color:hsl(0, 0%, 34.4117647059%);text-align:center;}#mermaid-svg-11 .edgeLabel p{background-color:hsl(0, 0%, 34.4117647059%);}#mermaid-svg-11 .edgeLabel rect{opacity:0.5;background-color:hsl(0, 0%, 34.4117647059%);fill:hsl(0, 0%, 34.4117647059%);}#mermaid-svg-11 .labelBkg{background-color:rgba(87.75, 87.75, 87.75, 0.5);}#mermaid-svg-11 .cluster rect{fill:hsl(180, 1.5873015873%, 28.3529411765%);stroke:rgba(255, 255, 255, 0.25);stroke-width:1px;}#mermaid-svg-11 .cluster text{fill:#F9FFFE;}#mermaid-svg-11 .cluster span{color:#F9FFFE;}#mermaid-svg-11 div.mermaidTooltip{position:absolute;text-align:center;max-width:200px;padding:2px;font-family:"trebuchet ms",verdana,arial,sans-serif;font-size:12px;background:hsl(20, 1.5873015873%, 12.3529411765%);border:1px solid rgba(255, 255, 255, 0.25);border-radius:2px;pointer-events:none;z-index:100;}#mermaid-svg-11 .flowchartTitleText{text-anchor:middle;font-size:18px;fill:#ccc;}#mermaid-svg-11 rect.text{fill:none;stroke-width:0;}#mermaid-svg-11 .icon-shape,#mermaid-svg-11 .image-shape{background-color:hsl(0, 0%, 34.4117647059%);text-align:center;}#mermaid-svg-11 .icon-shape p,#mermaid-svg-11 .image-shape p{background-color:hsl(0, 0%, 34.4117647059%);padding:2px;}#mermaid-svg-11 .icon-shape rect,#mermaid-svg-11 .image-shape rect{opacity:0.5;background-color:hsl(0, 0%, 34.4117647059%);fill:hsl(0, 0%, 34.4117647059%);}#mermaid-svg-11 .label-icon{display:inline-block;height:1em;overflow:visible;vertical-align:-0.125em;}#mermaid-svg-11 .node .label-icon path{fill:currentColor;stroke:revert;stroke-width:revert;}#mermaid-svg-11 :root{--mermaid-font-family:"trebuchet ms",verdana,arial,sans-serif;}
Yes

No

Start

Pause

Reset

Skip

New Session

No

Yes

Work

Break

Yes

No

Start Application

Load saved sessions?

Display completed session count

Initialize with 0 sessions

Timer displays 25:00 in Work mode

User action

Countdown begins

Pause countdown

Reset to Work 25:00

Force mode switch

Clear all data & reset

Time reaches 0?

Switch mode automatically

Current mode?

Increment session count
Save to localStorage

Switch to Work

Cycle count % 4 == 0?

Switch to Long Break

Switch to Short Break

Update display

## 🏗️ System Architecture
Diagram is empty.#mermaid-svg-16{font-family:"trebuchet ms",verdana,arial,sans-serif;font-size:16px;fill:#ccc;}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#mermaid-svg-16 .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#mermaid-svg-16 .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#mermaid-svg-16 .error-icon{fill:#a44141;}#mermaid-svg-16 .error-text{fill:#ddd;stroke:#ddd;}#mermaid-svg-16 .edge-thickness-normal{stroke-width:1px;}#mermaid-svg-16 .edge-thickness-thick{stroke-width:3.5px;}#mermaid-svg-16 .edge-pattern-solid{stroke-dasharray:0;}#mermaid-svg-16 .edge-thickness-invisible{stroke-width:0;fill:none;}#mermaid-svg-16 .edge-pattern-dashed{stroke-dasharray:3;}#mermaid-svg-16 .edge-pattern-dotted{stroke-dasharray:2;}#mermaid-svg-16 .marker{fill:lightgrey;stroke:lightgrey;}#mermaid-svg-16 .marker.cross{stroke:lightgrey;}#mermaid-svg-16 svg{font-family:"trebuchet ms",verdana,arial,sans-serif;font-size:16px;}#mermaid-svg-16 p{margin:0;}#mermaid-svg-16 .label{font-family:"trebuchet ms",verdana,arial,sans-serif;color:#ccc;}#mermaid-svg-16 .cluster-label text{fill:#F9FFFE;}#mermaid-svg-16 .cluster-label span{color:#F9FFFE;}#mermaid-svg-16 .cluster-label span p{background-color:transparent;}#mermaid-svg-16 .label text,#mermaid-svg-16 span{fill:#ccc;color:#ccc;}#mermaid-svg-16 .node rect,#mermaid-svg-16 .node circle,#mermaid-svg-16 .node ellipse,#mermaid-svg-16 .node polygon,#mermaid-svg-16 .node path{fill:#1f2020;stroke:#ccc;stroke-width:1px;}#mermaid-svg-16 .rough-node .label text,#mermaid-svg-16 .node .label text,#mermaid-svg-16 .image-shape .label,#mermaid-svg-16 .icon-shape .label{text-anchor:middle;}#mermaid-svg-16 .node .katex path{fill:#000;stroke:#000;stroke-width:1px;}#mermaid-svg-16 .rough-node .label,#mermaid-svg-16 .node .label,#mermaid-svg-16 .image-shape .label,#mermaid-svg-16 .icon-shape .label{text-align:center;}#mermaid-svg-16 .node.clickable{cursor:pointer;}#mermaid-svg-16 .root .anchor path{fill:lightgrey!important;stroke-width:0;stroke:lightgrey;}#mermaid-svg-16 .arrowheadPath{fill:lightgrey;}#mermaid-svg-16 .edgePath .path{stroke:lightgrey;stroke-width:2.0px;}#mermaid-svg-16 .flowchart-link{stroke:lightgrey;fill:none;}#mermaid-svg-16 .edgeLabel{background-color:hsl(0, 0%, 34.4117647059%);text-align:center;}#mermaid-svg-16 .edgeLabel p{background-color:hsl(0, 0%, 34.4117647059%);}#mermaid-svg-16 .edgeLabel rect{opacity:0.5;background-color:hsl(0, 0%, 34.4117647059%);fill:hsl(0, 0%, 34.4117647059%);}#mermaid-svg-16 .labelBkg{background-color:rgba(87.75, 87.75, 87.75, 0.5);}#mermaid-svg-16 .cluster rect{fill:hsl(180, 1.5873015873%, 28.3529411765%);stroke:rgba(255, 255, 255, 0.25);stroke-width:1px;}#mermaid-svg-16 .cluster text{fill:#F9FFFE;}#mermaid-svg-16 .cluster span{color:#F9FFFE;}#mermaid-svg-16 div.mermaidTooltip{position:absolute;text-align:center;max-width:200px;padding:2px;font-family:"trebuchet ms",verdana,arial,sans-serif;font-size:12px;background:hsl(20, 1.5873015873%, 12.3529411765%);border:1px solid rgba(255, 255, 255, 0.25);border-radius:2px;pointer-events:none;z-index:100;}#mermaid-svg-16 .flowchartTitleText{text-anchor:middle;font-size:18px;fill:#ccc;}#mermaid-svg-16 rect.text{fill:none;stroke-width:0;}#mermaid-svg-16 .icon-shape,#mermaid-svg-16 .image-shape{background-color:hsl(0, 0%, 34.4117647059%);text-align:center;}#mermaid-svg-16 .icon-shape p,#mermaid-svg-16 .image-shape p{background-color:hsl(0, 0%, 34.4117647059%);padding:2px;}#mermaid-svg-16 .icon-shape rect,#mermaid-svg-16 .image-shape rect{opacity:0.5;background-color:hsl(0, 0%, 34.4117647059%);fill:hsl(0, 0%, 34.4117647059%);}#mermaid-svg-16 .label-icon{display:inline-block;height:1em;overflow:visible;vertical-align:-0.125em;}#mermaid-svg-16 .node .label-icon path{fill:currentColor;stroke:revert;stroke-width:revert;}#mermaid-svg-16 :root{--mermaid-font-family:"trebuchet ms",verdana,arial,sans-serif;}
Storage

State

Frontend

index.html

DOM Elements

style.css

Styling & Progress Circle

script.js

Timer Logic

State Management

LocalStorage API

timeLeft

currentMode

cycleCount

completedSessions

timerInterval

localStorage

sessions key

## 🚀 Getting Started

### Prerequisites

- Any modern web browser (Chrome, Firefox, Safari, Edge)
- No server or build tools required - pure HTML/CSS/JavaScript

### Installation

1. **Clone or download** all three files:

- `index.html`
- `style.css`
- `script.js`
1. **Open** `index.html` in your web browser
1. **Start focusing!** Click "Start" to begin your first Pomodoro session

### File Structure

```
pomodoro-timer/
├── index.html      # Main HTML structure and UI components
├── style.css       # Styling, layout, and progress ring implementation
└── script.js       # Timer logic, state management, and localStorage handling
```

## 🎮 How to Use

| Button | Action |
|---|---|
| **Start** | Begins countdown for current mode |
| **Pause** | Temporarily stops the timer |
| **Reset** | Resets to Work mode with 25:00 |
| **Skip** | Immediately moves to next session type |
| **New Session** | Clears all progress and starts fresh |

## 🔧 Technical Details

### Timer Logic

```
// Core timer modes
WORK_TIME = 25 minutes (1500 seconds)
SHORT_BREAK = 5 minutes (300 seconds)
LONG_BREAK = 15 minutes (900 seconds)

// Session tracking
Cycle count increments after each work session
Long break triggers at cycleCount % 4 === 0
Completed sessions persist in localStorage
```

### Progress Ring Calculation
Diagram is empty.#mermaid-svg-22{font-family:"trebuchet ms",verdana,arial,sans-serif;font-size:16px;fill:#ccc;}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#mermaid-svg-22 .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#mermaid-svg-22 .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#mermaid-svg-22 .error-icon{fill:#a44141;}#mermaid-svg-22 .error-text{fill:#ddd;stroke:#ddd;}#mermaid-svg-22 .edge-thickness-normal{stroke-width:1px;}#mermaid-svg-22 .edge-thickness-thick{stroke-width:3.5px;}#mermaid-svg-22 .edge-pattern-solid{stroke-dasharray:0;}#mermaid-svg-22 .edge-thickness-invisible{stroke-width:0;fill:none;}#mermaid-svg-22 .edge-pattern-dashed{stroke-dasharray:3;}#mermaid-svg-22 .edge-pattern-dotted{stroke-dasharray:2;}#mermaid-svg-22 .marker{fill:lightgrey;stroke:lightgrey;}#mermaid-svg-22 .marker.cross{stroke:lightgrey;}#mermaid-svg-22 svg{font-family:"trebuchet ms",verdana,arial,sans-serif;font-size:16px;}#mermaid-svg-22 p{margin:0;}#mermaid-svg-22 .label{font-family:"trebuchet ms",verdana,arial,sans-serif;color:#ccc;}#mermaid-svg-22 .cluster-label text{fill:#F9FFFE;}#mermaid-svg-22 .cluster-label span{color:#F9FFFE;}#mermaid-svg-22 .cluster-label span p{background-color:transparent;}#mermaid-svg-22 .label text,#mermaid-svg-22 span{fill:#ccc;color:#ccc;}#mermaid-svg-22 .node rect,#mermaid-svg-22 .node circle,#mermaid-svg-22 .node ellipse,#mermaid-svg-22 .node polygon,#mermaid-svg-22 .node path{fill:#1f2020;stroke:#ccc;stroke-width:1px;}#mermaid-svg-22 .rough-node .label text,#mermaid-svg-22 .node .label text,#mermaid-svg-22 .image-shape .label,#mermaid-svg-22 .icon-shape .label{text-anchor:middle;}#mermaid-svg-22 .node .katex path{fill:#000;stroke:#000;stroke-width:1px;}#mermaid-svg-22 .rough-node .label,#mermaid-svg-22 .node .label,#mermaid-svg-22 .image-shape .label,#mermaid-svg-22 .icon-shape .label{text-align:center;}#mermaid-svg-22 .node.clickable{cursor:pointer;}#mermaid-svg-22 .root .anchor path{fill:lightgrey!important;stroke-width:0;stroke:lightgrey;}#mermaid-svg-22 .arrowheadPath{fill:lightgrey;}#mermaid-svg-22 .edgePath .path{stroke:lightgrey;stroke-width:2.0px;}#mermaid-svg-22 .flowchart-link{stroke:lightgrey;fill:none;}#mermaid-svg-22 .edgeLabel{background-color:hsl(0, 0%, 34.4117647059%);text-align:center;}#mermaid-svg-22 .edgeLabel p{background-color:hsl(0, 0%, 34.4117647059%);}#mermaid-svg-22 .edgeLabel rect{opacity:0.5;background-color:hsl(0, 0%, 34.4117647059%);fill:hsl(0, 0%, 34.4117647059%);}#mermaid-svg-22 .labelBkg{background-color:rgba(87.75, 87.75, 87.75, 0.5);}#mermaid-svg-22 .cluster rect{fill:hsl(180, 1.5873015873%, 28.3529411765%);stroke:rgba(255, 255, 255, 0.25);stroke-width:1px;}#mermaid-svg-22 .cluster text{fill:#F9FFFE;}#mermaid-svg-22 .cluster span{color:#F9FFFE;}#mermaid-svg-22 div.mermaidTooltip{position:absolute;text-align:center;max-width:200px;padding:2px;font-family:"trebuchet ms",verdana,arial,sans-serif;font-size:12px;background:hsl(20, 1.5873015873%, 12.3529411765%);border:1px solid rgba(255, 255, 255, 0.25);border-radius:2px;pointer-events:none;z-index:100;}#mermaid-svg-22 .flowchartTitleText{text-anchor:middle;font-size:18px;fill:#ccc;}#mermaid-svg-22 rect.text{fill:none;stroke-width:0;}#mermaid-svg-22 .icon-shape,#mermaid-svg-22 .image-shape{background-color:hsl(0, 0%, 34.4117647059%);text-align:center;}#mermaid-svg-22 .icon-shape p,#mermaid-svg-22 .image-shape p{background-color:hsl(0, 0%, 34.4117647059%);padding:2px;}#mermaid-svg-22 .icon-shape rect,#mermaid-svg-22 .image-shape rect{opacity:0.5;background-color:hsl(0, 0%, 34.4117647059%);fill:hsl(0, 0%, 34.4117647059%);}#mermaid-svg-22 .label-icon{display:inline-block;height:1em;overflow:visible;vertical-align:-0.125em;}#mermaid-svg-22 .node .label-icon path{fill:currentColor;stroke:revert;stroke-width:revert;}#mermaid-svg-22 :root{--mermaid-font-family:"trebuchet ms",verdana,arial,sans-serif;}
Calculate total time for current mode

Calculate elapsed time

Compute percentage: elapsed/total

Convert to degrees: percentage × 360

Apply conic-gradient CSS

### Local Storage

- **Key**: `sessions`
- **Value**: Number of completed work sessions
- **Persistence**: Survives browser restarts
- **Reset**: Cleared only via "New Session" button

## 🎨 Customization

You can easily modify timer durations by editing these constants in `script.js`:

```
const WORK_TIME = 25 * 60;      // Change 25 to desired minutes
const SHORT_BREAK = 5 * 60;     // Change 5 to desired minutes
const LONG_BREAK = 15 * 60;     // Change 15 to desired minutes
```

To modify color scheme, update CSS variables in `style.css`:

- Background: `#6c8bd4` (body), `#9f5885` (container)
- Timer color: `rgb(154, 225, 31)`
- Progress ring: `#22c55e` (active), `#334155` (inactive)

## 📱 Browser Support

- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ✅ Mobile browsers (iOS Safari, Chrome for Android)

## 🧪 Testing the Application
Diagram is empty.#mermaid-svg-33{font-family:"trebuchet ms",verdana,arial,sans-serif;font-size:16px;fill:#ccc;}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#mermaid-svg-33 .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#mermaid-svg-33 .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#mermaid-svg-33 .error-icon{fill:#a44141;}#mermaid-svg-33 .error-text{fill:#ddd;stroke:#ddd;}#mermaid-svg-33 .edge-thickness-normal{stroke-width:1px;}#mermaid-svg-33 .edge-thickness-thick{stroke-width:3.5px;}#mermaid-svg-33 .edge-pattern-solid{stroke-dasharray:0;}#mermaid-svg-33 .edge-thickness-invisible{stroke-width:0;fill:none;}#mermaid-svg-33 .edge-pattern-dashed{stroke-dasharray:3;}#mermaid-svg-33 .edge-pattern-dotted{stroke-dasharray:2;}#mermaid-svg-33 .marker{fill:lightgrey;stroke:lightgrey;}#mermaid-svg-33 .marker.cross{stroke:lightgrey;}#mermaid-svg-33 svg{font-family:"trebuchet ms",verdana,arial,sans-serif;font-size:16px;}#mermaid-svg-33 p{margin:0;}#mermaid-svg-33 .label{font-family:"trebuchet ms",verdana,arial,sans-serif;color:#ccc;}#mermaid-svg-33 .cluster-label text{fill:#F9FFFE;}#mermaid-svg-33 .cluster-label span{color:#F9FFFE;}#mermaid-svg-33 .cluster-label span p{background-color:transparent;}#mermaid-svg-33 .label text,#mermaid-svg-33 span{fill:#ccc;color:#ccc;}#mermaid-svg-33 .node rect,#mermaid-svg-33 .node circle,#mermaid-svg-33 .node ellipse,#mermaid-svg-33 .node polygon,#mermaid-svg-33 .node path{fill:#1f2020;stroke:#ccc;stroke-width:1px;}#mermaid-svg-33 .rough-node .label text,#mermaid-svg-33 .node .label text,#mermaid-svg-33 .image-shape .label,#mermaid-svg-33 .icon-shape .label{text-anchor:middle;}#mermaid-svg-33 .node .katex path{fill:#000;stroke:#000;stroke-width:1px;}#mermaid-svg-33 .rough-node .label,#mermaid-svg-33 .node .label,#mermaid-svg-33 .image-shape .label,#mermaid-svg-33 .icon-shape .label{text-align:center;}#mermaid-svg-33 .node.clickable{cursor:pointer;}#mermaid-svg-33 .root .anchor path{fill:lightgrey!important;stroke-width:0;stroke:lightgrey;}#mermaid-svg-33 .arrowheadPath{fill:lightgrey;}#mermaid-svg-33 .edgePath .path{stroke:lightgrey;stroke-width:2.0px;}#mermaid-svg-33 .flowchart-link{stroke:lightgrey;fill:none;}#mermaid-svg-33 .edgeLabel{background-color:hsl(0, 0%, 34.4117647059%);text-align:center;}#mermaid-svg-33 .edgeLabel p{background-color:hsl(0, 0%, 34.4117647059%);}#mermaid-svg-33 .edgeLabel rect{opacity:0.5;background-color:hsl(0, 0%, 34.4117647059%);fill:hsl(0, 0%, 34.4117647059%);}#mermaid-svg-33 .labelBkg{background-color:rgba(87.75, 87.75, 87.75, 0.5);}#mermaid-svg-33 .cluster rect{fill:hsl(180, 1.5873015873%, 28.3529411765%);stroke:rgba(255, 255, 255, 0.25);stroke-width:1px;}#mermaid-svg-33 .cluster text{fill:#F9FFFE;}#mermaid-svg-33 .cluster span{color:#F9FFFE;}#mermaid-svg-33 div.mermaidTooltip{position:absolute;text-align:center;max-width:200px;padding:2px;font-family:"trebuchet ms",verdana,arial,sans-serif;font-size:12px;background:hsl(20, 1.5873015873%, 12.3529411765%);border:1px solid rgba(255, 255, 255, 0.25);border-radius:2px;pointer-events:none;z-index:100;}#mermaid-svg-33 .flowchartTitleText{text-anchor:middle;font-size:18px;fill:#ccc;}#mermaid-svg-33 rect.text{fill:none;stroke-width:0;}#mermaid-svg-33 .icon-shape,#mermaid-svg-33 .image-shape{background-color:hsl(0, 0%, 34.4117647059%);text-align:center;}#mermaid-svg-33 .icon-shape p,#mermaid-svg-33 .image-shape p{background-color:hsl(0, 0%, 34.4117647059%);padding:2px;}#mermaid-svg-33 .icon-shape rect,#mermaid-svg-33 .image-shape rect{opacity:0.5;background-color:hsl(0, 0%, 34.4117647059%);fill:hsl(0, 0%, 34.4117647059%);}#mermaid-svg-33 .label-icon{display:inline-block;height:1em;overflow:visible;vertical-align:-0.125em;}#mermaid-svg-33 .node .label-icon path{fill:currentColor;stroke:revert;stroke-width:revert;}#mermaid-svg-33 :root{--mermaid-font-family:"trebuchet ms",verdana,arial,sans-serif;}
Test: Start/Pause functionality

Timer stops/resumes correctly

Test: Mode switching

Work → Break → Long Break cycle

Test: Session counting

Counter increments after work

Test: LocalStorage

Sessions persist after refresh

Test: Skip button

Immediate mode change

Test: New Session

All counters reset to zero

Test: Progress ring

Ring updates with time elapsed

## 🤝 Contributing

Feel free to enhance this timer with additional features:

- Notification sounds on session completion
- Customizable work/break durations
- Dark/light theme toggle
- Daily/weekly statistics dashboard
- Task integration (track what you worked on)

## 📝 License

This project is open source and available under the MIT License.

## 🙏 Acknowledgments

- Francesco Cirillo for creating the Pomodoro Technique
- The Pomodoro Technique® is a registered trademark

## 📧 Support

For issues or feature requests, please open an issue in the repository or contact the maintainer.

**Stay focused, productive, and take regular breaks!** 🍅✨