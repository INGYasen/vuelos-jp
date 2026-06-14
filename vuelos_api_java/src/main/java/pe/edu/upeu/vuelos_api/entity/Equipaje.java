package pe.edu.upeu.vuelos_api.entity;

import jakarta.persistence.*;
import lombok.*;

import java.math.BigDecimal;

@Entity
@Table(name = "equipaje")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Equipaje {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true, length = 80)
    private String tamano;

    @Column(nullable = false, precision = 10, scale = 2)
    private BigDecimal costo;
}
