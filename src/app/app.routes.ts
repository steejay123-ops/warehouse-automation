import { Routes } from '@angular/router';
import { LabelDesigner } from './features/label-designer/label-designer';
import { TeamAllocation } from './features/team-allocation/team-allocation';
import { Gatepass } from './features/gatepass/gatepass';
import { AuditTrail } from './features/audit-trail/audit-trail';

export const routes: Routes = [
  { path: '', redirectTo: '/label-designer', pathMatch: 'full' },
  { path: 'label-designer', component: LabelDesigner },
  { path: 'team-allocation', component: TeamAllocation },
  { path: 'gatepass', component: Gatepass },
  { path: 'audit-trail', component: AuditTrail }
];