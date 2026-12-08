A **JSON Web Token (JWT)** is an open standard for **secure, tamper-proof transmission** of information between parties. It is sent and received as a **JSON** object, and it is **digitally signed**, so it can be verified:
- signed with a password (shared secret): **HMAC**;
- signed with a public/private key pair: **RSA** or **ECDSA**.

**Why use one:** it **separates authentication from access control**:
- *distributed authentication* uses separate servers for auth;
- *federated authentication* uses a third party for auth.

**Structure: three Base64URL-encoded parts separated by dots**, `header.payload.signature`:
- **Header** — the signing algorithm and type, e.g. `{"alg": "HS256", "typ": "JWT"}`.
- **Payload** — the **claims**. There are three types: registered, public, private. The most common is the **subject** claim `sub`, e.g. `{"sub": "me@example.com", "name": "John Doe"}`.
- **Signature** — the digital signature of the header and payload.

*Example (slide 37, secret `se3316`):*
```
header     eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9
payload    eyJzdWIiOiJtZUBleGFtcGxlLmNvbSIsIm5hbWUiOiJKb2huIERvZSJ9
signature  awoscuRTLNc0nEH-Vm5Vjzsu5ggsV-5mIxRLX7YmQtw
token      header.payload.signature
```
Try it at `jwt.io` (debugger).

> [!warning] JWT and security
> The JWT **acts as the authentication token**: anyone who gets it can send it to the API and will be treated as the original user.
> - Use **TLS** to prevent exposure in transit.
> - **Malware on the client** sees it → you're toast. Mitigate with the claims **`exp`** (expiration), **`nbf`** (not before), **`iat`** (issued at) and **`jti`** (JWT ID).
> - **Malware on the server** sees it → you're toast.

> [!note]
> Base64URL is **encoding, not encryption**: anyone can decode the header and payload. The signature only proves they weren't changed, so never put secrets in the payload.

Deep dive: `blog.angular-university.io/angular-jwt/` and `/angular-jwt-authentication/` · `jwt.io/introduction` · Auth0's guide to Angular authentication · Jason Watmore's Angular JWT example.
