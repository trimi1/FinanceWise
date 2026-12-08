package be.helmo.api.controller;

import org.springframework.ai.chat.client.ChatClient;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class ChatController {
    private final ChatClient chatClient;

    public ChatController(ChatClient.Builder builder) {
        this.chatClient = builder.build();
    }

    /**
     * This method is used to chat with the chatbot.
     * @param message The message to send to the chatbot.
     * @return The response from the chatbot.
     */
    @PostMapping("/financewise/advices")
    public ResponseEntity<String> chat(@RequestBody String message) {
        try {
            return ResponseEntity.ok(chatClient.prompt().user(message).call().content());
        } catch (Exception e) {
            return ResponseEntity.status(500).build();
        }
    }
}
