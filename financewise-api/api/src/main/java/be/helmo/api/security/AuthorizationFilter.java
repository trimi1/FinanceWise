package be.helmo.api.security;

import be.helmo.api.errors.friendsException.FriendsNotFoundException;
import be.helmo.api.infrastructure.model.User;
import be.helmo.api.infrastructure.repository.IUserRepository;
import be.helmo.api.service.FriendsService;
import be.helmo.api.service.JwtService;
import be.helmo.api.tools.Extractor;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.lang.NonNull;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;
import java.util.ArrayList;
import java.util.List;

/**
 * This class contains the filter to check if the user is authorized to access to resources
 * depending on permissions.
 */
@Component
public class AuthorizationFilter extends OncePerRequestFilter {

    private final JwtService jwtService;

    private final IUserRepository userRepository;

    // Service to check if the user is friend with the user he wants to access the resource
    private final FriendsService friendsService;

    // Extractor to extract the id from the path
    private final Extractor extractor;

    // List of paths that require authorization
    private final List<String> WHITE_LIST_PATH = new ArrayList<>(
            List.of("/financewise/users/\\d+/expenses",
                    "/financewise/users/\\d+/expenses/\\d+",
                    "/financewise/users/\\d+/categories",
                    "/financewise/users/\\d+/categories/\\d+",
                    "/financewise/users/\\d+/goals",
                    "/financewise/users/\\d+/goals/\\d+",
                    "/financewise/users/\\d+/quizzes",
                    "/financewise/users/\\d+/stat/[a-zA-Z]+(?:\\s[a-zA-Z]+)?")
    );

    public AuthorizationFilter(JwtService jwtService, IUserRepository userRepository, FriendsService friendsService) {
        this.jwtService = jwtService;
        this.userRepository = userRepository;
        this.friendsService = friendsService;
        this.extractor = new Extractor();
    }


    /**
     * Filter the HTTP request to check if the user is authorized to access the resource.
     * If the user is not authorized, a 403 error is sent.
     * If the user is authorized, the request is forwarded to the next filter.
     * @param request the request to filter
     * @param response the response to send
     * @param filterChain the filter chain
     * @throws ServletException if an error occurs
     * @throws IOException if an error occurs during the request
     */
    @Override
    protected void doFilterInternal(@NonNull HttpServletRequest request, @NonNull HttpServletResponse response, @NonNull FilterChain filterChain) throws ServletException, IOException {
        String authorizationHeader = request.getHeader("Authorization");
        if(authorizationHeader == null || !authorizationHeader.startsWith("Bearer ")) {
            filterChain.doFilter(request, response);
            return;
        }

        String path = request.getRequestURI();
        boolean isAuthorizedPath = false;
        for (String whitePath : WHITE_LIST_PATH) {
            if (path.matches(whitePath)) {
                isAuthorizedPath = true;
                break;
            }
        }

        if (isAuthorizedPath) {
            String jwt = authorizationHeader.substring(7);
            int userId = jwtService.extractUserId(jwt);
            int friendId = extractor.extractId(path);
            User user = userRepository.findById(userId).orElse(null);
            if(user == null) {
                response.sendError(HttpServletResponse.SC_FORBIDDEN, "You are not allowed to access this resource.");
                return;
            }
            if(userId != friendId && !user.getRole().getName().equals("Admin")) {
                try {
                    if(!friendsService.isAuthorized(userId, friendId)) {
                        response.sendError(HttpServletResponse.SC_FORBIDDEN, "You are not allowed to access this resource.");
                        return;
                    };
                } catch (FriendsNotFoundException e) {
                    response.sendError(HttpServletResponse.SC_FORBIDDEN, "You are not allowed to access this resource.");
                    return;
                }
            }
        }

        filterChain.doFilter(request, response);
    }
}
