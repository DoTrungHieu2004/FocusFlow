import { SafeAreaProvider } from 'react-native-safe-area-context';

import { ThemeProvider } from './src/theme/ThemeProvider';
import { InsightsScreen } from './src/screens/InsightsScreen';
import { initialTasks } from './src/data/tasks';
import { initialProjects } from './src/data/projects';

export default function App() {
  return (
    <SafeAreaProvider>
      <ThemeProvider>
        <InsightsScreen tasks={initialTasks} projects={initialProjects} />
      </ThemeProvider>
    </SafeAreaProvider>
  );
}
