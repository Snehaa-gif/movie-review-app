/**
 * Rating helpers.
 * The average shown for each movie combines a mock "community" score with the
 * user's own rating. The mock score is the movie's IMDb rating (out of 10)
 * converted to 5 stars and counted as MOCK_VOTES votes.
 */
export const MOCK_VOTES = 5;

/** Convert an IMDb score (0-10) to stars (0-5) */
export const imdbToStars = (imdbRating) => (imdbRating ? imdbRating / 2 : 0);

/**
 * Average star rating for a movie.
 * @param {number|null} imdbRating - IMDb score out of 10, or null
 * @param {number} [userStars] - the user's rating (1-5), if any
 * @returns {{ average: number, count: number }}
 */
export function getAverageRating(imdbRating, userStars) {
  let total = 0;
  let count = 0;

  if (imdbRating) {
    total += imdbToStars(imdbRating) * MOCK_VOTES;
    count += MOCK_VOTES;
  }
  if (userStars) {
    total += userStars;
    count += 1;
  }
  return { average: count ? total / count : 0, count };
}

/** Text label for a star value, e.g. 4 -> "Very good" */
export const STAR_LABELS = ["", "Poor", "Fair", "Good", "Very good", "Excellent"];
