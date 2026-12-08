**Tunneling** carries an [[IPv6]] datagram across IPv4-only routers **as the data of an IPv4 datagram**. To IPv6, the two tunnel endpoints are neighbours on one link.

*A (IPv6) → B (v6+v4) → C, D (IPv4 only) → E (v6+v4) → F (IPv6) (slide 49)*

```mermaid
flowchart LR
    A["A<br>IPv6"] -- "IPv6 datagram<br>src A, dst F, hop limit 64" --> B["B<br>IPv6 + IPv4"]
    B -- "IPv4 hdr: src B, dst E, protocol 41<br>wrapping the IPv6 datagram (hop 63)" --> C["C<br>IPv4 only"]
    C --> D["D<br>IPv4 only"]
    D -- "TTL 64 → 62" --> E["E<br>IPv6 + IPv4"]
    E -- "IPv6 datagram<br>src A, dst F, hop limit 62" --> F["F<br>IPv6"]
    subgraph T["tunnel: one IPv6 link"]
        C
        D
    end
```

- The outer IPv4 header exists **only between B and E**: added by B, removed by E. Its **protocol = 41** says "IPv6 inside".
- The datagram A sends and F receives match except the hop limit, so to IPv6 the tunnel was a single link.
