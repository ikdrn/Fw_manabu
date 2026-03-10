import com.sun.net.httpserver.HttpServer
import java.net.InetSocketAddress

fun main() {
    val reservations = mutableListOf("reserve-1")
    val server = HttpServer.create(InetSocketAddress(8084), 0)
    server.createContext("/reservations") { exchange ->
        val body = reservations.joinToString(prefix = "["", postfix = ""]")
        exchange.sendResponseHeaders(200, body.toByteArray().size.toLong())
        exchange.responseBody.use { it.write(body.toByteArray()) }
    }
    server.start()
}
