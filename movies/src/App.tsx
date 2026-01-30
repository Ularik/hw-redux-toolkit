import { Route, Routes } from "react-router";
import Home from "./containers/Home";
import MovieDetail from "./containers/MovieDetail";


const App = () => {

  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/shows/:id" element={<MovieDetail />} />
        <Route path="*" element={<h1>Not Found</h1>} />
      </Routes>
    </>
  );
}

export default App
