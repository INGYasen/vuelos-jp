package pe.edu.upeu.vuelos_api.dto;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.Data;

import java.util.ArrayList;
import java.util.List;

@Data
public class PasajeroRequestDTO {

    @NotBlank(message = "nombre es requerido")
    @Size(min = 2, max = 150)
    private String nombre;

    @NotBlank(message = "documento es requerido")
    @Size(min = 2, max = 30)
    private String documento;

    @Valid
    private List<EquipajePasajeroRequestDTO> equipaje = new ArrayList<>();
}
