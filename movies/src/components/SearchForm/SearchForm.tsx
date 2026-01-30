import TextField from "@mui/material/TextField";
import Stack from "@mui/material/Stack";
import Autocomplete from "@mui/material/Autocomplete";
import { useNavigate } from "react-router";
import { Typography } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { filmsParams, fetchFilmsParams, addInput, currentInput } from "./SearchSlice";
import { fetchMovieDetail } from  "../../containers/MovieDetail/MovieDetailSlice";
import { type SyntheticEvent } from "react";


const SearchForm = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const currentInputValue = useSelector(currentInput);
    
    let topFilms: FilmParams[] = [];
    const newFilmParams = useSelector(filmsParams);

    if (Array.isArray(newFilmParams)) {
      topFilms = newFilmParams;
    }

    const onInputChangeInput = (e: SyntheticEvent<Element, Event>, movieName: string | undefined) => {
        if (movieName) {
        dispatch(fetchFilmsParams(movieName));
        dispatch(addInput(movieName));
        } 
    };
    
    const onClickMovieName = (movieName: string) => {
      const currentMovie = topFilms.find(movie => movie.name === movieName);
      if (currentMovie) {
        dispatch(fetchMovieDetail(currentMovie.id));
        navigate(`/shows/${currentMovie.id}`);
      }
    };

    const onChangeHandler = (e: SyntheticEvent<Element, Event>, value: string |FilmParams ) => {
        const name = typeof value === "string" ? value : value.name;
        onClickMovieName(name);
    };

    return (
      <Stack
        direction="row"
        alignItems={"center"}
        spacing={2}
        sx={{ width: "800px", marginBottom: "30px" }}
      >
        <Typography>Search for TV Shows:</Typography>
        <Autocomplete
          freeSolo
          id="free-solo-2-demo"
          disableClearable
          onChange={onChangeHandler}
          onInputChange={onInputChangeInput}
          value={currentInputValue}
          sx={{ flexGrow: 1 }}
          options={topFilms ? topFilms : []}
          getOptionLabel={(option) =>
            typeof option === "string" ? option : option.name
          }
          renderInput={(params) => (
            <TextField
              {...params}
              label="Search input"
              slotProps={{
                input: {
                  ...params.InputProps,
                  type: "search",
                },
              }}
            />
          )}
        />
      </Stack>
    );
};

export default SearchForm;