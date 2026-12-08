A **port number** is a 16-bit number the OS uses to decide which [[Process]] an arriving message belongs to. The host's IP address gets a message to the right machine; the port gets it to the right program. **Address + port = one socket.**

- Well-known ports: 80 (HTTP) · 443 (HTTPS) · 53 ([[DNS]]) · 25 ([[SMTP]]).
- Numbers below 1024 are reserved for well-known services, so your own server must claim one above 1024.

> [!warning] Not Chapter 1's "output port"
> That was a physical interface on a router. This is a software identifier for a process.

**Chapter 3 additions — port ranges.** 16 bits, 0–65535:

| Range | Name | Use |
|---|---|---|
| 0–1023 | **well-known** | fixed server ports so clients can find them; binding one often needs admin rights. 22 SSH · 25 SMTP · 53 DNS · 80 HTTP · 143 IMAP · 443 HTTPS |
| 1024–49151 | **registered** | assigned to particular applications on request |
| 49152–65535 | **dynamic** | free for temporary use |

A client's OS gives each new socket an **ephemeral port**: any unused number above 1023, often from the dynamic range (e.g. browser 51734 → server 443). See [[Multiplexing and Demultiplexing]].
