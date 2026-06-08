package com.college.cms.service;

import com.college.cms.model.Attendance;
import com.college.cms.repository.AttendanceRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class AttendanceService {

    @Autowired
    private AttendanceRepository attendanceRepository;

    public Attendance saveAttendance(
            Attendance attendance) {

        return attendanceRepository.save(attendance);
    }

    public List<Attendance> getAllAttendance() {

        return attendanceRepository.findAll();
    }

    public void deleteAttendance(int id) {

        attendanceRepository.deleteById(id);
    }
}