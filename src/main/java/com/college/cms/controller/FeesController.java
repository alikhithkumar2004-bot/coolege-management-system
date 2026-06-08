package com.college.cms.controller;

import com.college.cms.model.Fees;
import com.college.cms.service.FeesService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin(origins = "*")
@RequestMapping("/fees")
public class FeesController {

    @Autowired
    private FeesService feesService;

    @PostMapping
    public Fees addFees(@RequestBody Fees fees) {
        return feesService.saveFees(fees);
    }
@GetMapping("/test")
public String test() {
    return "Fees Controller Working";
}
    @GetMapping
    public List<Fees> getAllFees() {
        return feesService.getAllFees();
    }

    @DeleteMapping("/{id}")
    public String deleteFees(@PathVariable int id) {

        feesService.deleteFees(id);

        return "Fees Record Deleted Successfully";
    }

    @PutMapping("/{id}")
    public Fees updateFees(@PathVariable int id,
                           @RequestBody Fees fees) {

        return feesService.updateFees(id, fees);
    }
}