package com.econex.backend.controller;

import com.econex.backend.model.Lot;
import com.econex.backend.repository.LotRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
public class LotController {

    private final LotRepository lotRepository;

    public LotController(LotRepository lotRepository) {
        this.lotRepository = lotRepository;
    }

    @GetMapping("/lots")
    public List<Lot> getLots() {
        return lotRepository.findAll();
    }

    @GetMapping("/lots/{id}")
    public ResponseEntity<Lot> getLotById(@PathVariable String id) {
        return lotRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping("/lots")
    public Lot addLot(@RequestBody Lot lot) {
        return lotRepository.save(lot);
    }
}
