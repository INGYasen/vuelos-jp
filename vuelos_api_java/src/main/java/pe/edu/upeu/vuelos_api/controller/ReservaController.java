package pe.edu.upeu.vuelos_api.controller;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import lombok.Data;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import pe.edu.upeu.vuelos_api.dto.ReservaRequestDTO;
import pe.edu.upeu.vuelos_api.dto.ReservaResponseDTO;
import pe.edu.upeu.vuelos_api.service.ReservaService;

import com.fasterxml.jackson.annotation.JsonProperty;

import java.util.List;

@RestController
@RequestMapping("/api/reservas")
@RequiredArgsConstructor
public class ReservaController {

    private final ReservaService reservaService;

    @GetMapping({"", "/"})
    public List<ReservaResponseDTO> listar() {
        return reservaService.listar();
    }

    @PostMapping({"", "/"})
    @ResponseStatus(HttpStatus.CREATED)
    public ReservaResponseDTO crear(@RequestBody @Valid ReservaRequestDTO request) {
        return reservaService.crear(request);
    }

    @GetMapping({"/buscar", "/buscar/"})
    public ReservaResponseDTO buscar(
        @RequestParam("documento") String documento,
        @RequestParam("numero_vuelo") String numeroVuelo
    ) {
        return reservaService.buscar(documento, numeroVuelo);
    }

    @PostMapping({"/buscar-post", "/buscar-post/"})
    public ReservaResponseDTO buscarPost(@RequestBody @Valid BuscarReservaBody body) {
        return reservaService.buscar(body.getDocumento(), body.getNumeroVuelo());
    }

    @Data
    public static class BuscarReservaBody {
        @NotBlank(message = "documento es requerido")
        private String documento;

        @NotBlank(message = "numero_vuelo es requerido")
        @JsonProperty("numero_vuelo")
        private String numeroVuelo;
    }
}
