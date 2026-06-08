package com.college.cms.repository;

import com.college.cms.model.Marks;
import org.springframework.data.jpa.repository.JpaRepository;

public interface MarksRepository
        extends JpaRepository<Marks, Integer> {

}