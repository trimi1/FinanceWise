package be.helmo.api.tools;

import org.junit.jupiter.api.Test;

import java.util.ArrayList;
import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;

public class ExctractorTests {

    @Test
    public void extractIdWithValidPath() {
        List<String> urls = new ArrayList<>();
        urls.add("/financewise/users/123/expenses");
        urls.add("/financewise/users/456/expenses/789");
        urls.add("/financewise/users/789/categories");
        urls.add("/financewise/users/123/categories/456");
        urls.add("/financewise/users/234/goals");
        urls.add("/financewise/users/345/goals/567");
        urls.add("/financewise/users/678/quizzes");
        urls.add("/financewise/users/910/friends");
        Extractor extractor = new Extractor();
        int[] expectedResults = new int[]{123, 456, 789, 123, 234, 345, 678, 910};
        for (int i = 0; i < urls.size(); i++) {
            int id = extractor.extractId(urls.get(i));
            assertEquals(expectedResults[i], id);
        }
    }

    @Test
    public void extractIdWithInvalidPath() {
        Extractor extractor = new Extractor();
        int id = extractor.extractId("/financewise/users/");
        assert id == -1;
    }
}
