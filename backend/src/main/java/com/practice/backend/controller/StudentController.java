package com.practice.backend.controller;

import com.practice.backend.models.Student;
import com.practice.backend.service.StudentService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.Map;

@RestController
@CrossOrigin(origins = "http://localhost:5173")
public class StudentController {

    @Autowired private StudentService service;

    @GetMapping("/api/students")
    public List<Student> getAll() {
        return service.loadStudentList();
    }

    @DeleteMapping("/api/students")
    public List<Student> deleteStudent(@RequestBody Map<String, String> body) {
        return service.deleteStudent(body.get("id"));
    }

    @PostMapping("api/students")
    public List<Student> addStudent(@RequestBody Map<String, String> body) {
        return service.addStudent(
                body.get("studentName"), Double.parseDouble(body.get("studentGrade")));
    }
}
