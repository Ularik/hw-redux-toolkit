import TextField from "@mui/material/TextField";
import Stack from "@mui/material/Stack";
import Autocomplete from "@mui/material/Autocomplete";
import { Typography } from "@mui/material";


const SearchForm = () => {
    const topFilms: FilmParams[] = [];

    const onChangeInput = (e: React.ChangeEvent<HTMLInputElement>) => {
        
    }

    return (
      <Stack
        direction="row"
        alignItems={'center'}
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
              onChange={}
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