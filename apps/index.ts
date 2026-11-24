import type { AppConfig } from '@core/app';
import { automationExercise } from './automation-exercise/app.config';
import { contactList } from './contact-list/app.config';
import { qapracticeCom } from './qapractice-com/app.config';
import { thathaZonke } from './thatha-zonke/app.config';

export const apps: AppConfig[] = [automationExercise, contactList, qapracticeCom, thathaZonke];
