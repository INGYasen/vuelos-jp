package pe.edu.upeu.vuelos_api.dto;

import com.fasterxml.jackson.annotation.JsonFormat;
import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import pe.edu.upeu.vuelos_api.entity.Vuelo;

import java.math.BigDecimal;
import java.time.OffsetDateTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class VueloDTO {

    private Long id;
    private String numero;
    private String origen;
    private String destino;

    @JsonProperty("fecha_salida")
    @JsonFormat(shape = JsonFormat.Shape.STRING, pattern = "yyyy-MM-dd'T'HH:mm:ss'Z'", timezone = "UTC")
    private OffsetDateTime fechaSalida;

    @JsonProperty("fecha_llegada")
    @JsonFormat(shape = JsonFormat.Shape.STRING, pattern = "yyyy-MM-dd'T'HH:mm:ss'Z'", timezone = "UTC")
    private OffsetDateTime fechaLlegada;

    private BigDecimal precio;

    public static VueloDTO of(Vuelo v) {
        return VueloDTO.builder()
            .id(v.getId())
            .numero(v.getNumero())
            .origen(v.getOrigen())
            .destino(v.getDestino())
            .fechaSalida(v.getFechaSalida())
            .fechaLlegada(v.getFechaLlegada())
            .precio(v.getPrecio())
            .build();
    }
}
