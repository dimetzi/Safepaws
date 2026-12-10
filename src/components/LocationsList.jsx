import { useState, useEffect, useCallback, useMemo } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { setLocations, toggleFavorite, setSearchQuery, setSortOrder, setShowFavorites, setLoading, setError } from '../store/locationsSlice.js';
import { useAuth } from '../hooks/useAuth.js';
import { fetchLocations } from '../utils/api.js';
import LocationItem from './LocationItem.jsx';
import TextField from '@mui/material/TextField';
import { FormControl } from '@mui/material';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import Select from '@mui/material/Select';
import Box from '@mui/material/Box';
import { Typography } from '@mui/material';
import { CircularProgress } from '@mui/material';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import { selectFinalLocations, selectLocationsIsLoading, selectLocationsError, selectLocations, selectFavorites, selectSearchLocations, selectSortOrder, selectShowFavorites } from '../store/locationsSlice.js';

export default function LocationsList() {
    const { token } = useAuth();
    const dispatch = useDispatch();
    
    // State from Redux
    const locations = useSelector(selectLocations);
    const favorites = useSelector(selectFavorites);
    const searchLocation = useSelector(selectSearchLocations);
    const sortOrder = useSelector(selectSortOrder);
    const showFavorites = useSelector(selectShowFavorites);
    const isLoading = useSelector(selectLocationsIsLoading);
    const error = useSelector(selectLocationsError);
    const finalLocations = useSelector(selectFinalLocations);
    
    const [itemsToShow, setItemsToShow] = useState(20);

    // Filter and sort with useMemo
    const sortedLocations = useMemo(() => {
        let filtered = locations;
        
        if (searchLocation) {
            filtered = locations.filter((location) =>
                location.name.toLowerCase().startsWith(searchLocation.toLowerCase()),
            );
        }

        if (showFavorites) {
            filtered = filtered.filter((location) => favorites.includes(location.id));
        }

        // Sorting
        const sorted = [...filtered].sort((a, b) => {
            if (sortOrder === 'asc') {
                return a.name.localeCompare(b.name);
            } else {
                return b.name.localeCompare(a.name);
            }
        });

        return sorted;
    }, [locations, searchLocation, showFavorites, favorites, sortOrder]);

    //Infinite scroll
    const handleScroll = useCallback(() => {
        if (
            window.innerHeight + window.scrollY >= document.body.offsetHeight - 200
        ) {
            if (itemsToShow < sortedLocations.length) {
                setItemsToShow((prev) => prev + 20);
            }
        }
    }, [itemsToShow, sortedLocations.length]);

    //Call handleScroll
    useEffect(() => {
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, [handleScroll]);

    //Add-Remove favorites using Redux
    const handleToggleFavorite = useCallback((locationId) => {
        dispatch(toggleFavorite(locationId));
    }, [dispatch]);

    // Fetch data from API
    useEffect(() => {
        const getLocations = async () => {
            if (token) {
                dispatch(setLoading(true));
                try {
                    const data = await fetchLocations(token);
                    dispatch(setLocations(data.data));
                } catch (error) {
                    console.error('Error fetching locations:', error);
                    dispatch(setError('Failed, please try again.'));
                } finally {
                    dispatch(setLoading(false));
                }
            }
        };
        getLocations();
    }, [token, dispatch]);

    if (isLoading) {
        return (
            <>
                <Typography
                    marginBottom="25px"
                    color="rgba(129, 136, 145, 1)"
                    variant="h2"
                >
          Safepaws
                </Typography>
                <CircularProgress />
            </>
        );
    }

    if (error)
        return (
            <>
                <Typography color="rgba(122, 127, 133, 1)" variant="h1">
                    Safepaws
                </Typography>
            </>
        );
    return (
        <>
            <div className="search-container">
                <Typography
                    color="rgba(255, 255, 255, 1)"
                    fontSize="2rem"
                    variant="h3"
                    sx={{
                        position: 'absolute',
                        left: '15px',
                        margin: 0,
                        fontWeight: 'bold',
                    }}
                >
                    Safepaws
                </Typography>
                <TextField
                    id="outlind-basic"
                    variant="outlined"
                    type="text"
                    className="search-input"
                    autoFocus
                    placeholder="Search Location"
                    value={searchLocation}
                    onChange={(e) => dispatch(setSearchQuery(e.target.value))}
                    sx={{
                        '& .MuiInputBase-input': {
                            color: 'white',
                            opacity: 1,
                        },
                        '& .MuiInputBase-input::placeholder': {
                            color: 'white',
                            opacity: 1,
                        },
                        '& .MuiOutlinedInput-root': {
                            borderRadius: '21px',
                            '& fieldset': {
                                borderColor: '#1976d2',
                                borderWidth: '2px',
                            },
                            '&:hover fieldset': {
                                borderColor: '#42a5f5',
                            },
                        },
                    }}
                />

                <Box sx={{ minWidth: 160 }}>
                    <FormControl fullWidth>
                        <InputLabel
                            id="demo-simple-select-label"
                            sx={{
                                color: 'white !important',
                                '&.Mui-focused': {
                                    color: 'white !important',
                                },
                            }}
                        >
                            Sorting
                        </InputLabel>
                        <Select
                            color="white"
                            labelId="demo-simple-select-label"
                            id="demo-simple-select"
                            value={sortOrder}
                            label="Sorting"
                            onChange={(e) => dispatch(setSortOrder(e.target.value))}
                            sx={{ bgcolor: '#334155', color: '#ffffff' }}
                            MenuProps={{
                                PaperProps: {
                                    sx: {
                                        bgcolor: '#1e293b',
                                        '& .MuiMenuItem-root': {
                                            padding: 1,
                                            bgcolor: '#334155',
                                        },
                                    },
                                },
                            }}
                        >
                            <MenuItem
                                sx={{
                                    bgcolor: '#334155 !important',
                                    color: 'white',
                                    padding: '12px !important',
                                    '&:hover': { bgcolor: '#42a5f5 !important' },
                                }}
                                value="asc"
                            >
                                Sort A-Z
                            </MenuItem>
                            <MenuItem
                                sx={{
                                    bgcolor: '#334155 !important',
                                    color: 'white',
                                    padding: '12px !important',
                                    '&:hover': { bgcolor: '#42a5f5 !important' },
                                }}
                                value="desc"
                            >
                                Sort Z-A
                            </MenuItem>
                        </Select>
                    </FormControl>
                </Box>
                <Typography
                >
                </Typography>
                <Box sx={{ minWidth: 180 }}>
                    <FormControl fullWidth>
                        <InputLabel
                            id="favorites-filter-label"
                            sx={{
                                color: 'white !important',
                                '&.Mui-focused': {
                                    color: 'white !important',
                                },
                            }}
                        >
                            Show Favorites
                        </InputLabel>
                        <Select
                            color="white"
                            labelId="favorites-filter-label"
                            id="favorites-filter-select"
                            value={showFavorites}
                            label="Show Favorites"
                            onChange={(e) => dispatch(setShowFavorites(e.target.value))}
                            sx={{
                                bgcolor: '#334155',
                                color: '#ffffff',
                            }}
                            MenuProps={{
                                PaperProps: {
                                    sx: {
                                        bgcolor: '#1e293b',
                                        '& .MuiMenuItem-root': {
                                            padding: 1,
                                            bgcolor: '#334155',
                                        },
                                    },
                                },
                            }}
                        >
                            <MenuItem
                                sx={{
                                    bgcolor: '#334155 !important',
                                    color: 'white',
                                    padding: '12px !important',
                                    '&:hover': { bgcolor: '#42a5f5 !important' },
                                }}
                                value={false}
                            >
                                All Locations
                            </MenuItem>
                            <MenuItem
                                sx={{
                                    bgcolor: '#334155 !important',
                                    color: 'white',
                                    padding: '12px !important',
                                    '&:hover': { bgcolor: '#42a5f5 !important' },
                                }}
                                value={true}
                            >
                                Favorites ❤️ 
                            </MenuItem>
                        </Select>
                    </FormControl>
                </Box>
            </div>

            {sortedLocations.length === 0 ? (
                <Typography
                    variant="h6"
                    sx={{
                        textAlign: 'center',
                        mt: 4,
                        color: 'gray',
                        fontStyle: 'italic',
                    }}
                >
                    No locations found
                </Typography>
            ) : (
                <TableContainer
                    component={Paper}
                    sx={{
                        backgroundColor: 'rgb(37, 54, 98)',
                        '& .MuiTableCell-root': {
                            color: 'white',
                        },
                    }}
                >
                    <Table aria-label="collapsible locations table">
                        <TableHead>
                            <TableRow>
                                <TableCell />
                                <TableCell>
                                    <strong>Location Name</strong>
                                </TableCell>
                                <TableCell align="left">
                                    <strong>City</strong>
                                </TableCell>
                                <TableCell align="left">
                                    <strong>Address</strong>
                                </TableCell>
                                <TableCell align="right">
                                    <strong>Actions</strong>
                                </TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {finalLocations.slice(0, itemsToShow).map((location, index) => (
                                <LocationItem
                                    key={index}
                                    location={location}
                                    isFavorite={favorites.some(fav => fav.id === location.id)}
                                    onToggleFavorite={handleToggleFavorite}
                                />
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            )}
        </>
    );
}
