import Foundation

struct Memo: Codable {
    let id: Int
    let title: String
}

let memos = [Memo(id: 1, title: "First")]
let data = try JSONEncoder().encode(memos)
print(String(data: data, encoding: .utf8) ?? "[]")
