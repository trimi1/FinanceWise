package be.helmo.api.security;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.authentication.AuthenticationProvider;
import org.springframework.security.config.Customizer;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.annotation.web.configurers.AbstractHttpConfigurer;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

import java.util.Arrays;
import java.util.List;

/**
 * This class configure Cors configuration and configure the security filter chain.
 */
@Configuration
@EnableWebSecurity
public class SecurityConfig {
    private final JwtAuthentificationFilter jwtAuthFilter;
    private final AuthenticationProvider authenticationProvider;
    private final AuthorizationFilter authorizationFilter;

    public SecurityConfig(JwtAuthentificationFilter jwtAuthFilter, AuthenticationProvider authenticationProvider, AuthorizationFilter authorizationFilter) {
        this.jwtAuthFilter = jwtAuthFilter;
        this.authenticationProvider = authenticationProvider;
        this.authorizationFilter = authorizationFilter;
    }

    /**
     * Configuration of the CORS policy to allow requests from the front-end.
     * Localhost is allowed for development purposes.
     * Only https requests are allowed.
     * Methods allowed are GET, POST, PUT and DELETE.
     * Headers allowed are Authorization, Content-Type, X-Requested-With, Origin, Accept, X-Real-IP, X-Forwarded-For, X-Forwarded-Proto and Host.
     * Credentials are allowed.
     * @return the configuration of the CORS policy
     */
    @Bean
    public CorsConfigurationSource corsConfigurationSource() {
        CorsConfiguration configuration = new CorsConfiguration();
        configuration.setAllowedOrigins(List.of("https://localhost:3536", "https://localhost:3537", "https://www.studentfinancialwise.be", "https://www.studentfinancialwise.be:443", "https://localhost:8443"));
        configuration.setAllowedMethods(Arrays.asList("GET","POST","PUT","DELETE"));
        configuration.setAllowedHeaders(List.of("Authorization", "Content-Type", "X-Requested-With", "Origin", "Accept", "X-Real-IP", "X-Forwarded-For", "X-Forwarded-Proto", "Host"));
        configuration.setAllowCredentials(true);
        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        source.registerCorsConfiguration("/**", configuration);
        return source;
    }

    /**
     * Configuration of the security filter chain.
     * The CSRF security is disabled.
     * The CORS policy is applied.
     * The requests to /financewise/auth/** are allowed without authentication.
     * The other requests require authentication.
     * The jwtAuthFilter is enabled.
     * The authorizationFilter is enabled.
     * @param http the http security configuration.
     * @return the security filter chain.
     * @throws Exception if an error occurs during the configuration.
     */
    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
        http.csrf(AbstractHttpConfigurer::disable)
                .cors(Customizer.withDefaults())
                .authorizeHttpRequests(authorizeRequests -> authorizeRequests
                        .requestMatchers("/financewise/auth/**").permitAll().anyRequest()
                        .authenticated())
                .sessionManagement(session -> session.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
                .authenticationProvider(authenticationProvider)
                .addFilterBefore(jwtAuthFilter, UsernamePasswordAuthenticationFilter.class)
                .addFilterAfter(authorizationFilter, JwtAuthentificationFilter.class);

        return http.build();
    }
}