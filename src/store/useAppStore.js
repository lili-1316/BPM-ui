import { create } from 'zustand';

const useAppStore = create((set) => ({

  notifications: [
    'Visa approved for Emma Watson',
    'New application submitted',
  ],

  addNotification: (message) =>
    set((state) => ({
      notifications: [
        message,
        ...state.notifications,
      ],
    })),

}));

export default useAppStore;