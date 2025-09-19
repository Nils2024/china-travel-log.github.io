import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: '/welcome' },
  {
    path: 'welcome',
    loadChildren: () => import('./pages/welcome/welcome.routes').then((m) => m.WELCOME_ROUTES),
  },
  ///
  ///Shanghai
  ///
  {
    path: 'dayOneShanghai',
    loadChildren: () =>
      import('./pages/shanghai/dayOneShanghai/dayOneShanghai.routes').then(
        (m) => m.DAYONESHANGHAI_ROUTES
      ),
  },
  {
    path: 'dayTwoShanghai',
    loadChildren: () =>
      import('./pages/shanghai/dayTwoShanghai/dayTwoShanghai.routes').then(
        (m) => m.DAYTWOSHANGHAI_ROUTES
      ),
  },
  {
    path: 'dayThreeShanghai',
    loadChildren: () =>
      import('./pages/shanghai/dayThreeShanghai/dayThreeShanghai.routes').then(
        (m) => m.DAYTHREESHANGHAI_ROUTES
      ),
  },
  {
    path: 'dayFourShanghai',
    loadChildren: () =>
      import('./pages/shanghai/dayFourShanghai/dayFourShanghai.routes').then(
        (m) => m.DAYFOURSHANGHAI_ROUTES
      ),
  },
  {
    path: 'dayFiveShanghai',
    loadChildren: () =>
      import('./pages/shanghai/dayFiveShanghai/dayFiveShanghai.routes').then(
        (m) => m.DAYFIVESHANGHAI_ROUTES
      ),
  },
  ///
  ///       Peking
  ///
  {
    path: 'dayOnePeking',
    loadChildren: () =>
      import('./pages/peking/One/dayOnePeking.routes').then((m) => m.DAYONEPEKING_ROUTES),
  },
  {
    path: 'dayTwoPeking',
    loadChildren: () =>
      import('./pages/peking/Two/dayTwoPeking.routes').then((m) => m.DAYTWOPEKING_ROUTES),
  },
  {
    path: 'dayThreePeking',
    loadChildren: () =>
      import('./pages/peking/Three/dayThreePeking.routes').then((m) => m.DAYTHREEPEKING_ROUTES),
  },
  {
    path: 'dayFourPeking',
    loadChildren: () =>
      import('./pages/peking/Four/dayFourPeking.routes').then((m) => m.DAYFOURPEKING_ROUTES),
  },
  {
    path: 'dayFivePeking',
    loadChildren: () =>
      import('./pages/peking/Five/dayFivePeking.routes').then((m) => m.DAYFIVEPEKING_ROUTES),
  },
  ///
  /// Xian
  ///
  {
    path: 'dayOneXian',
    loadChildren: () =>
      import('./pages/xian/one/dayOneXian.routes').then((m) => m.DAYONEXIAN_ROUTES),
  },
  {
    path: 'dayTwoXian',
    loadChildren: () =>
      import('./pages/xian/two/dayTwoXian.routes').then((m) => m.DAYTWOXIAN_ROUTES),
  },
  {
    path: 'dayThreeXian',
    loadChildren: () =>
      import('./pages/xian/three/dayThreeXian.routes').then((m) => m.DAYTHREEXIAN_ROUTES),
  },
  {
    path: 'dayFourXian',
    loadChildren: () =>
      import('./pages/xian/four/dayFourXian.routes').then((m) => m.DAYFOURXIAN_ROUTES),
  },
  ///
  /// Abreise
  ///
  {
    path: 'dayOneBack',
    loadChildren: () =>
      import('./pages/abreise/one/dayOneBack.routes').then((m) => m.DAYONEBACK_ROUTES),
  },
];
