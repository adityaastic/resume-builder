import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { produce } from 'immer';
import resumeData from '@/helpers/constants/resume-data.json';
import { ISpokenLanguagesStore, ISpokenLanguage } from './spokenLanguages.interface';
import { SetState } from './store.interface';

const addLanguage = (set: SetState<ISpokenLanguagesStore>) => (newLanguage: ISpokenLanguage) =>
  set(
    produce((state: ISpokenLanguagesStore) => {
      state.languages.push(newLanguage);
    })
  );

const removeLanguage = (set: SetState<ISpokenLanguagesStore>) => (index: number) =>
  set(
    produce((state: ISpokenLanguagesStore) => {
      state.languages.splice(index, 1);
    })
  );

const editLanguage =
  (set: SetState<ISpokenLanguagesStore>) => (index: number, updatedLanguage: ISpokenLanguage) =>
    set(
      produce((state: ISpokenLanguagesStore) => {
        state.languages[index] = updatedLanguage;
      })
    );

const setLanguages = (set: SetState<ISpokenLanguagesStore>) => (values: ISpokenLanguage[]) =>
  set(() => ({ languages: values }));

export const useSpokenLanguages = create<ISpokenLanguagesStore>()(
  persist(
    (set) => ({
      languages: (resumeData as any).spokenLanguages || [],

      add: addLanguage(set),
      remove: removeLanguage(set),
      edit: editLanguage(set),
      reset: setLanguages(set),
    }),
    { name: 'spokenLanguages' }
  )
);
