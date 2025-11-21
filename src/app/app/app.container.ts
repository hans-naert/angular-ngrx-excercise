import { Component, inject } from '@angular/core';
import { Person } from '../core/interfaces/Person';
import { PersonService } from '../core/services/person.service';
import { Store } from '@ngrx/store';
import { PersonState } from '../core/interfaces/state.interface';
import { AppSandbox } from './app.sandbox';

@Component({
  selector: 'app-root',
  templateUrl: './app.container.html',
  styleUrls: ['./app.container.css']
})
export class AppContainer  {

  sandbox = inject(AppSandbox);

  ngOnInit() {
    this.sandbox.loadPersons();
  }

  persons$ = this.sandbox.persons$;


  trackByFn(index, person: Person) {
    return person.id;
  }
}
