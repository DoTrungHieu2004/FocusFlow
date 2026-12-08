import { SafeAreaProvider } from 'react-native-safe-area-context';

import { ThemeProvider } from './src/theme/ThemeProvider';
import ProjectsScreen from './src/screens/ProjectsScreen';

export default function App() {
  return (
    <SafeAreaProvider>
      <ThemeProvider>
        <ProjectsScreen />
      </ThemeProvider>
    </SafeAreaProvider>
  );
}
