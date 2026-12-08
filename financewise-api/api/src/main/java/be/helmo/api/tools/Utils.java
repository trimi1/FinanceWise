package be.helmo.api.tools;

import java.util.*;

/**
 * Utility class providing generation method of random codes
 */
public class Utils {
    private final Random random;

    public Utils(Random random) {
        this.random = random;
    }

    /**
     * Generate a random code for a user composed of 3 letters and 3 numbers
     * @param groupsCodes list of codes already used
     * @return a random code
     */
    public String generateCode(List<String> groupsCodes) {
        String alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
        String numbers = "0123456789";
        List<Character> code = new ArrayList<>();
        for(int i = 0; i < 3; i++) {
            code.add(alphabet.charAt(random.nextInt(alphabet.length())));
            code.add(numbers.charAt(random.nextInt(numbers.length())));
        }

        Collections.shuffle(code);
        StringBuilder codeShuffled = new StringBuilder();
        for (char c : code) {
            codeShuffled.append(c);
        }

        String finalCode = codeShuffled.toString();
        return groupsCodes.contains(finalCode) ? generateCode(groupsCodes) : finalCode;
    }
}
