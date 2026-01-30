interface FilmParams {
  id: number;
  url: string;
  name: string;
}

interface FilmsApi {
    score: number;
    show: FilmParams
}