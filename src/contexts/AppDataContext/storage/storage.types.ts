import { AppDataSnapshot } from '@/contexts/AppDataContext/appDataTypes';

export interface StoredAppData {
  version: number;
  data: AppDataSnapshot;
}
