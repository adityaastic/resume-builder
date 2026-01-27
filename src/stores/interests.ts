import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { produce } from 'immer';
import resumeData from '@/helpers/constants/resume-data.json';
import { IInterestsStore, IInterestGroup, IInterestItem } from './interests.interface';
import { SetState } from './store.interface';

const addGroup = (set: SetState<IInterestsStore>) => (newGroup: IInterestGroup) =>
  set(
    produce((state: IInterestsStore) => {
      state.groups.push(newGroup);
    })
  );

const removeGroup = (set: SetState<IInterestsStore>) => (index: number) =>
  set(
    produce((state: IInterestsStore) => {
      state.groups.splice(index, 1);
    })
  );

const editGroup =
  (set: SetState<IInterestsStore>) => (index: number, updatedGroup: IInterestGroup) =>
    set(
      produce((state: IInterestsStore) => {
        state.groups[index] = updatedGroup;
      })
    );

const addItemToGroup =
  (set: SetState<IInterestsStore>) => (groupIndex: number, item: IInterestItem) =>
    set(
      produce((state: IInterestsStore) => {
        state.groups[groupIndex].items.push(item);
      })
    );

const removeItemFromGroup =
  (set: SetState<IInterestsStore>) => (groupIndex: number, itemIndex: number) =>
    set(
      produce((state: IInterestsStore) => {
        state.groups[groupIndex].items.splice(itemIndex, 1);
      })
    );

const setGroups = (set: SetState<IInterestsStore>) => (values: IInterestGroup[]) =>
  set(() => ({ groups: values }));

export const useInterests = create<IInterestsStore>()(
  persist(
    (set) => ({
      groups: (resumeData as any).interests || [],

      addGroup: addGroup(set),
      removeGroup: removeGroup(set),
      editGroup: editGroup(set),
      addItemToGroup: addItemToGroup(set),
      removeItemFromGroup: removeItemFromGroup(set),
      reset: setGroups(set),
    }),
    { name: 'interests' }
  )
);
