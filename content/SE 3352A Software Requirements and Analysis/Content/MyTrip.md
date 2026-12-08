**MyTrip** is a route-planning system for car drivers. It's the running example for the [[System Design Activities]]: the lectures turn its requirements and analysis models into a system design model.

### Use cases

**PlanTrip**
1. The Driver activates her computer and logs into the trip-planning Web service.
2. The Driver enters trip constraints as a sequence of destinations.
3. Using a database of maps, the planning service computes the shortest way to visit the destinations in order. The result is a sequence of segments binding a series of crossings, plus a list of directions.
4. The Driver can revise the trip by adding or removing destinations.
5. The Driver saves the planned trip by name in the planning service database for later retrieval.

**ExecuteTrip**
1. The Driver starts her car and logs into the onboard route assistant.
2. After logging in, the Driver specifies the planning service and the name of the trip to execute.
3. The onboard route assistant gets the list of destinations, directions, segments and crossings from the planning service.
4. Given the current position, the route assistant gives the driver the next set of directions.
5. The Driver arrives at the destination and shuts down the route assistant.

### Analysis model (simplified)

*MyTrip analysis object model (slide 26)*

```mermaid
flowchart TD
    ra["RouteAssistant"] --- trip["Trip"]
    trip --- ps["PlanningService"]
    ra --- loc["Location"]
    trip --- dir["Direction"]
    ps --- dest["Destination"]
    dir --- cross["Crossing"]
    dir --- seg["Segment"]
    dir --- dest
    cross --- seg
```

| Object | Meaning |
|---|---|
| **Crossing** | A geographical point where several Segments meet |
| **Destination** | A location the driver wants to go to |
| **Direction** | Given a Crossing and an adjacent Segment, natural-language instructions for steering the car onto that Segment |
| **Location** | The car's position, as known by the onboard GPS or the number of wheel turns |
| **PlanningService** | A Web server that supplies a trip (destinations as a sequence of Crossings and Segments) |
| **RouteAssistant** | Gives Directions to the driver, given the current Location and upcoming Crossing |
| **Segment** | The road between two Crossings |
| **Trip** | A sequence of Directions between two Destinations |

### Nonfunctional requirements
1. MyTrip contacts the PlanningService over a wireless modem; assume the modem works at the initial destination.
2. Once a trip has started, MyTrip should give correct directions even if the modem loses the connection to the PlanningService.
3. MyTrip should minimize connection time to reduce operating costs.
4. Replanning is possible only if the connection to the PlanningService is available.
5. The PlanningService can support at least 50 drivers and 1,000 trips.

### Design goals for MyTrip
- **Reliability**: MyTrip should be reliable *(generalizes NFR 2)*.
- **Fault tolerance**: tolerant to losing connectivity with the routing service *(rephrases NFR 2)*.
- **Security**: other drivers and unauthorized users can't access a driver's trips *(deduced from the application domain)*.
- **Modifiability**: it should be possible to switch to different routing services *(anticipated change by developers)*.
