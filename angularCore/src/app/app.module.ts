import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { SidebarComponent } from './layoutes/sidebar/sidebar.component';
import { ParentComponent } from './components/lifecyclehooks/parent/parent.component';
import { ChildComponent } from './components/lifecyclehooks/child/child.component';

@NgModule({
  declarations: [
    AppComponent,
    SidebarComponent,
    ParentComponent,
    ChildComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
