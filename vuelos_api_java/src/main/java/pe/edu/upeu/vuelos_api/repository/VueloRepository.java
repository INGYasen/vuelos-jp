package pe.edu.upeu.vuelos_api.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import pe.edu.upeu.vuelos_api.entity.Vuelo;

import java.util.List;
import java.util.Optional;

public interface VueloRepository extends JpaRepository<Vuelo, Long> {

    List<Vuelo> findAllByOrderByNumeroAsc();

    List<Vuelo> findAllByOrderByFechaSalidaAsc();

    Optional<Vuelo> findByNumero(String numero);

    @Query("select count(v) from Vuelo v")
    long total();
}
