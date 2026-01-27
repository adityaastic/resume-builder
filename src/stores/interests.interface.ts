export interface IInterestItem {
  name: string;
}

export interface IInterestGroup {
  domain: string;
  items: IInterestItem[];
}

export interface IInterestsStore {
  groups: IInterestGroup[];
  addGroup: (newGroup: IInterestGroup) => void;
  removeGroup: (index: number) => void;
  editGroup: (index: number, updatedGroup: IInterestGroup) => void;
  addItemToGroup: (groupIndex: number, item: IInterestItem) => void;
  removeItemFromGroup: (groupIndex: number, itemIndex: number) => void;
  reset: (values: IInterestGroup[]) => void;
}
