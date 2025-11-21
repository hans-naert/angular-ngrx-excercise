import { inject, Injectable } from "@angular/core";
import { PersonState } from "../core/interfaces/state.interface";
import { Store } from "@ngrx/store";
import { PersonRestService } from "../core/services/person.rest.service";
import { personLoadAction, personLoadFailureAction, personLoadSuccessAction, personSelectAction } from "../core/store/person/person.actions";
import { firstValueFrom } from "rxjs";

@Injectable({ providedIn: 'root' })
export class AppSandbox {
        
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

 public selectPerson(personId: number, selected: boolean) {
    this.store.dispatch(personSelectAction({ personId, selected }));
  }

  public persons$ = this.store.select(state => state.personState.persons);

  public sizeSelection$ = this.store.select(state => state.personState.total_selected);

}
