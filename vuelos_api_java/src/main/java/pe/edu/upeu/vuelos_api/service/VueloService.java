package pe.edu.upeu.vuelos_api.service;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import pe.edu.upeu.vuelos_api.dto.VueloDTO;
import pe.edu.upeu.vuelos_api.repository.VueloRepository;

import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class VueloService {

    private final VueloRepository vueloRepository;

    public List<VueloDTO> listar(String order) {
        if ("fecha".equalsIgnoreCase(order)) {
            return vueloRepository.findAllByOrderByFechaSalidaAsc()
                .stream().map(VueloDTO::of).toList();
        }
        return vueloRepository.findAllByOrderByNumeroAsc()
            .stream().map(VueloDTO::of).toList();
    }
}
