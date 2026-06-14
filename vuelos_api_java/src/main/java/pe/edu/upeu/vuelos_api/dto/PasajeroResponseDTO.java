package pe.edu.upeu.vuelos_api.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import pe.edu.upeu.vuelos_api.entity.Pasajero;

import java.util.List;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class PasajeroResponseDTO {

    private Long id;
    private String nombre;
    private String documento;
    private List<EquipajePasajeroResponseDTO> equipaje;

    public static PasajeroResponseDTO of(Pasajero p) {
        return PasajeroResponseDTO.builder()
            .id(p.getId())
            .nombre(p.getNombre())
            .documento(p.getDocumento())
            .equipaje(p.getEquipaje().stream()
                .map(EquipajePasajeroResponseDTO::of)
                .toList())
            .build();
    }
}
