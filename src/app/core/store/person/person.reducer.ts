import { createReducer, on } from '@ngrx/store';
import { PersonState } from '../../interfaces/state.interface';
import { personLoadAction, personLoadSuccessAction, personLoadFailureAction, personSelectAction, personDeselectAction } from './person.actions';

export const initialState: PersonState = {
  persons: [],
  loading: false,
  loaded: false,
  failed: false,
  errorMessage: '',
  total_selected: 0
};

function loadPersonsReducer(state: PersonState) {
  return {
    ...initialState,
    loading: true,
    loaded: false,
    failed: false,
  };
}

function loadPersonsSuccessReducer(state: PersonState, payload: { persons: any }) {
  return {
    ...state,   
    persons: payload.persons,
    loading: false,
    loaded: true,
    failed: false
  };
}

function loadPersonsFailureReducer(state: PersonState, payload: { errorMessage: string }) {
    return {
      ...initialState,
      loading: false,
      loaded: false,
      failed: true,
      errorMessage: payload.errorMessage
    };
}

function selectPersonReducer(state: PersonState, payload: { personId: number, selected: boolean }) {
    const updatedPersons = state.persons.map(person => {    
        if (person.id === payload.personId) {
            return { ...person, selected: payload.selected };
        }
        return person;
    });

    const totalSelected = updatedPersons.filter(person => person.selected).length;

    return {
        ...state,
        persons: updatedPersons,
        total_selected: totalSelected
    };
}

function deselectPersonReducer(state: PersonState, payload: { personId: number }) {
    const updatedPersons = state.persons.map(person => {    
        if (person.id === payload.personId) {   
            return { ...person, selected: false };
        }
        return person;
    });

    const totalSelected = updatedPersons.filter(person => person.selected).length;  
    return {
        ...state,
        persons: updatedPersons,
        total_selected: totalSelected
    };
}   

export const personReducer = createReducer(
  initialState,
  on(personLoadAction, loadPersonsReducer),
  on(personLoadSuccessAction, loadPersonsSuccessReducer),
  on(personLoadFailureAction, loadPersonsFailureReducer),
  on(personSelectAction, selectPersonReducer),
  on(personDeselectAction, deselectPersonReducer)
);
