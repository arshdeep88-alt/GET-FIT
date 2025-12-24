package com.getfit.backend.controller;

import com.getfit.backend.entity.DietPlan;
import com.getfit.backend.service.DietPlanService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/diet-plans")
@CrossOrigin(origins = "*")
public class DietPlanController {

    @Autowired
    private DietPlanService dietPlanService;

    @PostMapping
    public ResponseEntity<?> createDietPlan(@Valid @RequestBody DietPlanRequest request) {
        try {
            DietPlan plan = new DietPlan();
            plan.setName(request.getName());
            plan.setDescription(request.getDescription());
            plan.setMeals(request.getMeals());

            DietPlan created = dietPlanService.createDietPlan(plan, request.getUserId());
            return ResponseEntity.status(HttpStatus.CREATED).body(created);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @GetMapping("/user/{userId}")
    public ResponseEntity<List<DietPlan>> getDietPlansByUser(@PathVariable Long userId) {
        List<DietPlan> plans = dietPlanService.getDietPlansByUser(userId);
        return ResponseEntity.ok(plans);
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> updateDietPlan(@PathVariable Long id, @RequestBody DietPlan plan) {
        try {
            DietPlan updated = dietPlanService.updateDietPlan(id, plan);
            return ResponseEntity.ok(updated);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteDietPlan(@PathVariable Long id) {
        dietPlanService.deleteDietPlan(id);
        return ResponseEntity.ok().build();
    }
}

class DietPlanRequest {
    private String name;
    private String description;
    private String meals;
    private Long userId;

    // Getters and setters
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    public String getMeals() { return meals; }
    public void setMeals(String meals) { this.meals = meals; }
    public Long getUserId() { return userId; }
    public void setUserId(Long userId) { this.userId = userId; }
}