import { createSlice } from '@reduxjs/toolkit';

const loadFavoritesFromStorage = () => {
    const savedFavorites = localStorage.getItem('locationFavorites');
    return savedFavorites ? JSON.parse(savedFavorites) : [];
};

const locationsSlice = createSlice({
    name: 'locations',
    initialState: {
        locations: [],
        favorites: loadFavoritesFromStorage(),
        searchQuery: '',
        sortOrder: 'asc',
        showFavorites: false,
        isLoading: false,
        error: null,
    },
    reducers: {
        setLocations: (state, action) => {
            state.locations = action.payload;
        },
        toggleFavorite: (state, action) => {
            const locationId = action.payload;
            if (state.favorites.includes(locationId)) {
                state.favorites = state.favorites.filter((id) => id !== locationId);
            } else {
                state.favorites.push(locationId);
            }
            // Save to LocalStorage
            localStorage.setItem('locationFavorites', JSON.stringify(state.favorites));
        },
        
        setSearchQuery: (state, action) => {
            state.searchQuery = action.payload;
        },
        
        setSortOrder: (state, action) => {
            state.sortOrder = action.payload;
        },
        
        toggleShowFavorites: (state) => {
            state.showFavorites = !state.showFavorites;
        },
        
        setShowFavorites: (state, action) => {
            state.showFavorites = action.payload;
        },
        
        setLoading: (state, action) => {
            state.isLoading = action.payload;
        },
        
        setError: (state, action) => {
            state.error = action.payload;
        },
    },
    selectors: {
        selectLocations: state => state.locations,
        selectFavorites: state => {
            return state.locations.filter(location => state.favorites.includes(location.id));
        },
        selectSearchLocations: state => state.searchQuery,
        selectSortOrder: state => state.sortOrder,
        selectShowFavorites: state => state.showFavorites,
        selectLocationsIsLoading: state => state.isLoading,
        selectLocationsError: state => state.error,
        selectFinalLocations: state => {
            const filterText = state.searchQuery
            const sortOrder = state.sortOrder
            let finalLocations = [...state.locations]
            if (filterText) {
                finalLocations = finalLocations.filter(location => location.name.toLowerCase().startsWith(filterText.toLowerCase()))
            }
            return finalLocations.sort((a,b) => {
                if (sortOrder === 'asc') {
                    return a.name.localeCompare(b.name);
                } else {
                    return b.name.localeCompare(a.name);
                }
            })
        } 
    }
});



export const { 
    setLocations, 
    toggleFavorite, 
    setSearchQuery, 
    setSortOrder, 
    toggleShowFavorites,
    setShowFavorites,
    setLoading,
    setError,
} = locationsSlice.actions;

export const {
    selectLocations,
    selectFavorites,
    selectSearchLocations,
    selectSortOrder,
    selectShowFavorites,
    selectLocationsIsLoading,
    selectLocationsError,
    selectFinalLocations
} = locationsSlice.selectors;

export default locationsSlice.reducer;

