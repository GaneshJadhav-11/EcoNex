package com.econex.backend.controller;

import com.econex.backend.model.Collector;
import com.econex.backend.repository.CollectorRepository;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
public class CollectorController {

    private final CollectorRepository collectorRepository;

    public CollectorController(CollectorRepository collectorRepository) {
        this.collectorRepository = collectorRepository;
    }

    @GetMapping("/collectors")
    public List<Collector> getCollectors() {
        return collectorRepository.findAll();
    }

    @PostMapping("/collectors")
    public Collector addCollector(@RequestBody Collector collector) {
        return collectorRepository.save(collector);
    }
}