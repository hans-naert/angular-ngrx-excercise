import { NgModule } from '@angular/core';
import { StoreModule } from '@ngrx/store';
import { StoreDevtoolsModule } from '@ngrx/store-devtools';
import { personReducer } from './store/person/person.reducer';

const reducers = {
    personState: personReducer
}

@NgModule({
    imports: [
        StoreModule.forRoot(reducers),
        StoreDevtoolsModule.instrument({maxAge: 25, logOnly: false}),    
    ],
})
export class CoreModule { }
