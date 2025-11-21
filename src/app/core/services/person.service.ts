import { inject, Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs/internal/BehaviorSubject';
import { Observable } from 'rxjs/internal/Observable';
import { take } from 'rxjs/operators';
import { PersonRestService } from './person.rest.service';
import { Person } from '../interfaces/Person';
import { PersonState } from '../interfaces/state.interface';
import { Store } from '@ngrx/store';
import { personLoadAction, personLoadSuccessAction, personLoadFailureAction } from '../store/person/person.actions';
import { firstValueFrom } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class PersonService {

  // tslint:disable-next-line:variable-name
  private _persons$ = new BehaviorSubject<Person[]>([]);

  get persons$(): Observable<Person[]> {
    return this._persons$.asObservable();
  }


  private store = inject(Store<PersonState>)

  private personRestService = inject(PersonRestService);

   async loadPersons() {
    this.store.dispatch(personLoadAction());

    try {
      const persons = await firstValueFrom(this.personRestService.getUsers$());
      this.store.dispatch(personLoadSuccessAction({ persons: persons.data }));
    } catch (error) {
      this.store.dispatch(personLoadFailureAction({ errorMessage: error.toString() }));
    }
  }
}
