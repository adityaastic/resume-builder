export interface ISpokenLanguage {
  name: string;
  proficiency: string;
}

export interface ISpokenLanguagesStore {
  languages: ISpokenLanguage[];
  add: (newLanguage: ISpokenLanguage) => void;
  remove: (index: number) => void;
  edit: (index: number, updatedLanguage: ISpokenLanguage) => void;
  reset: (values: ISpokenLanguage[]) => void;
}
