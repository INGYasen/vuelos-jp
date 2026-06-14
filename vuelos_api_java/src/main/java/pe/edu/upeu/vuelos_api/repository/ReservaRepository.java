package pe.edu.upeu.vuelos_api.repository;

import org.springframework.data.domain.PageRequest;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import pe.edu.upeu.vuelos_api.entity.Reserva;

import java.util.List;
import java.util.Optional;

public interface ReservaRepository extends JpaRepository<Reserva, Long> {

    /**
     * Devuelve TODAS las reservas que coincidan, ordenadas por la mas
     * reciente primero. Se trae como lista (no Optional) porque puede
     * haber varias reservas con el mismo documento + numero de vuelo
     * (si el mismo pasajero reservo el mismo vuelo mas de una vez).
     */
    @Query("""
        select distinct r from Reserva r
        join r.pasajeros p
        where r.vuelo.numero = :numeroVuelo
          and p.documento = :documento
        order by r.creado desc
    """)
    List<Reserva> findAllByDocumentoAndNumeroVuelo(
        @Param("documento") String documento,
        @Param("numeroVuelo") String numeroVuelo
    );

    /** Atajo que retorna solo la mas reciente, como pide el README del docente. */
    default Optional<Reserva> findUltimaByDocumentoAndNumeroVuelo(String documento, String numeroVuelo) {
        List<Reserva> lista = findAllByDocumentoAndNumeroVuelo(documento, numeroVuelo);
        return lista.isEmpty() ? Optional.empty() : Optional.of(lista.get(0));
    }

    @Query("select distinct r from Reserva r order by r.creado desc")
    List<Reserva> findAllOrdered();
}
