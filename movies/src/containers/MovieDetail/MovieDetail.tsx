import Header from "../../components/Header/Header";
import { Container } from "@mui/material";
import SearchForm from "../../components/SearchForm/SearchForm";
import { movieValues } from "./MovieDetailSlice";
import { useSelector } from "react-redux";
import { Box } from "@mui/material";
import Grid from "@mui/material/Grid";
import { Typography } from "@mui/material";

const MovieDetail = () => {
  const movieDetailInfo = useSelector(movieValues);

  let text = '';
  if (movieDetailInfo.summary) text = movieDetailInfo.summary.slice(3, -4);

  return (
    <>
      <Header />
      <Container maxWidth="lg">
        <SearchForm />
        <Grid container spacing={3}>
          <Grid size={4}>
            <img
              style={{ width: "100%", height: "auto", display: "block" }}
              src={movieDetailInfo.image}
              alt=""
            />
          </Grid>
          <Grid size={8}>
            <Typography>{text}</Typography>
          </Grid>
        </Grid>
      </Container>
    </>
  );
};

export default MovieDetail;
