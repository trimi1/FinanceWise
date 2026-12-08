package be.helmo.api.dto;

public record StatDTO(int depenseCount, double depenseAmount,
                      int investCount, double investAmount,
                      int ecoCount, double ecoAmount,
                      int goalCount, double goalPourcent) {
}
