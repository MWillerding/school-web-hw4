//Matt Willerding
//11/09/2025
//Searchbox.jsx 
// This file provides the searchbox that renders a material UI text field for the project.
//It's controlled by its parent(StudentTable) so it accepts the query and a handleChange
//  function as props. Searchbox displays whatever the current query state is and calls 
// handleChange on any change.


import TextField from '@mui/material/TextField';
import InputAdornment from '@mui/material/InputAdornment';
import SearchIcon from '@mui/icons-material/Search';

//

function SearchBox({ query, handleChange }) {
    return (
        <TextField
            label="Search Table..."
            value={query}
            onChange={handleChange }
            variant="outlined"  
            sx={{ width: '40%', minWidth: '250px'  }} 
            InputProps={
                {
                startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon />
                </InputAdornment>),
                }
            }
        />
    
    );


}
export default SearchBox;