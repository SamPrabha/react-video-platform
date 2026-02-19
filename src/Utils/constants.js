const API_KEY = process.env.REACT_APP_YOUTUBE_API_KEY;

export const YOUTUBE_VIDEOS_API =
  `https://www.googleapis.com/youtube/v3/videos?part=snippet,statistics&chart=mostPopular&regionCode=IN&maxResults=50&key=${API_KEY}`;

export const YOUTUBE_SEARCH_API =
  `http://suggestqueries.google.com/complete/search?client=firefox&ds=yt&q=`;


export const YOUTUBE_SEARCH_VIDEOS_API =
  `https://www.googleapis.com/youtube/v3/search?part=snippet&type=video&maxResults=25&key=${API_KEY}&q=`;

