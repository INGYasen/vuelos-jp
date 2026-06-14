package pe.edu.upeu.vuelos_api.dto;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.util.List;

@Data
public class ReservaRequestDTO {

    @NotNull(message = "vuelo es requerido")
    private Long vuelo;

    @NotEmpty(message = "debe haber al menos un pasajero")
    @Valid
    private List<PasajeroRequestDTO> pasajeros;
}
