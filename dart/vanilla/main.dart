import 'dart:convert';
import 'dart:io';

Future<void> main() async {
  final reports = [{'id': 1, 'title': 'daily'}];
  final server = await HttpServer.bind(InternetAddress.anyIPv4, 8088);
  await for (final req in server) {
    if (req.uri.path == '/reports' && req.method == 'GET') {
      req.response
        ..headers.contentType = ContentType.json
        ..write(jsonEncode(reports));
      await req.response.close();
    }
  }
}
