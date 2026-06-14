package pe.edu.upeu.vuelos_api.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import pe.edu.upeu.vuelos_api.entity.Equipaje;

import java.math.BigDecimal;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class EquipajeDTO {

    private Long id;
    private String tamano;
    private BigDecimal costo;

    public static EquipajeDTO of(Equipaje e) {
        return EquipajeDTO.builder()
            .id(e.getId())
            .tamano(e.getTamano())
            .costo(e.getCosto())
            .build();
    }
}
