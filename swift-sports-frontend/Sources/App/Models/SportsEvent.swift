import Vapor

struct EventResponse: Content {
    let event: [SportsEvent]
}

struct SportsEvent: Content {
    let idEvent: String
    let strEvent: String
    let strLeague: String
    let strSeason: String
    let strHomeTeam: String
    let strAwayTeam: String
    let intHomeScore: String?
    let intAwayScore: String?
    let dateEvent: String
    let strTime: String
    let strThumb: String?
    let strVideo: String?
    let strStatus: String?
    let strLeagueBadge: String?
}
