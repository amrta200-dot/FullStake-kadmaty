import { inject } from '@angular/core';
import { Route, Routes } from '@angular/router';

import { permissionGuard, roleGuard, signedInMatch } from './guards/auth.guard';
import { AuthLayoutComponent } from './layouts/auth-layout/auth-layout.component';
import { DashboardLayoutComponent } from './layouts/dashboard-layout/dashboard-layout.component';
import { PublicLayoutComponent } from './layouts/public-layout/public-layout.component';
import { MessagesComponent } from './pages/account/messages/messages.component';
import { ProfileComponent } from './pages/account/profile/profile.component';
import { RequestsComponent } from './pages/account/requests/requests.component';
import { ReviewsComponent } from './pages/account/reviews/reviews.component';
import { SettingsComponent } from './pages/account/settings/settings.component';
import { AdminOffersComponent } from './pages/admin/admin-offers/admin-offers.component';
import { AdminOverviewComponent } from './pages/admin/admin-overview/admin-overview.component';
import { AdminProjectsComponent } from './pages/admin/admin-projects/admin-projects.component';
import { AdminServicesComponent } from './pages/admin/admin-services/admin-services.component';
import { CategoriesComponent } from './pages/admin/categories/categories.component';
import { PlatformSettingsComponent } from './pages/admin/platform-settings/platform-settings.component';
import { ReportsComponent } from './pages/admin/reports/reports.component';
import { UsersComponent } from './pages/admin/users/users.component';
import { AuthSuccessComponent } from './pages/auth/auth-success/auth-success.component';
import { ForgotPasswordComponent } from './pages/auth/forgot-password/forgot-password.component';
import { LoginComponent } from './pages/auth/login/login.component';
import { RegisterComponent } from './pages/auth/register/register.component';
import { ResetPasswordComponent } from './pages/auth/reset-password/reset-password.component';
import { VerifyCodeComponent } from './pages/auth/verify-code/verify-code.component';
import { CreateProjectComponent } from './pages/customer/create-project/create-project.component';
import { CustomerDashboardComponent } from './pages/customer/customer-dashboard/customer-dashboard.component';
import { FavoritesComponent } from './pages/customer/favorites/favorites.component';
import { MyProjectsComponent } from './pages/customer/my-projects/my-projects.component';
import { ReceivedOffersComponent } from './pages/customer/received-offers/received-offers.component';
import { HomeComponent } from './pages/home/home/home.component';
import { ProviderProfileComponent } from './pages/home/provider-profile/provider-profile.component';
import { ServicesComponent } from './pages/home/services/services.component';
import { AdminsComponent } from './pages/owner/admins/admins.component';
import { ProjectDetailsComponent } from './pages/projects/project-details/project-details.component';
import { ProjectsComponent } from './pages/projects/projects/projects.component';
import { ActiveServicesComponent } from './pages/provider/active-services/active-services.component';
import { MyOffersComponent } from './pages/provider/my-offers/my-offers.component';
import { PortfolioComponent } from './pages/provider/portfolio/portfolio.component';
import { ProviderDashboardComponent } from './pages/provider/provider-dashboard/provider-dashboard.component';
import { NoticeComponent } from './pages/system/notice/notice.component';
import { AuthService } from './services/auth.service';

/** Pages every customer and provider has. */
const accountRoutes: Routes = [
  { path: 'requests', component: RequestsComponent },
  { path: 'messages', component: MessagesComponent },
  { path: 'messages/:threadId', component: MessagesComponent },
  { path: 'reviews', component: ReviewsComponent },
  { path: 'profile', component: ProfileComponent },
  { path: 'settings', component: SettingsComponent },
];

