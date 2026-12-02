import { ThemeProvider } from './src/theme/ThemeProvider';
import ComponentShowcaseScreen from './src/screens/ComponentShowcaseScreen';

export default function App() {
  return (
    <ThemeProvider>
      <ComponentShowcaseScreen />
    </ThemeProvider>
  );
}
