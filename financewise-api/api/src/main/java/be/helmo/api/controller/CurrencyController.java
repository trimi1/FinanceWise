package be.helmo.api.controller;

import be.helmo.api.dto.CurrencyDTO;
import be.helmo.api.service.CurrencyService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
public class CurrencyController {

    private final CurrencyService currencyService;

    @Autowired
    public CurrencyController(CurrencyService currencyService) {
        this.currencyService = currencyService;
    }

    /**
     * Get all currencies.
     * @return the list of currencies.
     */
    @GetMapping("/financewise/currencies")
    public ResponseEntity<List<CurrencyDTO>> getCurrencies() {
        try {
            return ResponseEntity.ok(currencyService.getCurrencies());
        } catch (Exception e) {
            return ResponseEntity.status(500).build();
        }
    }
}
