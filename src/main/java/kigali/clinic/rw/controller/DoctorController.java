package kigali.clinic.rw.controller;

import java.util.Optional;
import java.util.UUID;
import java.sql.Date;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import java.util.List;
import org.springframework.web.bind.annotation.*;
import kigali.clinic.rw.domain.Appointment;
import kigali.clinic.rw.domain.Doctor;
import kigali.clinic.rw.service.AppointmentService;
import kigali.clinic.rw.service.DoctorService;

@RestController
@RequestMapping("/api/doctor")
@CrossOrigin("*")
public class DoctorController {

    @Autowired
    private DoctorService doctorService;
    @Autowired
private AppointmentService appointmentService;

    @PostMapping(
        value = "/save",
        consumes = MediaType.APPLICATION_JSON_VALUE,
        produces = MediaType.APPLICATION_JSON_VALUE
    )
    public ResponseEntity<String> saveDoctor(
            @RequestBody Doctor doctor,
            @RequestParam(value = "officeNumber", required = false) Integer officeNumber) {

        if (officeNumber == null) {
            return ResponseEntity.badRequest().body("Office number is required");
        }

        String msg = doctorService.saveDoctor(doctor, officeNumber);

        return new ResponseEntity<>(msg, HttpStatus.CREATED);
    }

    @GetMapping("/by-specialization")
    public ResponseEntity<List<Doctor>> findDoctorsBySpecialization(
        @RequestParam String name) {

    List<Doctor> doctors = doctorService.findDoctorsBySpecialization(name);

    return ResponseEntity.ok(doctors);
}


@GetMapping("/without-office")
public ResponseEntity<List<Doctor>> findDoctorsWithoutOffice() {
    List<Doctor> doctors = doctorService.findDoctorsWithoutOffice();
    return ResponseEntity.ok(doctors);
}


    @GetMapping(
        value = "/{id}",
        produces = MediaType.APPLICATION_JSON_VALUE
    )
    public ResponseEntity<?> getDoctorById(
            @PathVariable UUID id) {

        Optional<Doctor> doctor =
                doctorService.getDoctorById(id);

        if (doctor.isPresent()) {
            return ResponseEntity.ok(doctor.get());
        }

        return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Doctor not found with id: " + id);
    }

    @PutMapping("/{doctorId}/specializations/{specializationId}")
    public ResponseEntity<String> addSpecialization(
        @PathVariable UUID doctorId,
        @PathVariable UUID specializationId) {
        String message = doctorService.addSpecialization(
            doctorId, specializationId);

    return ResponseEntity.ok(message);
}

    @DeleteMapping("/{doctorId}/specializations/{specializationId}")
    public ResponseEntity<String> removeSpecialization(
        @PathVariable UUID doctorId,
        @PathVariable UUID specializationId) {

    String message = doctorService.removeSpecialization(
        doctorId, specializationId);

    return ResponseEntity.ok(message);
}

    @PatchMapping("/{doctorId}/office")
    public ResponseEntity<String> changeDoctorOffice(
        @PathVariable UUID doctorId,
        @RequestParam Integer officeNumber) {

    String message = doctorService.changeDoctorOffice(doctorId, officeNumber);

    return ResponseEntity.ok(message);
}

    @GetMapping("/{doctorId}/agenda")
    public ResponseEntity<List<Appointment>> getDoctorAgenda(
        @PathVariable UUID doctorId,
        @RequestParam Date date) {

    List<Appointment> appointments = appointmentService.getDoctorAgenda(doctorId, date);

    return ResponseEntity.ok(appointments);
}

    @GetMapping("/search")
    public ResponseEntity<List<Doctor>> searchDoctors(
        @RequestParam String name) {

    List<Doctor> doctors = doctorService.searchDoctorsByName(name);
    return ResponseEntity.ok(doctors);
}

    @GetMapping("/workload")
    public ResponseEntity<List<Object[]>> getDoctorWorkload(
        @RequestParam java.sql.Date start,
        @RequestParam java.sql.Date end) {

        List<Object[]> workload =
            appointmentService.getDoctorWorkload(start, end);

    return ResponseEntity.ok(workload);
}


    @DeleteMapping("/{doctorId}")
    public ResponseEntity<String> deleteDoctor(@PathVariable UUID doctorId) {

    String message = doctorService.deleteDoctor(doctorId);

    return ResponseEntity.ok(message);
}
}