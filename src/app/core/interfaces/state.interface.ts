import { Persons } from "./Person";
//has array of persons, and booleans for loading, loaded (optional: failed and errorMessage)

export interface State {
  personState: PersonState;
}

export class PersonState {
  persons: Persons[];
    loading: boolean;   
    loaded: boolean;
    failed?: boolean;
    errorMessage?: string;
}   