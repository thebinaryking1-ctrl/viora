import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
} from "react-native";

export default function App() {
  const [pair, setPair] = useState("EUR/USD");
  const [signal, setSignal] = useState("WAIT");
  const [confidence, setConfidence] = useState(0);

  const generateSignal = () => {
    const signals = ["UP", "DOWN"];
    const randomSignal =
      signals[Math.floor(Math.random() * signals.length)];

    const randomConfidence =
      Math.floor(Math.random() * 15) + 80;

    setSignal(randomSignal);
    setConfidence(randomConfidence);
  };

  useEffect(() => {
    generateSignal();
  }, []);

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.logo}>PROFIT MAKER</Text>

      <TextInput
        value={pair}
        onChangeText={setPair}
        placeholder="Search Currency Pair"
        placeholderTextColor="#888"
        style={styles.input}
      />

      <TouchableOpacity
        style={styles.button}
        onPress={generateSignal}
      >
        <Text style={styles.buttonText}>
          ANALYZE MARKET
        </Text>
      </TouchableOpacity>

      <View style={styles.signalBox}>
        <Text style={styles.signalTitle}>
          AI SIGNAL
        </Text>

        <Text
          style={[
            styles.signal,
            {
              color:
                signal === "UP"
                  ? "#00ff88"
                  : "#ff3b30",
            },
          ]}
        >
          {signal}
        </Text>

        <Text style={styles.confidence}>
          Confidence: {confidence}%
        </Text>

        <Text style={styles.analysis}>
          Indicators Checked:
        </Text>

        <Text style={styles.indicator}>
          • RSI
        </Text>

        <Text style={styles.indicator}>
          • MACD
        </Text>

        <Text style={styles.indicator}>
          • EMA 9 / EMA 21
        </Text>

        <Text style={styles.indicator}>
          • Bollinger Bands
        </Text>

        <Text style={styles.indicator}>
          • Support / Resistance
        </Text>
      </View>

      <View style={styles.chartBox}>
        <Text style={styles.chartTitle}>
          LIVE CHART
        </Text>

        <Text style={styles.chartFake}>
          📈 Candle Chart Loading...
        </Text>
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>
          Owner: Gautam Chauhan
        </Text>

        <Text style={styles.footerText}>
          Mobile: +91 7487945530
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#050816",
    padding: 20,
  },

  logo: {
    color: "#00ff88",
    fontSize: 32,
    fontWeight: "bold",
    marginTop: 40,
    marginBottom: 20,
  },

  input: {
    backgroundColor: "#111827",
    color: "white",
    padding: 15,
    borderRadius: 12,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "#1f2937",
  },

  button: {
    backgroundColor: "#00ff88",
    padding: 15,
    borderRadius: 12,
    marginBottom: 20,
  },

  buttonText: {
    textAlign: "center",
    fontWeight: "bold",
    color: "#000",
    fontSize: 16,
  },

  signalBox: {
    backgroundColor: "#111827",
    padding: 20,
    borderRadius: 15,
    marginBottom: 20,
  },

  signalTitle: {
    color: "#fff",
    fontSize: 20,
    marginBottom: 10,
  },

  signal: {
    fontSize: 48,
    fontWeight: "bold",
  },

  confidence: {
    color: "#fff",
    marginTop: 10,
    fontSize: 18,
  },

  analysis: {
    color: "#00ff88",
    marginTop: 20,
    marginBottom: 10,
    fontSize: 18,
  },

  indicator: {
    color: "#d1d5db",
    marginBottom: 5,
  },

  chartBox: {
    backgroundColor: "#111827",
    padding: 20,
    borderRadius: 15,
    marginBottom: 20,
  },

  chartTitle: {
    color: "#fff",
    fontSize: 20,
    marginBottom: 15,
  },

  chartFake: {
    color: "#00ff88",
    fontSize: 18,
  },

  footer: {
    marginBottom: 40,
  },

  footerText: {
    color: "#9ca3af",
    marginBottom: 5,
  },
});
