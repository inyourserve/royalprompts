import React, { useState } from 'react';
import HomePage from './components/HomePage';
import PromptDetailsPage from './components/PromptDetailsPage';
import FavouritesPage from './components/FavouritesPage';
import HowToUsePage from './components/HowToUsePage';
import MenuDrawer from './components/MenuDrawer';

export type Prompt = {
  id: string;
  title: string;
  image: string;
  category: string;
  isLocked: boolean;
  isFavourite: boolean;
  instagramLink?: string;
  promptText: string;
};

export type AppState = {
  currentPage: 'home' | 'prompt-details' | 'favourites' | 'how-to-use';
  selectedPrompt: Prompt | null;
  favourites: string[];
  showMenu: boolean;
};

function App() {
  const [appState, setAppState] = useState<AppState>({
    currentPage: 'home',
    selectedPrompt: null,
    favourites: [],
    showMenu: false,
  });

  const navigateTo = (page: AppState['currentPage'], prompt?: Prompt) => {
    setAppState(prev => ({
      ...prev,
      currentPage: page,
      selectedPrompt: prompt || null,
      showMenu: false,
    }));
  };

  const toggleFavourite = (promptId: string) => {
    setAppState(prev => ({
      ...prev,
      favourites: prev.favourites.includes(promptId)
        ? prev.favourites.filter(id => id !== promptId)
        : [...prev.favourites, promptId],
    }));
  };

  const toggleMenu = () => {
    setAppState(prev => ({
      ...prev,
      showMenu: !prev.showMenu,
    }));
  };

  const renderContent = () => {
    switch (appState.currentPage) {
      case 'home':
        return (
          <HomePage
            onPromptSelect={(prompt) => navigateTo('prompt-details', prompt)}
            onMenuToggle={toggleMenu}
            favourites={appState.favourites}
            onFavouriteToggle={toggleFavourite}
          />
        );
      case 'prompt-details':
        return (
          <PromptDetailsPage
            prompt={appState.selectedPrompt!}
            onBack={() => navigateTo('home')}
            onFavouriteToggle={toggleFavourite}
            isFavourite={appState.favourites.includes(appState.selectedPrompt!.id)}
          />
        );
      case 'favourites':
        return (
          <FavouritesPage
            onBack={() => navigateTo('home')}
            onPromptSelect={(prompt) => navigateTo('prompt-details', prompt)}
            favourites={appState.favourites}
            onFavouriteToggle={toggleFavourite}
          />
        );
      case 'how-to-use':
        return (
          <HowToUsePage
            onBack={() => navigateTo('home')}
          />
        );
      default:
        return (
          <HomePage
            onPromptSelect={(prompt) => navigateTo('prompt-details', prompt)}
            onMenuToggle={toggleMenu}
            favourites={appState.favourites}
            onFavouriteToggle={toggleFavourite}
          />
        );
    }
  };

  return (
    <div className="h-full flex flex-col">
      {/* Status Bar */}
      <div className="flex justify-between items-center px-5 py-3 bg-transparent">
        <span className="text-white font-medium text-sm">9:41</span>
        <div className="flex items-center gap-1 text-white">
          <span className="text-xs">••••</span>
          <span>📶</span>
          <span>🔋</span>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-hidden relative">
        {renderContent()}
      </div>

      {/* Menu Drawer */}
      {appState.showMenu && (
        <MenuDrawer
          onClose={() => toggleMenu()}
          onNavigate={(page) => navigateTo(page)}
        />
      )}
    </div>
  );
}

export default App;