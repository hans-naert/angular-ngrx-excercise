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

export const personSelectAction = createAction(
  '[Person] Select Person',
  props<{ personId: number, selected: boolean }>()
);

export const personDeselectAction = createAction(
  '[Person] Deselect Person',
  props<{ personId: number }>()
);