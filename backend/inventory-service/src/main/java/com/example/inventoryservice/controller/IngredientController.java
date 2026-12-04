package com.example.inventoryservice.controller;

import com.example.inventoryservice.entity.Ingredient;
import com.example.inventoryservice.service.IngredientService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/api/ingredients")
public class IngredientController {

    private final IngredientService ingredientService;

    public IngredientController(IngredientService ingredientService) {
        this.ingredientService = ingredientService;
    }

    @GetMapping
    public List<Ingredient> getAll(@RequestParam(required = false) String search) {
        return ingredientService.getAll(search);
    }

    @GetMapping("/{id}")
    public ResponseEntity<Ingredient> getById(@PathVariable Long id) {
        return ingredientService.getById(id)
                .map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<Ingredient> create(@Valid @RequestBody Ingredient ingredient) {
        if (ingredient == null) {
            return ResponseEntity.badRequest().build();
        }
        Ingredient created = ingredientService.create(ingredient);
        return ResponseEntity.status(HttpStatus.CREATED).body(created);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Ingredient> update(@PathVariable Long id, @Valid @RequestBody Ingredient ingredient) {
        if (ingredient == null) {
            return ResponseEntity.badRequest().build();
        }
        return ingredientService.update(id, ingredient)
                .map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

    @PatchMapping("/{id}/stock")
    public ResponseEntity<Ingredient> updateStock(@PathVariable Long id, @RequestBody Map<String, Double> body) {
        if (body == null) {
            return ResponseEntity.badRequest().build();
        }
        Double delta = body.get("delta");
        if (delta == null || !Double.isFinite(delta)) {
            return ResponseEntity.badRequest().build();
        }
        return ingredientService.updateStock(id, delta)
                .map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        if (ingredientService.delete(id)) {
            return ResponseEntity.noContent().build();
        }
        return ResponseEntity.notFound().build();
    }
}
