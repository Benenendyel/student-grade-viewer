package com.practice.backend.service;

import com.practice.backend.models.Student;

import org.springframework.stereotype.Service;

import java.io.BufferedReader;
import java.io.BufferedWriter;
import java.io.FileReader;
import java.io.FileWriter;
import java.io.IOException;
import java.util.ArrayList;

@Service
public class StudentService {

    private static final String CSV_PATH = "src/main/resources/students.csv";
    private ArrayList<Student> studentList = new ArrayList<>();

    public synchronized ArrayList<Student> loadStudentList() {
        ArrayList<Student> temporaryList = new ArrayList<>();

        try (BufferedReader reader = new BufferedReader(new FileReader(CSV_PATH))) {
            reader.readLine(); // to skip the header

            String line;
            while ((line = reader.readLine()) != null) {
                String[] values = line.split(",");

                if (values.length > 2) {
                    temporaryList.add(
                            new Student(values[0], values[1], Double.parseDouble(values[2])));
                }
            }

        } catch (IOException e) {
            e.printStackTrace();
        }

        studentList = temporaryList;
        selectionSort();
        return studentList;
    }

    public synchronized ArrayList<Student> deleteStudent(String studentId) {
        loadStudentList();
        ArrayList<Student> temporaryList = new ArrayList<>();

        for (Student student : studentList) {
            if (!student.getId().equals(studentId)) {
                temporaryList.add(student);
            }
        }

        try (BufferedWriter writer = new BufferedWriter(new FileWriter(CSV_PATH))) {

            writer.write("id,name,grade");
            writer.newLine();

            for (Student student : temporaryList) {
                writer.write(student.getId() + "," + student.getName() + "," + student.getGrade());
                writer.newLine();
            }

            writer.close();
        } catch (IOException e) {
            e.printStackTrace();
        }

        studentList = temporaryList;
        return studentList;
    }

    public synchronized ArrayList<Student> addStudent(String studentName, double studentGrade) {
        loadStudentList();

        int nextId = generateNextId();
        studentList.add(new Student(String.valueOf(nextId), studentName, studentGrade));
        selectionSort();

        try (BufferedWriter writer = new BufferedWriter(new FileWriter(CSV_PATH, true))) {
            writer.write(nextId + "," + studentName + "," + studentGrade);
            writer.newLine();
        } catch (IOException e) {
            e.printStackTrace();
        }

        return studentList;
    }

    private int generateNextId() {
        int counter = 1;
        for (Student student : studentList) {
            if (Integer.parseInt(student.getId()) == counter) {
                counter++;
            } else {
                break;
            }
        }

        return counter;
    }

    private void selectionSort() {
        for (int i = 0; i < studentList.size() - 1; i++) {
            for (int j = i + 1; j < studentList.size(); j++) {
                if (Integer.parseInt(studentList.get(j).getId())
                        < Integer.parseInt(studentList.get(i).getId())) {
                    Student temp = studentList.get(i);
                    studentList.set(i, studentList.get(j));
                    studentList.set(j, temp);
                }
            }
        }
    }
}
