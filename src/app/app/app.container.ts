import { Component, inject } from '@angular/core';
import { Person } from '../core/interfaces/Person';
import { PersonService } from '../core/services/person.service';
import { Store } from '@ngrx/store';
import { PersonState } from '../core/interfaces/state.interface';

@Component({
  selector: 'app-root',
  templateUrl: './app.container.html',
  styleUrls: ['./app.container.css']
})
export class AppContainer  {


  ngOnInit() {
    this.personService.loadPersons();
  }

  private store = inject(Store<PersonState>)

  private personService = inject(PersonService);

  persons$ = this.store.select(state => state.personState.persons);


  trackByFn(index, person: Person) {
    return person.id;
  }
}
