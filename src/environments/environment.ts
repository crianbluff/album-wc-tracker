// This file can be replaced during build by using the `fileReplacements` array.
// `ng build` replaces `environment.ts` with `environment.prod.ts`.
// The list of file replacements can be found in `angular.json`.

export const environment = {
  production: false,
  endpointBaseHp: 'https://hp-api.onrender.com/api',
  endpointBasePhotos: 'https://api.unsplash.com/search/photos',
  apiKeyUnsplash: 'Client-ID 5ZTVQnk5SK6wxh-nNpekY5CVBe6gTDgPnqEEI_9JbSQ',
  endpointBaseTest400: 'https://httpbin.org/status/400',
  endpointBaseTest401: 'https://httpbin.org/status/401',
  endpointBaseTest403: 'https://httpbin.org/status/403',
  endpointBaseTest404: 'https://httpbin.org/status/404',
  endpointBaseTest500: 'https://httpbin.org/status/500',
  endpointBaseCountryMap: 'https://raw.githubusercontent.com',
  STORAGE_KEY_ALBUM: 'album'
};

/*
 * For easier debugging in development mode, you can import the following file
 * to ignore zone related error stack frames such as `zone.run`, `zoneDelegate.invokeTask`.
 *
 * This import should be commented out in production mode because it will have a negative impact
 * on performance if an error is thrown.
 */
// import 'zone.js/plugins/zone-error';  // Included with Angular CLI.
