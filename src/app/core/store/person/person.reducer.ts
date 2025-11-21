import { createReducer, on } from '@ngrx/store';
import { PersonState } from '../../interfaces/state.interface';
import { personLoadAction, personLoadSuccessAction, personLoadFailureAction } from './person.actions';

export const initialState: PersonState = {
  persons: [],
  loading: false,
  loaded: false,
  failed: false,
  errorMessage: ''
};

function loadPersonsReducer(state: PersonState) {
  return {
    ...initialState,
    loading: true,
    loaded: false,
    failed: false
  };
}

function loadPersonsSuccessReducer(state: PersonState, payload: { persons: any }) {
  return {
    ...initialState,   
    persons: [payload.persons],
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

export const personReducer = createReducer(
  initialState,
  on(personLoadAction, loadPersonsReducer),
  on(personLoadSuccessAction, loadPersonsSuccessReducer),
  on(personLoadFailureAction, loadPersonsFailureReducer)
);
