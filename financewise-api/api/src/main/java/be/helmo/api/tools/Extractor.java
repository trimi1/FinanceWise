package be.helmo.api.tools;

import org.springframework.stereotype.Component;

import java.util.regex.Pattern;

/**
 * Utility class providing extraction method
 */
@Component
public class Extractor {

    /**
     * Extract the first integer from a path
     * @param path the path to extract the id from
     * @return the id extracted from the path
     */
    public int extractId(String path) {
        try {
            String[] parts = path.split("/");
            for (String part : parts) {
                if (Pattern.matches("\\d+", part)) {
                    return Integer.parseInt(part);
                }
            }
        } catch (Exception e) {
            return -1;
        }
        return -1;
    }
}
