# Site Archéologique

## Overview

Site Archéologique is a web application developed to facilitate the management and exploration of archaeological sites.

The application provides separate interfaces for administrators and visitors, allowing archaeological information, excavation activities, and artefacts to be organized and explored.

## Main Features

- Visitor interface for exploring archaeological sites.
- Administrative interface for managing archaeological information.
- Management of archaeological sites.
- Management of excavation activities.
- Management of archaeological artefacts.
- Authentication and protected administrative routes.
- Interactive map functionality.

## Technologies Used

- **Frontend:** Angular 20
- **Language:** TypeScript
- **Styling:** HTML5, CSS3
- **Maps:** Leaflet
- **Data management:** JSON Server
- **Tools:** Git, GitHub, Visual Studio Code

## Project Structure

- `src/app/components/` – Application components and user interfaces.
- `src/app/models/` – Data models.
- `src/app/services/` – Application services.
- `src/app/guards/` – Route protection.
- `src/app/pipes/` – Custom pipes.
- `src/json-server/` – Local JSON Server database.
- `src/assets/` – Images and other static resources.

## Getting Started

### Prerequisites

- Node.js and npm
- Angular CLI
- JSON Server

### Installation

Clone the repository:

```bash
git clone YOUR_REPOSITORY_URL
cd SiteArcheologique
```

Install the dependencies:

```bash
npm install
```

### Start the JSON Server

The application uses JSON Server for local data management.

```bash
npx json-server@0.17.4 --watch src/json-server/db.json --port 3000
```

### Start the Angular Application

In a separate terminal:

```bash
npm start
```

Open your browser at:

`http://localhost:4200/`

## Project Goal

The project aims to provide an organized and accessible digital platform for managing archaeological information and exploring archaeological heritage.
