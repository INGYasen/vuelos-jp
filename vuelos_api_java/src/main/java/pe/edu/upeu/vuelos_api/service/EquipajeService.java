package pe.edu.upeu.vuelos_api.service;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import pe.edu.upeu.vuelos_api.dto.EquipajeDTO;
import pe.edu.upeu.vuelos_api.repository.EquipajeRepository;

import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class EquipajeService {

    private final EquipajeRepository equipajeRepository;

    public List<EquipajeDTO> listar() {
        return equipajeRepository.findAllByOrderByIdAsc()
            .stream().map(EquipajeDTO::of).toList();
    }
}
