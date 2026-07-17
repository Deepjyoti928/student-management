// Controller for the Home view
angular
  .module('studentManagementApp')
  .controller('HomeController', function ($scope, StudentService) {

    $scope.totalStudents = StudentService.getAll().length;
    $scope.welcomeMessage = 'Welcome to the Student Management System';

  });
