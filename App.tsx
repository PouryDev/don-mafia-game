import React, { useState, useEffect } from 'react';
import { I18nManager, View, ActivityIndicator, Platform } from 'react-native';
import { WelcomeScreen } from './src/screens/WelcomeScreen';
import { ScenarioScreen } from './src/screens/ScenarioScreen';
import { PlayerCountScreen } from './src/screens/PlayerCountScreen';
import { RoleRevealScreen } from './src/screens/RoleRevealScreen';
import { Scenario, Role } from './src/types/game';
import { shuffleRoles } from './src/utils/roleShuffler';
import { colors } from './src/constants/theme';
import { loadFonts } from './src/utils/fonts';

type Screen = 'welcome' | 'scenario' | 'playerCount' | 'roleReveal';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('welcome');
  const [selectedScenario, setSelectedScenario] = useState<Scenario | null>(null);
  const [selectedPlayerCount, setSelectedPlayerCount] = useState<number | null>(null);
  const [shuffledRoles, setShuffledRoles] = useState<Role[]>([]);
  const [fontsLoaded, setFontsLoaded] = useState(false);

  // Enable RTL for Persian and load fonts
  useEffect(() => {
    // I18nManager doesn't work on web, so we skip it for web platform
    if (Platform.OS !== 'web') {
      I18nManager.allowRTL(true);
      I18nManager.forceRTL(true);
    }
    
    async function initFonts() {
      await loadFonts();
      setFontsLoaded(true);
    }
    
    initFonts();
  }, []);
  
  if (!fontsLoaded) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: colors.dark.bg }}>
        <ActivityIndicator size="large" color={colors.neon.blue} />
      </View>
    );
  }

  const handleStart = () => {
    setCurrentScreen('scenario');
  };

  const handleSelectScenario = (scenario: Scenario) => {
    setSelectedScenario(scenario);
    setCurrentScreen('playerCount');
  };

  const handleSelectPlayerCount = (count: number) => {
    setSelectedPlayerCount(count);
    if (selectedScenario && selectedScenario.roles[count]) {
      const roles = selectedScenario.roles[count];
      const shuffled = shuffleRoles(roles);
      setShuffledRoles(shuffled);
      setCurrentScreen('roleReveal');
    }
  };

  const handleRestart = () => {
    // Re-shuffle the same scenario and player count
    if (selectedScenario && selectedPlayerCount && selectedScenario.roles[selectedPlayerCount]) {
      const roles = selectedScenario.roles[selectedPlayerCount];
      const shuffled = shuffleRoles(roles);
      setShuffledRoles(shuffled);
      setCurrentScreen('roleReveal');
    }
  };

  const handleBackToMenu = () => {
    setCurrentScreen('welcome');
    setSelectedScenario(null);
    setSelectedPlayerCount(null);
    setShuffledRoles([]);
  };

  const handleBackFromScenario = () => {
    setCurrentScreen('welcome');
    setSelectedScenario(null);
  };

  const handleBackFromPlayerCount = () => {
    setCurrentScreen('scenario');
    setSelectedPlayerCount(null);
  };

  return (
    <>
      {currentScreen === 'welcome' && (
        <WelcomeScreen onStart={handleStart} key="welcome" />
      )}
      
      {currentScreen === 'scenario' && (
        <ScenarioScreen
          onSelectScenario={handleSelectScenario}
          onBack={handleBackFromScenario}
          key="scenario"
        />
      )}
      
      {currentScreen === 'playerCount' && selectedScenario && (
        <PlayerCountScreen
          scenario={selectedScenario}
          onSelectPlayerCount={handleSelectPlayerCount}
          onBack={handleBackFromPlayerCount}
          key="playerCount"
        />
      )}
      
      {currentScreen === 'roleReveal' && shuffledRoles.length > 0 && (
        <RoleRevealScreen
          roles={shuffledRoles}
          onRestart={handleRestart}
          onBackToMenu={handleBackToMenu}
          key="roleReveal"
        />
      )}
    </>
  );
}
