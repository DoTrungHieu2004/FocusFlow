import { ThemeProvider } from './src/theme/ThemeProvider';
import ThemeTestScreen from './src/screens/ThemeTestScreen';

export default function App() {
  return (
    <ThemeProvider>
      <ThemeTestScreen />
    </ThemeProvider>
  );
}
