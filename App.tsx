import { SafeAreaProvider } from 'react-native-safe-area-context';

import { ThemeProvider } from './src/theme/ThemeProvider';
import TasksScreen from './src/screens/TasksScreen';

export default function App() {
  return (
    <SafeAreaProvider>
      <ThemeProvider>
        <TasksScreen />
      </ThemeProvider>
    </SafeAreaProvider>
  );
}
