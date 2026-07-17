// Main application module
angular
  .module('studentManagementApp', ['ngRoute'])
  .config(function ($routeProvider, $locationProvider) {

    $routeProvider
      .when('/home', {
        templateUrl: 'views/home.html',
        controller: 'HomeController'
      })
      .when('/students', {
        templateUrl: 'views/student.html',
        controller: 'StudentController'
      })
      .otherwise({
        redirectTo: '/home'
      });

    // Use hash-based routing (works fine when opened as a plain file too)
    $locationProvider.hashPrefix('!');
  });
