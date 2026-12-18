import { createContext } from 'react';

import { AppDataContextValue } from './appDataTypes';

export const AppDataContext = createContext<AppDataContextValue | undefined>(undefined);
