import { useContext } from 'react';
import { SavedPlacesContext } from '../context/SavedPlacesContext';

export function useSavedPlaces() {
  const context = useContext(SavedPlacesContext);
  if (!context) {
    throw new Error('useSavedPlaces must be used within a SavedPlacesProvider');
  }
  return context;
}
