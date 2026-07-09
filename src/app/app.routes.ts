import { RouterModule, Routes } from '@angular/router';
import { NgModule } from '@angular/core';

import { Home } from './home/home';
import { AdoptionComponent } from './adoption/adoption';
import { RescueComponent } from './rescue/rescue';
import { GreenPawsComponent } from './greenpaws/greenpaws';
import { About } from './about/about';
import { PetioraAiComponent } from './petiora-ai/petiora-ai';
// import { VetChatWidgetComponent } from './vet-chat-widget/vet-chat-widget';
// import { ChatbotComponent } from './chatbot/chatbot';
// import { Chatbot } from './chatbot/chatbot';
// import { ChatbotComponent } from './chatbot/chatbot';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'rescue', component: RescueComponent },
  { path: 'adoption', component: AdoptionComponent },
  { path: 'greenpaws', component: GreenPawsComponent },
  { path: 'vet', component: PetioraAiComponent},
  // {path: 'vet', component: VetChatWidgetComponent},
  { path: 'donation', loadComponent: () => import('./donation/donation').then(m => m.DonationComponent) }, // FIXED
  { path: 'about', component: About },
  {
    path: 'auth',
    loadComponent: () => import('./flip-auth/flip-auth').then(m => m.FlipAuthComponent)
  },
  {
    path: 'user-info',
    loadComponent: () => import('./user-info/user-info').then(m => m.UserInfoComponent)
  },
  { path: '**', redirectTo: '' }
];

