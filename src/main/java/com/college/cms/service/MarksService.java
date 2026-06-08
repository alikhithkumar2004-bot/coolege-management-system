package com.college.cms.service;

import com.college.cms.model.Marks;
import com.college.cms.repository.MarksRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class MarksService {

    @Autowired
    private MarksRepository marksRepository;

    public Marks saveMarks(Marks marks) {
        return marksRepository.save(marks);
    }

    public List<Marks> getAllMarks() {
        return marksRepository.findAll();
    }

    public void deleteMarks(int id) {
        marksRepository.deleteById(id);
    }
    public Marks updateMarks(int id, Marks marks) {

    marks.setId(id);

    return marksRepository.save(marks);
}
}