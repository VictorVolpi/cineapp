import { useState } from 'react';
import { movies, profiles as initialProfiles, type Profile, type Screen } from '@/lib/mockData';

export function useAuth() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('splash');
  const [profileList, setProfileList] = useState<Profile[]>(initialProfiles);
  const [selectedProfile, setSelectedProfile] = useState<string | null>(null);
  const [selectedMovieId, setSelectedMovieId] = useState<string>(movies[0]?.id ?? '');
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [activeCategory, setActiveCategory] = useState<string>('Todos');

  return {
    profileList,
    setProfileList,
    currentScreen,
    setCurrentScreen,
    selectedProfile,
    setSelectedProfile,
    selectedMovieId,
    setSelectedMovieId,
    searchTerm,
    setSearchTerm,
    activeCategory,
    setActiveCategory,
  };
}