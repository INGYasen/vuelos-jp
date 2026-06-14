package pe.edu.upeu.vuelos_api.dto;

import com.fasterxml.jackson.annotation.JsonFormat;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import pe.edu.upeu.vuelos_api.entity.Reserva;

import java.math.BigDecimal;
import java.time.OffsetDateTime;
import java.util.List;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ReservaResponseDTO {

    private Long id;
    private VueloDTO vuelo;
    private BigDecimal total;

    @JsonFormat(shape = JsonFormat.Shape.STRING, pattern = "yyyy-MM-dd'T'HH:mm:ss'Z'", timezone = "UTC")
    private OffsetDateTime creado;

    private List<PasajeroResponseDTO> pasajeros;

    public static ReservaResponseDTO of(Reserva r) {
        return ReservaResponseDTO.builder()
            .id(r.getId())
            .vuelo(VueloDTO.of(r.getVuelo()))
            .total(r.getTotal())
            .creado(r.getCreado())
            .pasajeros(r.getPasajeros().stream()
                .map(PasajeroResponseDTO::of)
                .toList())
            .build();
    }
}
