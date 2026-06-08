package com.college.cms.controller;

import com.college.cms.model.Faculty;
import com.college.cms.service.FacultyService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin(origins = "*")
@RequestMapping("/faculty")
public class FacultyController {

    @Autowired
    private FacultyService facultyService;

    @PostMapping
    public Faculty addFaculty(@RequestBody Faculty faculty) {
        return facultyService.saveFaculty(faculty);
    }

    @GetMapping
    public List<Faculty> getFaculty() {
        return facultyService.getAllFaculty();
    }

    @DeleteMapping("/{id}")
    public String deleteFaculty(@PathVariable int id) {

        facultyService.deleteFaculty(id);

        return "Faculty deleted successfully";
    }
}