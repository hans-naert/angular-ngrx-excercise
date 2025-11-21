import { Person, Persons, SelectablePerson } from "./Person";
//has array of persons, and booleans for loading, loaded (optional: failed and errorMessage)

export interface State {
  personState: PersonState;
}

export class PersonState {
  persons: SelectablePerson[];
    loading: boolean;   
    loaded: boolean;
    failed?: boolean;
    errorMessage?: string;
    total_selected: number;
}   