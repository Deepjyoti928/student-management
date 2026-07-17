// Controller for the Students view (list, add, edit, delete)
angular
  .module('studentManagementApp')
  .controller('StudentController', function ($scope, StudentService) {

    $scope.students = StudentService.getAll();
    $scope.newStudent = {};
    $scope.editingStudent = null;

    $scope.addStudent = function () {
      if (!$scope.newStudent.name || !$scope.newStudent.course) {
        return;
      }
      StudentService.add({
        name: $scope.newStudent.name,
        course: $scope.newStudent.course,
        marks: $scope.newStudent.marks || 0
      });
      $scope.newStudent = {};
    };

    $scope.startEdit = function (student) {
      $scope.editingStudent = angular.copy(student);
    };

    $scope.saveEdit = function () {
      StudentService.update($scope.editingStudent);
      $scope.editingStudent = null;
    };

    $scope.cancelEdit = function () {
      $scope.editingStudent = null;
    };

    $scope.deleteStudent = function (id) {
      StudentService.remove(id);
    };

  });
