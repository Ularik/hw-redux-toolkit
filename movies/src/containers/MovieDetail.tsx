import { useParams } from "react-router";
import { useEffect } from "react";
import Header from "../components/Header/Header";
import { Container } from "@mui/material";
import SearchForm from "../components/SearchForm/SearchForm";


const MovieDetail = () => {
    const params = useParams();
    useEffect(() => {
        params.id
    }, [params.id]);

  return (
    <>
      <Header />
      <Container maxWidth="lg">
        <SearchForm />
      </Container>
    </>
  );
};

export default MovieDetail;
