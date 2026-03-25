import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { City } from '../types';

interface CityState {
  cities: City[];
  loading: boolean;
  query: string;
  selectedCity: City | null;
}

const initialState: CityState = {
  cities: [],
  loading: true,
  query: "",
  selectedCity: null,
};

export const citySlice = createSlice({
  name: 'city',
  initialState,
  reducers: {
    setCities: (state, action: PayloadAction<City[]>) => {
      state.cities = action.payload;
      state.loading = false;
    },
    setQuery: (state, action: PayloadAction<string>) => {
      state.query = action.payload;
    },
    setSelectedCity: (state, action: PayloadAction<City | null>) => {
      state.selectedCity = action.payload;
    },
  },
});

export const { setCities, setQuery, setSelectedCity } = citySlice.actions;
export default citySlice.reducer;