package be.helmo.api.service;

import be.helmo.api.dto.CurrencyDTO;
import be.helmo.api.dto.mappers.CurrencyMapper;
import be.helmo.api.infrastructure.repository.ICurrencyRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

/**
 * Service class for managing currency resources.
 */
@Service
public class CurrencyService {

    @Autowired
    ICurrencyRepository currencyRepository;

    public CurrencyService() {
    }

    /**
     * Get all currencies.
     * @return the list of currencies.
     */
    public List<CurrencyDTO> getCurrencies() {
        return CurrencyMapper.toDTOList(currencyRepository.findAll());
    }
}
