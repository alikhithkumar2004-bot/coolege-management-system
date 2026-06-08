package com.college.cms.controller;

import com.college.cms.model.Result;
import com.college.cms.service.ResultService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin(origins = "*")
@RequestMapping("/results")
public class ResultController {

    @Autowired
    private ResultService resultService;

    @PostMapping
    public Result addResult(@RequestBody Result result) {
        return resultService.saveResult(result);
    }

    @GetMapping
    public List<Result> getAllResults() {
        return resultService.getAllResults();
    }

    @DeleteMapping("/{id}")
    public String deleteResult(@PathVariable int id) {

        resultService.deleteResult(id);

        return "Result Deleted Successfully";
    }
}