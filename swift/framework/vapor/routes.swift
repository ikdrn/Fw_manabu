import Vapor

func routes(_ app: Application) throws {
    app.get("memos") { req async throws -> [[String: String]] in
        [["id": "1", "title": "First"]]
    }
}