/** Admin pages, shared by the /admin and /owner areas. */
const adminRoutes: Routes = [
  { path: 'overview', component: AdminOverviewComponent },
  { path: 'users', component: UsersComponent, data: { permission: 'users' } },
  { path: 'customers', component: UsersComponent, data: { permission: 'users', only: 'customer' } },
  { path: 'providers', component: UsersComponent, data: { permission: 'users', only: 'provider' } },
  { path: 'projects', component: AdminProjectsComponent, data: { permission: 'projects' } },
  { path: 'offers', component: AdminOffersComponent, data: { permission: 'projects' } },
  { path: 'services', component: AdminServicesComponent, data: { permission: 'catalog' } },
  { path: 'categories', component: CategoriesComponent, data: { permission: 'catalog' } },
  { path: 'reports', component: ReportsComponent, data: { permission: 'reviews' } },
  { path: 'settings', component: PlatformSettingsComponent, data: { permission: 'settings' } },
].map((route) => ({ ...route, canActivate: [permissionGuard] }));

function dashboardArea(path: string, guard: Route['canActivate'], children: Routes): Route {
  return {
    path,
    component: DashboardLayoutComponent,
    canActivate: guard,
    children: [{ path: '', pathMatch: 'full', redirectTo: 'overview' }, ...children],
  };
}

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'auth/login' },

  // Authentication pages
  {
    path: 'auth',
    component: AuthLayoutComponent,
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'login' },
      { path: 'login', component: LoginComponent },
      { path: 'register', component: RegisterComponent },
      { path: 'forgot-password', component: ForgotPasswordComponent },
      { path: 'verify', component: VerifyCodeComponent },
      { path: 'reset-password', component: ResetPasswordComponent },
      { path: 'success', component: AuthSuccessComponent },
    ],
  },

  // Sends each role to its own dashboard
  {
    path: 'dashboard',
    pathMatch: 'full',
    redirectTo: () => {
      const auth = inject(AuthService);
      return auth.user() ? `${auth.homePath()}/overview` : '/session-required';
    },
  },

  // Customer pages
  dashboardArea('customer', [roleGuard('customer')], [
    { path: 'overview', component: CustomerDashboardComponent },
    { path: 'my-projects', component: MyProjectsComponent },
    { path: 'publish', component: CreateProjectComponent },
    { path: 'received', component: ReceivedOffersComponent },
    { path: 'favorites', component: FavoritesComponent },
    ...accountRoutes,
  ]),

  // Provider pages
  dashboardArea('provider', [roleGuard('provider')], [
    { path: 'overview', component: ProviderDashboardComponent },
    { path: 'browse', component: ProjectsComponent },
    { path: 'my-offers', component: MyOffersComponent },
    { path: 'active', component: ActiveServicesComponent },
    { path: 'portfolio', component: PortfolioComponent },
    ...accountRoutes,
  ]),

  // Admin and owner pages
  dashboardArea('admin', [roleGuard('admin')], adminRoutes),
  dashboardArea('owner', [roleGuard('owner')], [
    ...adminRoutes,
    { path: 'admins', component: AdminsComponent, data: { permission: 'owner' }, canActivate: [permissionGuard] },
  ]),

  // A project opens inside the dashboard when signed in...
  {
    path: 'projects/:id',
    component: DashboardLayoutComponent,
    canMatch: [signedInMatch],
    children: [{ path: '', component: ProjectDetailsComponent }],
  },

  // ...and every other public page uses the public layout
  {
    path: '',
    component: PublicLayoutComponent,
    children: [
      { path: 'home', component: HomeComponent },
      { path: 'how', component: HomeComponent, data: { section: 'how-market' } },
      { path: 'services', component: ServicesComponent },
      { path: 'services/:category', component: ServicesComponent },
      { path: 'providers/:id', component: ProviderProfileComponent },
      { path: 'projects', component: ProjectsComponent },
      { path: 'projects/:id', component: ProjectDetailsComponent },
      { path: 'session-required', component: NoticeComponent, data: { kind: 'session' } },
      { path: 'forbidden', component: NoticeComponent, data: { kind: 'forbidden' } },
      { path: '**', component: NoticeComponent, data: { kind: 'not-found' } },
    ],
  },
];
