# Bridging-React

This project demonstrates how to integrate a non‑React, imperative JavaScript library (Chart.js) into the React lifecycle using useEffect, useRef, and proper cleanup. The dashboard allows users to vote for their favorite JavaScript framework and see the results update in real time on a bar chart.

## Features
Real‑time poll voting UI

Chart.js bar chart that updates when React state changes

Imperative chart instantiation using useEffect

Safe cleanup using .destroy() to prevent memory leaks

Reset button to clear all votes

Fully responsive and React‑friendly setup

Tech Stack
React (Vite)

Chart.js

JavaScript (ES Modules)

## How to Run
1. Install dependencie
npm install
2. Start the development server
npm run dev
3. Open the app
Visit the local URL shown in your terminal (usually http://localhost:5173).

## Key Learning Objectives
Use useRef to store external library instances

Use useEffect to imperatively control Chart.js

Sync React state into a non‑React library

Prevent Chart.js canvas errors by destroying old instances

Understand how React Strict Mode affects third‑party libraries

## Test Cases

### Normal Test Cases
1. Initial Render
Steps:

Load the app

Expected Result:

All vote counts start at 0

Chart displays four bars at height 0

Vote buttons appear for React, Vue, Svelte, Angular

Reset button appears once

2. Voting Updates the Chart
Steps:

Click “Vote React” three times

Expected Result:

React count becomes 3

React bar height increases

Other bars remain at 0

No errors in console

3. Multiple Framework Votes
Steps:

Vote React twice

Vote Vue once

Vote Svelte three times

Expected Result:

Chart shows:

React: 2

Vue: 1

Svelte: 3

Angular: 0

Bars visually match these values

### Edge Test Cases
4. Reset Button
Steps:

Cast several votes

Click “Reset”

Expected Result:

All values return to 0

Chart updates instantly

No leftover animation or stale data

5. Rapid Clicking
Steps:

Click “Vote Angular” 20+ times quickly

Expected Result:

Angular count increments correctly

Chart updates smoothly

No lag, no duplicate chart instances

6. Component Unmount (Cleanup Test)
Steps:

Navigate away from the component (or temporarily comment it out in App.jsx)

Expected Result:

No “Canvas is already in use” errors

No memory leaks

Chart instance is destroyed cleanly