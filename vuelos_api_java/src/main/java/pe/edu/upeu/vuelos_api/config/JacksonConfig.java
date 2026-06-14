package pe.edu.upeu.vuelos_api.config;

import com.fasterxml.jackson.core.JsonGenerator;
import com.fasterxml.jackson.databind.JsonSerializer;
import com.fasterxml.jackson.databind.SerializerProvider;
import org.springframework.boot.autoconfigure.jackson.Jackson2ObjectMapperBuilderCustomizer;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.io.IOException;
import java.math.BigDecimal;
import java.math.RoundingMode;
import java.text.DecimalFormat;
import java.text.DecimalFormatSymbols;
import java.util.Locale;

/**
 * Serializa los {@link BigDecimal} como string con dos decimales fijos
 * ("245.00") para que la respuesta JSON sea identica a la del backend
 * desplegado por el docente (Django REST Framework).
 */
@Configuration
public class JacksonConfig {

    @Bean
    public Jackson2ObjectMapperBuilderCustomizer bigDecimalAsFixedString() {
        JsonSerializer<BigDecimal> serializer = new JsonSerializer<>() {
            @Override
            public void serialize(BigDecimal value, JsonGenerator gen, SerializerProvider sp)
                    throws IOException {
                if (value == null) {
                    gen.writeNull();
                    return;
                }
                DecimalFormat df = new DecimalFormat("0.00",
                    DecimalFormatSymbols.getInstance(Locale.US));
                df.setRoundingMode(RoundingMode.HALF_UP);
                gen.writeString(df.format(value));
            }
        };
        return builder -> builder.serializerByType(BigDecimal.class, serializer);
    }
}
