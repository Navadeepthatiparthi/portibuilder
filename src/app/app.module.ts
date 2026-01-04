import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';

import { AppComponent } from './app.component';
import { HeaderComponent } from './components/header/header.component';
import { HeroComponent } from './components/hero/hero.component';
import { ProblemSectionComponent } from './components/problem-section/problem-section.component';
import { SolutionSectionComponent } from './components/solution-section/solution-section.component';
import { TemplatesSectionComponent } from './components/templates-section/templates-section.component';
import { PricingSectionComponent } from './components/pricing-section/pricing-section.component';
import { TestimonialsSectionComponent } from './components/testimonials-section/testimonials-section.component';
import { CtaSectionComponent } from './components/cta-section/cta-section.component';
import { FooterComponent } from './components/footer/footer.component';
import { AuthModalComponent } from './components/auth-modal/auth-modal.component';

@NgModule({
  declarations: [
    AppComponent,
    HeaderComponent,
    HeroComponent,
    ProblemSectionComponent,
    SolutionSectionComponent,
    TemplatesSectionComponent,
    PricingSectionComponent,
    TestimonialsSectionComponent,
    CtaSectionComponent,
    FooterComponent
    ,
    AuthModalComponent
  ],
  imports: [
    BrowserModule
    , FormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
