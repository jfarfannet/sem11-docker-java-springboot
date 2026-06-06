package com.utec.contacts.service;

import com.utec.contacts.entity.Contacto;
import com.utec.contacts.repository.ContactoRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class ContactoService {

    @Autowired
    private ContactoRepository repository;

    public List<Contacto> findAll() {
        return repository.findAll();
    }

    public Optional<Contacto> findById(Long id) {
        return repository.findById(id);
    }

    public Contacto save(Contacto contacto) {
        return repository.save(contacto);
    }

    public void deleteById(Long id) {
        repository.deleteById(id);
    }

    public boolean existsById(Long id) {
        return repository.existsById(id);
    }
}
