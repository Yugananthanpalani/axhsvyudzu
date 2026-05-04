import type { RegistrationData } from '../types/registration';

const STORAGE_KEY = 'chess_academy_registrations';

export const getRegistrations = (): RegistrationData[] => {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return [];

  try {
    const parsed = JSON.parse(raw) as RegistrationData[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

export const saveRegistration = (registration: RegistrationData): void => {
  const current = getRegistrations();
  const updated = [registration, ...current];
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  window.dispatchEvent(new Event('registrations-updated'));
};
