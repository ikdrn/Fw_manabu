import 'package:flutter/material.dart';

void main() => runApp(const MyApp());

class MyApp extends StatelessWidget {
  const MyApp({super.key});

  @override
  Widget build(BuildContext context) {
    final reports = const ['daily'];
    return MaterialApp(
      home: Scaffold(
        appBar: AppBar(title: const Text('Reports')),
        body: ListView.builder(
          itemCount: reports.length,
          itemBuilder: (_, i) => ListTile(title: Text(reports[i])),
        ),
      ),
    );
  }
}
