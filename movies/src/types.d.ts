interface FilmParams {
  id: number;
  url: string;
  name: string;
};

interface FilmsApi {
    score: number;
    show: FilmParams
};

interface MovieImage {
    medium: string;
    original: string;
}

interface MovieApi {
  name: string;
  summary: string;
  image: MovieImage;
}

interface Movie {
  name: string;
  summary: string;
  image: string;
}