import SwiftUI

struct Memo: Identifiable {
    let id: Int
    let title: String
}

struct ContentView: View {
    @State private var memos = [Memo(id: 1, title: "First")]

    var body: some View {
        NavigationStack {
            List(memos) { memo in
                Text(memo.title)
            }
            .navigationTitle("Memos")
        }
    }
}
