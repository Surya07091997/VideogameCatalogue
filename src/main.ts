import { Component } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { RouterOutlet, provideRouter, Routes } from '@angular/router';
import { BrowseComponent } from './app/components/game-list/game-list.component';
import { EditComponent } from './app/components/game-edit/game-edit.component';
import { provideHttpClient } from '@angular/common/http';

const routes: Routes = [
  { path: '', component: BrowseComponent },
  { path: 'edit/:id', component: EditComponent },
  { path: '**', redirectTo: '' }
];

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  template: `
    <div class="app-container">
      <router-outlet></router-outlet>
    </div>
  `,
  styles: [`
    .app-container {
      min-height: 100vh;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    }
  `]
})
export class App {}

bootstrapApplication(App, {
  providers: [
    provideRouter(routes),
    provideHttpClient()
  ]
});