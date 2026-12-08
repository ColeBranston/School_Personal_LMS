The **ISO SQL data types** are the set of column types the standard defines. **Every type includes NULL**, so a BOOLEAN can be TRUE, FALSE or NULL.

| Data type | Declarations |
|---|---|
| boolean | BOOLEAN |
| character | CHAR · VARCHAR |
| bit | BIT · BIT VARYING |
| exact numeric | NUMERIC · DECIMAL (DEC) · INTEGER (INT) · SMALLINT · BIGINT |
| approximate numeric | FLOAT · REAL · DOUBLE PRECISION |
| datetime | DATE · TIME · TIMESTAMP |
| interval | INTERVAL |
| large objects | CHARACTER LARGE OBJECT · BINARY LARGE OBJECT |

- **Character:** `CHAR(n)` is fixed length and `VARCHAR(n)` is varying length, e.g. `branchNo CHAR(4)`, `address VARCHAR(30)`.
- **Exact numeric:** `NUMERIC`/`DECIMAL [precision [, scale]]`, e.g. `DECIMAL(7,2)` has 7 digits, 2 after the point.
- **Approximate numeric:** for numbers with no exact representation, stored as a mantissa times an exponent (e.g. `+5.2E6`). Takes an optional `[precision]`.
- **Datetime:** points in time, i.e. `DATE`, `TIME [timePrecision]` and `TIMESTAMP [timePrecision]`, e.g. `viewDate DATE`.
- **Interval:** a *period* of time rather than a point.
