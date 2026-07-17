// Service that manages student data.
// Uses simple in-memory storage so the app works with no backend/server.
angular
  .module('studentManagementApp')
  .service('StudentService', function () {

    var students = [
      { id: 1, name: 'Aarav Shah', course: 'Computer Science', marks: 88 },
      { id: 2, name: 'Diya Patel', course: 'Mechanical Engineering', marks: 76 },
      { id: 3, name: 'Kabir Mehta', course: 'Electronics', marks: 92 }
    ];

    var nextId = 4;

    this.getAll = function () {
      return students;
    };

    this.add = function (student) {
      student.id = nextId++;
      students.push(student);
    };

    this.remove = function (id) {
      var index = students.findIndex(function (s) { return s.id === id; });
      if (index !== -1) {
        students.splice(index, 1);
      }
    };

    this.update = function (updatedStudent) {
      var index = students.findIndex(function (s) { return s.id === updatedStudent.id; });
      if (index !== -1) {
        students[index] = updatedStudent;
      }
    };

  });
