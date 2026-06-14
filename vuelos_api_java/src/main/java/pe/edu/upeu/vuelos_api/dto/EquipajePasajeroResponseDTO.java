package pe.edu.upeu.vuelos_api.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import pe.edu.upeu.vuelos_api.entity.EquipajePasajero;

import java.math.BigDecimal;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class EquipajePasajeroResponseDTO {

    private Long id;
    private EquipajeDTO equipaje;
    private Integer cantidad;
    private BigDecimal subtotal;

    public static EquipajePasajeroResponseDTO of(EquipajePasajero ep) {
        return EquipajePasajeroResponseDTO.builder()
            .id(ep.getId())
            .equipaje(EquipajeDTO.of(ep.getEquipaje()))
            .cantidad(ep.getCantidad())
            .subtotal(ep.getSubtotal())
            .build();
    }
}
