package pe.edu.upeu.vuelos_api.service;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import pe.edu.upeu.vuelos_api.dto.EquipajePasajeroRequestDTO;
import pe.edu.upeu.vuelos_api.dto.PasajeroRequestDTO;
import pe.edu.upeu.vuelos_api.dto.ReservaRequestDTO;
import pe.edu.upeu.vuelos_api.dto.ReservaResponseDTO;
import pe.edu.upeu.vuelos_api.entity.*;
import pe.edu.upeu.vuelos_api.exception.NotFoundException;
import pe.edu.upeu.vuelos_api.repository.EquipajeRepository;
import pe.edu.upeu.vuelos_api.repository.ReservaRepository;
import pe.edu.upeu.vuelos_api.repository.VueloRepository;

import java.math.BigDecimal;
import java.util.List;

@Service
@RequiredArgsConstructor
public class ReservaService {

    private final ReservaRepository reservaRepository;
    private final VueloRepository vueloRepository;
    private final EquipajeRepository equipajeRepository;

    @Transactional(readOnly = true)
    public List<ReservaResponseDTO> listar() {
        return reservaRepository.findAllOrdered().stream()
            .map(ReservaResponseDTO::of)
            .toList();
    }

    @Transactional(readOnly = true)
    public ReservaResponseDTO buscar(String documento, String numeroVuelo) {
        Reserva r = reservaRepository
            .findUltimaByDocumentoAndNumeroVuelo(documento, numeroVuelo)
            .orElseThrow(() -> new NotFoundException("No se encontro la reserva"));
        return ReservaResponseDTO.of(r);
    }

    @Transactional
    public ReservaResponseDTO crear(ReservaRequestDTO req) {
        Vuelo vuelo = vueloRepository.findById(req.getVuelo())
            .orElseThrow(() -> new NotFoundException("Vuelo no encontrado"));

        Reserva reserva = Reserva.builder()
            .vuelo(vuelo)
            .total(BigDecimal.ZERO)
            .build();

        BigDecimal total = vuelo.getPrecio()
            .multiply(BigDecimal.valueOf(req.getPasajeros().size()));

        for (PasajeroRequestDTO pReq : req.getPasajeros()) {
            Pasajero p = Pasajero.builder()
                .nombre(pReq.getNombre().trim())
                .documento(pReq.getDocumento().trim())
                .build();
            reserva.addPasajero(p);

            if (pReq.getEquipaje() != null) {
                for (EquipajePasajeroRequestDTO eReq : pReq.getEquipaje()) {
                    Equipaje eq = equipajeRepository.findById(eReq.getEquipaje())
                        .orElseThrow(() -> new NotFoundException(
                            "Equipaje no encontrado: id=" + eReq.getEquipaje()));

                    BigDecimal subtotal = eq.getCosto()
                        .multiply(BigDecimal.valueOf(eReq.getCantidad()));

                    EquipajePasajero ep = EquipajePasajero.builder()
                        .equipaje(eq)
                        .cantidad(eReq.getCantidad())
                        .subtotal(subtotal)
                        .build();
                    p.addEquipaje(ep);

                    total = total.add(subtotal);
                }
            }
        }

        reserva.setTotal(total);
        Reserva saved = reservaRepository.save(reserva);
        return ReservaResponseDTO.of(saved);
    }
}
