import { create } from 'zustand';

interface BookingState {
  name: string;
  mobile: string;
  date: string;
  setName: (n: string) => void;
  setMobile: (m: string) => void;
  setDate: (d: string) => void;
  reset: () => void;
}

export const useBookingStore = create<BookingState>((set) => ({
  name: '',
  mobile: '',
  date: '',
  setName: (name) => set({ name }),
  setMobile: (mobile) => set({ mobile }),
  setDate: (date) => set({ date }),
  reset: () => set({ name: '', mobile: '', date: '' }),
}));
