package com.college.cms.service;

import com.college.cms.model.Fees;
import com.college.cms.repository.FeesRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class FeesService {

    @Autowired
    private FeesRepository feesRepository;

    public Fees saveFees(Fees fees) {
        return feesRepository.save(fees);
    }

    public List<Fees> getAllFees() {
        return feesRepository.findAll();
    }

    public void deleteFees(int id) {
        feesRepository.deleteById(id);
    }

    public Fees updateFees(int id, Fees fees) {
        fees.setId(id);
        return feesRepository.save(fees);
    }
}