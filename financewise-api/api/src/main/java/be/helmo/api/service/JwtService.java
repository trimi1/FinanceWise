package be.helmo.api.service;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.SignatureAlgorithm;
import io.jsonwebtoken.io.Decoders;
import io.jsonwebtoken.security.Keys;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Service;

import java.security.Key;
import java.util.*;
import java.util.function.Function;

/**
 * Service class for JWT token management.
 */
@Service
public class JwtService {

    private static final String SECRET_KEY = "0000000000000000000000000000000000000000000000000000000000000000";

    private final Map<String, Boolean> blackListedTokens;

    public JwtService() {
        blackListedTokens = new HashMap<>();
    }

    /**
     * Extract the user email from the token.
     * @param token the token of the user.
     * @return the user email.
     */
    public String exctractUserEmail(String token) {
        return extractClaim(token, Claims::getSubject);
    }

    /**
     * Extract the user id from the token.
     * @param token the token of the user.
     * @return the user id.
     */
    public int extractUserId(String token) {
        return extractClaim(token, claims -> claims.get("userId", Integer.class));
    }

    /**
     * Extract claim from the token.
     * @param token the token of the user.
     * @param claimsResolver the claims resolver.
     * @return the claim.
     * @param <T> the type of the claim.
     */
    public <T> T extractClaim(String token, Function<Claims, T> claimsResolver) {
        final Claims claims = extractAllClaims(token);
        return claimsResolver.apply(claims);
    }

    /**
     * Extract all claims from the token.
     * @param token the token of the user.
     * @return all claims.
     */
    private Claims extractAllClaims(String token) {
        return Jwts.parserBuilder().setSigningKey(getSigningKey())
                .build().parseClaimsJws(token).getBody();
    }

    /**
     * Extract the expiration date from the token.
     * @param token the token of the user.
     * @return the expiration date.
     */
    private Date extractExpiration(String token) {
        return extractClaim(token, Claims::getExpiration);
    }

    /**
     * Get the signing key.
     * @return the signing key.
     */
    private Key getSigningKey() {
        byte[] keyBytes = Decoders.BASE64.decode(SECRET_KEY);
        return Keys.hmacShaKeyFor(keyBytes);
    }

    /**
     * Generate a JWT token for the user.
     * @param userDetails the user details.
     * @param userId the user id.
     * @param role the user role.
     * @return the generated token.
     */
    public String generateToken(UserDetails userDetails, int userId, String role) {
        Map<String, Object> extraClaims = new HashMap<>();
        extraClaims.put("userId", userId);
        extraClaims.put("role", role);
        return generateToken(extraClaims, userDetails);
    }

    /**
     * Generate a JWT token for the user with extra claims.
     * @param extraClaims the extra claims.
     * @param userDetails the user details.
     * @return the generated token.
     */
    private String generateToken(Map<String, Object> extraClaims, UserDetails userDetails) {
        return Jwts.builder().setClaims(extraClaims).setSubject(userDetails.getUsername())
                .setIssuedAt(new Date(System.currentTimeMillis())).setExpiration(new Date(System.currentTimeMillis() + 1000 * 60 * 60 * 24))
                .signWith(getSigningKey(), SignatureAlgorithm.HS256).compact();
    }

    /**
     * Determine if the token is expired.
     * @param token the token of the user.
     * @return true if the token is expired, false otherwise.
     */
    private boolean isTokenExpired(String token) {
        return extractExpiration(token).before(new Date());
    }

    /**
     *  Determine if the token is valid by checking the user email and the expiration date.
     * @param token the token of the user.
     * @param userDetails the user details.
     * @return true if the token is valid, false otherwise.
     */
    public boolean isTokenValid(String token, UserDetails userDetails) {
        String userEmail = exctractUserEmail(token);
        return (userEmail.equals(userDetails.getUsername()) && !isTokenExpired(token));
    }

    /**
     * Add the token to the black list when the user logs out.
     * @param token the token of the user.
     */
    public void expireToken(String token) {
        blackListedTokens.put(token, true);
    }

    /**
     * Determine if the token is black listed.
     * @param token the token of the user.
     * @return true if the token is black listed, false otherwise.
     */
    public boolean isTokenBlackListed(String token) {
        return blackListedTokens.containsKey(token);
    }
}
