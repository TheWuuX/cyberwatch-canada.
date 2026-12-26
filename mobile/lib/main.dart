import 'package:flutter/material.dart';

void main() => runApp(const CyberWatchApp());

class CyberWatchApp extends StatelessWidget {
  const CyberWatchApp({super.key});

  @override
  Widget build(BuildContext context) {
    const mint = Color(0xFF78E0C1);
    return MaterialApp(
      title: 'CyberWatch Canada',
      debugShowCheckedModeBanner: false,
      theme: ThemeData(
        brightness: Brightness.dark,
        scaffoldBackgroundColor: const Color(0xFF080D13),
        colorScheme: ColorScheme.fromSeed(seedColor: mint, brightness: Brightness.dark),
        useMaterial3: true,
      ),
      home: const DashboardPage(),
    );
  }
}

class DashboardPage extends StatelessWidget {
  const DashboardPage({super.key});

  @override
  Widget build(BuildContext context) {
    const mint = Color(0xFF78E0C1);
    return Scaffold(
      appBar: AppBar(
        title: const Text('CYBERWATCH CANADA', style: TextStyle(fontWeight: FontWeight.bold, letterSpacing: 1.1)),
        actions: const [Padding(padding: EdgeInsets.only(right: 18), child: Icon(Icons.shield_outlined, color: mint))],
      ),
      body: ListView(
        padding: const EdgeInsets.all(22),
        children: [
          const SizedBox(height: 30),
          const Text('CANADIAN CYBER THREAT INTELLIGENCE', style: TextStyle(color: mint, fontSize: 11, letterSpacing: 1.2)),
          const SizedBox(height: 18),
          const Text('See the threat.\nUnderstand the risk.', style: TextStyle(fontSize: 36, height: 1.08, fontWeight: FontWeight.bold)),
          const SizedBox(height: 16),
          const Text('A clear view of publicly reported cyber incidents, vulnerabilities, and security advisories affecting Canada.', style: TextStyle(color: Colors.white70, height: 1.6)),
          const SizedBox(height: 30),
          Card(
            color: const Color(0xFF101923),
            child: Padding(
              padding: const EdgeInsets.all(20),
              child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                const Text('TRACKING STATUS', style: TextStyle(color: mint, fontSize: 11, letterSpacing: 1)),
                const SizedBox(height: 10),
                const Text('Preparing launch', style: TextStyle(fontSize: 22, fontWeight: FontWeight.bold)),
                const SizedBox(height: 6),
                const Text('Live sources are not connected yet.', style: TextStyle(color: Colors.white60)),
              ]),
            ),
          ),
          const SizedBox(height: 28),
          const Text('THREAT CATEGORIES', style: TextStyle(color: mint, fontSize: 11, letterSpacing: 1)),
          const SizedBox(height: 12),
          for (final label in ['Ransomware', 'Phishing & fraud', 'Critical infrastructure', 'Vulnerabilities', 'AI-enabled threats', 'Quebec watch'])
            Card(
              color: const Color(0xFF101923),
              child: ListTile(title: Text(label), trailing: const Icon(Icons.arrow_forward, color: mint, size: 18)),
            ),
          const SizedBox(height: 22),
          const Text('LIVE FEED NOT CONNECTED', style: TextStyle(color: Color(0xFFE9B66D), fontSize: 11, letterSpacing: 1)),
          const SizedBox(height: 10),
          const Text('Reports will appear after trusted public sources are integrated. Demonstration data will never be presented as real incidents.', style: TextStyle(color: Colors.white70, height: 1.6)),
        ],
      ),
    );
  }
}
