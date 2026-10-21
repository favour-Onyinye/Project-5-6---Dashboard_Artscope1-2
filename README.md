# React + Vite


# ArtScope 🎨

## Art Collection Data Dashboard

ArtScope is an interactive React data dashboard that allows users to
explore artwork collections from the Art Institute of Chicago.

Users can browse artworks, discover artists, search artwork titles,
filter by category, and view summary statistics about the collection.

The project was developed as part of CodePath WEB102,
Unit 5: Data Dashboard, Part 1.

## Features

### Artwork Collection
- Retrieves artwork data from the Art Institute of Chicago API.
- Displays artwork titles, artists, categories, and dates.
- Displays available artwork images and fallback previews.
- Displays up to 20 artwork records.

### Dashboard Statistics
- Total Artworks: Number of artworks currently loaded.
- Unique Artists: Number of distinct identified artists.
- Artwork Categories: Number of distinct identified categories.

### Search Functionality
- Search artworks by title.
- Case-insensitive searching.
- Results update dynamically as users type.
- Clear-search button.

### Category Filtering
- Filter artworks by artwork category.
- Categories are generated dynamically from API data.
- Display the number of artworks belonging to each category.

### Multiple Filters
- Search by title and filter by category simultaneously.
- Display active filters.
- Show the number of matching artworks.
- Reset both filters with one button.

### User Experience
- Responsive layout for desktop, tablet, and mobile.
- Loading and error messages.
- Helpful no-results state.
- Image fallback handling.

## Technologies Used

- React
- JavaScript
- CSS
- HTML
- Vite
- Art Institute of Chicago API
- Git and GitHub

## API

ArtScope uses the Art Institute of Chicago's public API.

API documentation:
https://api.artic.edu/docs/

Artwork information is fetched using the artwork search endpoint.

Artwork image URLs are generated using the museum's IIIF image service.

When full-sized images cannot be loaded, ArtScope attempts
to display the available low-resolution thumbnail preview.

## Getting Started

### Prerequisites

Install Node.js and npm.

### Installation

1. Clone the repository.

   git clone YOUR_GITHUB_REPOSITORY_URL

2. Navigate into the project folder.

   cd artscope

3. Install dependencies.

   npm install

4. Start the development server.

   npm run dev

5. Open the local URL displayed in the terminal.

## CodePath Project Requirements

The following features have been implemented:

- [x] Fetch data from an API using React.
- [x] Display a list of unique artwork records.
- [x] Display at least two attributes for each artwork.
- [x] Display three summary statistics.
- [x] Search records using a text input.
- [x] Filter records using a category dropdown.

### Stretch Features

- [x] Apply search and category filters simultaneously.
- [x] Display active filters.
- [x] Reset all filters.
- [x] Display artwork images or fallback previews.
- [x] Responsive dashboard layout.

## Walkthrough GIF

![ArtScope Gif](./public/Artscope.gif)

## Known Limitations

- The dashboard searches and filters only the artworks currently
  loaded into the application.
- The museum's image service may reject some image requests.
- Low-resolution thumbnail previews are used when available.
- Artwork categories and statistics depend on the returned API data.

## Future Improvements

- Add pagination.
- Add an artwork details page.
- Add additional filtering options.
- Allow users to save favorite artworks.
- Add collection visualizations and charts.

## Acknowledgments

Artwork data provided by the Art Institute of Chicago.

API: https://api.artic.edu/docs/

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
