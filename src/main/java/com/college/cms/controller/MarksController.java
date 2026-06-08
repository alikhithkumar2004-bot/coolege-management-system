package com.college.cms.controller;

import com.college.cms.model.Marks;
import com.college.cms.service.MarksService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin(origins = "*")
@RequestMapping("/marks")
public class MarksController {

    @Autowired
    private MarksService marksService;

    @PostMapping
    public Marks addMarks(@RequestBody Marks marks) {
        return marksService.saveMarks(marks);
    }

    @GetMapping
    public List<Marks> getAllMarks() {
        return marksService.getAllMarks();
    }

    @DeleteMapping("/{id}")
    public String deleteMarks(@PathVariable int id) {

        marksService.deleteMarks(id);

        return "Marks Deleted Successfully";
    }
    @PutMapping("/{id}")
public Marks updateMarks(
        @PathVariable int id,
        @RequestBody Marks marks) {

    return marksService.updateMarks(id, marks);
}
}