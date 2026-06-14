package pe.edu.upeu.vuelos_api.seed;

import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.core.io.ClassPathResource;
import org.springframework.stereotype.Component;
import pe.edu.upeu.vuelos_api.entity.Equipaje;
import pe.edu.upeu.vuelos_api.entity.Vuelo;
import pe.edu.upeu.vuelos_api.repository.EquipajeRepository;
import pe.edu.upeu.vuelos_api.repository.VueloRepository;

import java.io.InputStream;
import java.math.BigDecimal;
import java.time.OffsetDateTime;
import java.util.List;
import java.util.Map;

/**
 * Carga los 30 vuelos y 3 equipajes que tiene desplegados el docente
 * (https://vuelos-api.multicomp.pe/api), tomados como snapshot en
 * <code>resources/seed/vuelos.json</code> y <code>equipajes.json</code>.
 */
@Component
@RequiredArgsConstructor
@Slf4j
public class DataSeeder implements CommandLineRunner {

    private final VueloRepository vueloRepository;
    private final EquipajeRepository equipajeRepository;
    private final ObjectMapper objectMapper;

    @Override
    public void run(String... args) throws Exception {
        seedEquipajes();
        seedVuelos();
    }

    private void seedEquipajes() throws Exception {
        if (equipajeRepository.count() > 0) {
            log.info("Equipajes ya cargados ({}), se omite el seed", equipajeRepository.count());
            return;
        }
        List<Map<String, Object>> data = leer("seed/equipajes.json");
        for (Map<String, Object> m : data) {
            equipajeRepository.save(Equipaje.builder()
                .tamano((String) m.get("tamano"))
                .costo(new BigDecimal(String.valueOf(m.get("costo"))))
                .build());
        }
        log.info("Equipajes creados desde snapshot del docente: {}", data.size());
    }

    private void seedVuelos() throws Exception {
        if (vueloRepository.count() > 0) {
            log.info("Vuelos ya cargados ({}), se omite el seed", vueloRepository.count());
            return;
        }
        List<Map<String, Object>> data = leer("seed/vuelos.json");
        for (Map<String, Object> m : data) {
            vueloRepository.save(Vuelo.builder()
                .numero((String) m.get("numero"))
                .origen((String) m.get("origen"))
                .destino((String) m.get("destino"))
                .fechaSalida(OffsetDateTime.parse((String) m.get("fecha_salida")))
                .fechaLlegada(OffsetDateTime.parse((String) m.get("fecha_llegada")))
                .precio(new BigDecimal(String.valueOf(m.get("precio"))))
                .build());
        }
        log.info("Vuelos creados desde snapshot del docente: {}", data.size());
    }

    private List<Map<String, Object>> leer(String path) throws Exception {
        try (InputStream is = new ClassPathResource(path).getInputStream()) {
            return objectMapper.readValue(is, new TypeReference<>() {});
        }
    }
}
