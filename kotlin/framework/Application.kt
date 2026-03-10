import io.ktor.server.application.*
import io.ktor.server.engine.*
import io.ktor.server.netty.*
import io.ktor.server.response.*
import io.ktor.server.routing.*

fun main() {
    embeddedServer(Netty, port = 8085) {
        routing {
            get("/reservations") {
                call.respond(listOf("reserve-1"))
            }
        }
    }.start(wait = true)
}
