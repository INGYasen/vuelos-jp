package pe.edu.upeu.vuelos_api.controller;

import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;
import pe.edu.upeu.vuelos_api.dto.VueloDTO;
import pe.edu.upeu.vuelos_api.service.VueloService;

import java.util.List;

@RestController
@RequestMapping("/api/vuelos")
@RequiredArgsConstructor
public class VueloController {

    private final VueloService vueloService;

    @GetMapping({"", "/"})
    public List<VueloDTO> listar(
        @RequestParam(name = "order", required = false, defaultValue = "numero") String order
    ) {
        return vueloService.listar(order);
    }
}
