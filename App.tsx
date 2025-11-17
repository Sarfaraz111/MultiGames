
import React from 'react';
import Layout from './components/Layout';
import { NavigationProvider } from './hooks/useNavigation';
import { GameViewProvider } from './hooks/useGameView';

const App: React.FC = () => {
  return (
    <NavigationProvider>
      <GameViewProvider>
        <Layout />
      </GameViewProvider>
    </NavigationProvider>
  );
};

export default App;