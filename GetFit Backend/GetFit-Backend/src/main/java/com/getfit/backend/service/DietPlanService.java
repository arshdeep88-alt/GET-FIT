package com.getfit.backend.service;

import com.getfit.backend.entity.DietPlan;
import com.getfit.backend.entity.User;
import com.getfit.backend.repository.DietPlanRepository;
import com.getfit.backend.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.time.LocalDateTime;
import java.util.List;

@Service
public class DietPlanService {

    @Autowired
    private DietPlanRepository dietPlanRepository;

    @Autowired
    private UserRepository userRepository;

    public DietPlan createDietPlan(DietPlan dietPlan, Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        dietPlan.setUser(user);
        dietPlan.setCreatedAt(LocalDateTime.now());
        dietPlan.setUpdatedAt(LocalDateTime.now());
        return dietPlanRepository.save(dietPlan);
    }

    public List<DietPlan> getDietPlansByUser(Long userId) {
        return dietPlanRepository.findByUserId(userId);
    }

    public DietPlan updateDietPlan(Long id, DietPlan updatedPlan) {
        DietPlan plan = dietPlanRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Diet plan not found"));

        plan.setName(updatedPlan.getName());
        plan.setDescription(updatedPlan.getDescription());
        plan.setMeals(updatedPlan.getMeals());
        plan.setUpdatedAt(LocalDateTime.now());

        return dietPlanRepository.save(plan);
    }

    public void deleteDietPlan(Long id) {
        dietPlanRepository.deleteById(id);
    }
}