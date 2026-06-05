package com.practice.backend.models;

public class Student {

    private String id;
    private String name;
    private double grade;

    public Student() {}

    public Student(String id, String name, double grade) {
        this.id = id;
        this.name = name;
        this.grade = grade;
    }

    public String getName() {
        return this.name;
    }

    public String getId() {
        return this.id;
    }

    public double getGrade() {
        return this.grade;
    }

    public void setName(String name) {
        this.name = name;
    }

    public void setId(String id) {
        this.id = id;
    }

    public void setGrade(double grade) {
        this.grade = grade;
    }
}
