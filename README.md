Project Task Visualizer

This is a web application built with Angular and a lightweight Node.js backend.

The app takes two CSV files:

1. Activity Properties: List of activities with start and end dates.
2. Adjacency Matrix: A matrix defining task dependencies (links).

The data is parsed and visualized using interactive ECharts components that allow for exploring task timelines, relationships and durations.

---

Data

- The activity-properties.csv file was parsed into task objects, each with `id`, `startDate`, and `endDate`.

- The adjacency-matrix.csv was used to generate links (edges) between tasks, where `matrix[i][j] === 1` means task `i` leads to task `j`.

- Data Visualization:
  - Timeline chart: Shows task durations over time (sorted by StartDate)
  - Histogram: Groups tasks by duration buckets
  - Network graph: Visualizes task dependencies ( ability  to filter by Task)

---

Prerequisites

- Node.js
- Angular CLI

---

Setup Instructions

1. Clone the repository

2. Install dependencies

3. Start the backend server (node server.js)

4. Start the Angular frontend (npm start / ng serve)

Frontend will be available at: http://localhost:4200