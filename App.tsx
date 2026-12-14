import { SafeAreaProvider } from 'react-native-safe-area-context';

import { ThemeProvider } from './src/theme/ThemeProvider';
import { ProfileScreen } from './src/screens/ProfileScreen';
import { initialTasks } from './src/data/tasks';
import { initialProjects } from './src/data/projects';

export default function App() {
  return (
    <SafeAreaProvider>
      <ThemeProvider>
        <ProfileScreen
          tasks={initialTasks}
          projects={initialProjects}
          onSettingsPress={() => console.log('onSettingsPress')}
          onEditProfile={() => console.log('onEditProfile')}
          onChangePassword={() => console.log('onChangePassword')}
          onLogout={() => console.log('onLogout')}
        />
      </ThemeProvider>
    </SafeAreaProvider>
  );
}
