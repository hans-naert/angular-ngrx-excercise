import { createAction, props } from '@ngrx/store';

export const personLoadAction = createAction(
  '[Person] Load Persons'
);

export const personLoadSuccessAction = createAction(
  '[Person] Load Persons Success',
  props<{ persons: any }>()
);

export const personLoadFailureAction = createAction(
  '[Person] Load Persons Failure',
  props<{ errorMessage: string }>()
);