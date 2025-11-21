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

export const personReducer = createReducer(
  initialState,
  on(personLoadAction, (state) => ({
    ...state,
    loading: true,
    loaded: false,
    failed: false
  })),
  on(personLoadSuccessAction, (state, { persons }) => ({
    ...state,
    persons: [persons],
    loading: false,
    loaded: true,
    failed: false
  })),
  on(personLoadFailureAction, (state, { errorMessage }) => ({
    ...state,
    loading: false,
    loaded: false,
    failed: true,
    errorMessage
  }))
);
