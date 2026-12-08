package be.helmo.api.dto.mappers;

import be.helmo.api.dto.CurrencyDTO;
import be.helmo.api.infrastructure.model.Currency;

import java.util.List;
import java.util.stream.Collectors;

public class CurrencyMapper {
    public static CurrencyDTO toDTO(Currency currency) {
        return new CurrencyDTO(currency.getIdCurrency(), currency.getName());
    }

    public static List<CurrencyDTO> toDTOList(List<Currency> currencies) {
        return currencies.stream().map(CurrencyMapper::toDTO).collect(Collectors.toList());
    }
}
