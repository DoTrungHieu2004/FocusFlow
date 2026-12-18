import { useContext } from 'react';

import { AppDataContext } from './AppDataContext';

export function useAppData() {
  const context = useContext(AppDataContext);

  if (context === undefined) {
    throw new Error(
      'useAppData must be used within an AppDataProvider. ' +
        'Wrap your application with AppDataProvider.',
    );
  }

  return context;
}
