import { Container } from "@mui/material";
import Header from "../../components/Header/Header";
import SearchForm from "../../components/SearchForm/SearchForm";

const Home = () => {
    return (
      <>
        <Header />
        <Container maxWidth="lg">
            <SearchForm/>
        </Container>
      </>
    );
};

export default Home;