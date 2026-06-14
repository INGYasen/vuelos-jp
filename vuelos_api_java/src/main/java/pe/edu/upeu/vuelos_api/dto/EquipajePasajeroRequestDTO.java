package pe.edu.upeu.vuelos_api.dto;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class EquipajePasajeroRequestDTO {

    @NotNull(message = "equipaje es requerido")
    private Long equipaje;

    @NotNull(message = "cantidad es requerida")
    @Min(value = 1, message = "cantidad debe ser al menos 1")
    private Integer cantidad;
}
