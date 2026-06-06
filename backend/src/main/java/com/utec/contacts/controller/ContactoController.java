package com.utec.contacts.controller;

import com.utec.contacts.entity.Contacto;
import com.utec.contacts.service.ContactoService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/contactos")
@CrossOrigin(origins = "*")
public class ContactoController {

    @Autowired
    private ContactoService service;

    @GetMapping
    public ResponseEntity<List<Contacto>> getAll() {
        return ResponseEntity.ok(service.findAll());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Contacto> getById(@PathVariable Long id) {
        return service.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<Contacto> create(@RequestBody Contacto contacto) {
        return ResponseEntity.status(HttpStatus.CREATED).body(service.save(contacto));
    }

    @PutMapping("/{id}")
    public ResponseEntity<Contacto> update(@PathVariable Long id, @RequestBody Contacto contacto) {
        return service.findById(id)
                .map(existing -> {
                    existing.setNombre(contacto.getNombre());
                    existing.setApellido(contacto.getApellido());
                    existing.setEmail(contacto.getEmail());
                    existing.setTelefono(contacto.getTelefono());
                    return ResponseEntity.ok(service.save(existing));
                })
                .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        if (!service.existsById(id)) {
            return ResponseEntity.notFound().build();
        }
        service.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}
