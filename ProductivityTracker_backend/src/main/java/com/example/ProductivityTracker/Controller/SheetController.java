package com.example.ProductivityTracker.Controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

import com.example.ProductivityTracker.Entity.Sheet;
import com.example.ProductivityTracker.Repository.SheetRepository;

@RestController
@RequestMapping("/api/sheets")
@CrossOrigin(origins = {
        "http://localhost:5173",
        "https://protectivity-tracker.vercel.app",
        "https://protectivity-tracker-git-main-jamalveves-projects.vercel.app",
        "https://protectivity-tracker-kzkdz7w7e-jamalveves-projects.vercel.app",
        "https://protectivity-tracker-4as2uy9g0-jamalveves-projects.vercel.app"
}, allowedHeaders = "*", methods = {
        RequestMethod.GET,
        RequestMethod.POST,
        RequestMethod.PUT,
        RequestMethod.DELETE,
        RequestMethod.OPTIONS
})
public class SheetController {

    private final SheetRepository sheetRepository;

    public SheetController(SheetRepository sheetRepository) {
        this.sheetRepository = sheetRepository;
    }

    // Get all sheets
    @GetMapping
    public List<Sheet> getAllSheets() {
        return sheetRepository.findAll();
    }

    // Create a new sheet
    @PostMapping
    public Sheet createSheet(@RequestBody Sheet sheet) {
        sheet.setId(null);
        return sheetRepository.save(sheet);
    }

    // Update an existing sheet
    @PutMapping("/{id}")
    public Sheet updateSheet(
            @PathVariable Long id,
            @RequestBody Sheet updatedSheet) {

        Sheet sheet = sheetRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Sheet not found"));

        sheet.setName(updatedSheet.getName());
        sheet.setUrl(updatedSheet.getUrl());
        sheet.setType(updatedSheet.getType());

        return sheetRepository.save(sheet);
    }

    // Delete a sheet
    @DeleteMapping("/{id}")
    public void deleteSheet(@PathVariable Long id) {
        if (!sheetRepository.existsById(id)) {
            throw new ResponseStatusException(
                    HttpStatus.NOT_FOUND, "Sheet not found");
        }

        sheetRepository.deleteById(id);
    }
}
