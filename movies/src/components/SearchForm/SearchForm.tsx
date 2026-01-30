import TextField from "@mui/material/TextField";
import Stack from "@mui/material/Stack";
import Autocomplete from "@mui/material/Autocomplete";
import { Typography } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { filmsParams, fetchFilmsParams } from "./SearchSlice";


const SearchForm = () => {
    const dispatch = useDispatch();
    const topFilms: FilmParams[] = useSelector(filmsParams);

    const onChangeInput = (e: React.ChangeEvent<HTMLInputElement>) => {
        dispatch(fetchFilmsParams(e.target.value));
    }

    return (
      <Stack
        direction="row"
        alignItems={"center"}
        spacing={2}
        sx={{ width: "800px" }}
      >
        <Typography>Search for TV Shows:</Typography>
        <Autocomplete
          freeSolo
          id="free-solo-2-demo"
          disableClearable
          sx={{ flexGrow: 1 }}
          options={topFilms.map((option) => option.name)}
          renderInput={(params) => (
            <TextField
              onChange={onChangeInput}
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