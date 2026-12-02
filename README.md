# ReelRate - Movie Review App

A movie review app built with **React**, **Tailwind CSS** and **React Hooks**. Search and filter movies, open any movie for its full details, and rate it with a 1-5 star system.

- **Live app:** https://zesty-taiyaki-9a34e2.netlify.app
- **Data:** [OMDb API](https://www.omdbapi.com/)

## Features

**Movie listings**
- Featured movies on the home page, and search results for any title
- Each card shows the poster, title, release year, genres and average star rating
- Responsive grid: 2 columns on phones up to 5 on wide screens; loading placeholders while data arrives

**Search and filter**
- Search bar finds movies by title (runs automatically once you stop typing)
- Filter by **genre**, **decade** or **minimum rating**, and sort by relevance, rating, newest, oldest or title
- Search text, page and filters are kept in the URL, so the Back button and shared links keep them
- Pagination for search results (10 per page)

**Movie details**
- Click any card for the plot, cast, director, writer, release date, runtime, age rating, language, country and awards

**Ratings**
- Rate any movie from 1 to 5 stars (hover to preview, click to save; keyboard accessible)
- Each movie shows an **average rating** that includes your vote, with partial stars (e.g. 4.3)
- Your rating appears on the movie's card and on the **My Ratings** page, where you can change or remove it
- Ratings are saved in the browser (localStorage), so they stay after a reload

### How the average is worked out

OMDb has no user reviews, so the app uses a mock community score: the movie's IMDb rating (out of 10) converted to stars and counted as 5 votes. Your own rating is added as one more vote. For example, IMDb 8.2 is 4.1 stars; if you rate it 1 star the average becomes (4.1 x 5 + 1) / 6 = 3.6.

## Tech stack

- React 19 with Vite
- Tailwind CSS v4
- React Hooks: `useState`, `useEffect`, `useMemo`, `useCallback`, `useContext`, plus custom hooks `useMovies` and `useDebounce`
- React Router for pages
- OMDb API

## Project structure

```
src/
  components/   Navbar, SearchBar, FilterBar, MovieCard, StarRating, Poster, Pagination, LoadingGrid, StatusMessage
  context/      RatingsContext (user ratings saved in localStorage)
  hooks/        useMovies (featured list or search results), useDebounce
  pages/        HomePage, MovieDetailsPage, MyRatingsPage, NotFoundPage
  services/     omdb.js (API calls)
  utils/        rating.js (average rating)
```

## Run locally

1. Get a free API key at https://www.omdbapi.com/apikey.aspx
2. Copy `.env.example` to `.env` and add your key:
   ```
   VITE_OMDB_API_KEY=your_key
   ```
3. Install and start:
   ```bash
   npm install
   npm run dev
   ```
4. Build for production with `npm run build` (output in `dist/`).

`public/_redirects` makes page links like `/movie/tt0372784` work on Netlify.
