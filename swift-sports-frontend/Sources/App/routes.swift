import Vapor
import Leaf

func routes(_ app: Application) throws {
    app.get { req async throws -> View in
        let apiURL = "https://www.thesportsdb.com/api/v1/json/3/searchevents.php?e=Arsenal_vs_Chelsea&s=2016-2017"
        
        // Fetch data from the external API
        let response = try await req.client.get(URI(string: apiURL))
        
        // Decode the response
        let eventResponse = try response.content.decode(EventResponse.self)
        
        // Render the Leaf template with the events
        return try await req.view.render("index", ["events": eventResponse.event])
    }
}
