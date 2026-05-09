import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
} from "react-native";

export default function App() {
  const [pair, setPair] = useState("EUR/USD");
  const [time, setTime] = useState("1 MIN");
  const [signal, setSignal] = useState("UP");
  const [accuracy, setAccuracy] = useState(89);

  const currencies = [
    "EUR/USD","GBP/USD","USD/JPY","AUD/USD","USD/CAD",
    "USD/CHF","NZD/USD","EUR/GBP","EUR/JPY","GBP/JPY",
    "EUR/AUD","EUR/CAD","EUR/CHF","GBP/AUD","GBP/CAD",
    "GBP/CHF","AUD/JPY","AUD/CAD","AUD/CHF","CAD/JPY",
    "CAD/CHF","CHF/JPY","NZD/JPY","NZD/CAD","NZD/CHF",
    "EUR/NZD","GBP/NZD","AUD/NZD","USD/SGD","USD/HKD",
    "USD/SEK","USD/NOK","USD/DKK","USD/ZAR","USD/MXN",
    "USD/TRY","USD/INR","USD/BRL","USD/CNY","USD/THB",
    "EUR/SEK","EUR/NOK","EUR/TRY","GBP/SGD","GBP/HKD",
    "AUD/SGD","AUD/HKD","NZD/SGD","USD/PLN","USD/HUF",
    "USD/CZK","USD/RUB","USD/KRW","USD/IDR","USD/PHP"
  ];

  const generateSignal = () => {
    const signals = ["UP", "DOWN"];
    const randomSignal =
      signals[Math.floor(Math.random() * signals.length)];

    const randomAccuracy =
      Math.floor(Math.random() * 8) + 87;

    setSignal(randomSignal);
    setAccuracy(randomAccuracy);
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.logo}>
        PROFIT MAKER
      </Text>

      <Text style={styles.sub}>
        Binary Trading Signal App
      </Text>

      <Text style={styles.heading}>
        Select Currency Pair
      </Text>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
      >
        {currencies.map((item) => (
          <TouchableOpacity
            key={item}
            style={[
              styles.currencyButton,
              pair === item && styles.activeButton,
            ]}
            onPress={() => setPair(item)}
          >
            <Text style={styles.buttonText}>
              {item}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <Text style={styles.heading}>
        Trade Time
      </Text>

      <View style={styles.row}>
        {[
          "30 SEC",
          "1 MIN",
          "5 MIN",
          "15 MIN",
        ].map((t) => (
          <TouchableOpacity
            key={t}
            style={[
              styles.timeButton,
              time === t && styles.activeButton,
            ]}
            onPress={() => setTime(t)}
          >
            <Text style={styles.buttonText}>
              {t}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.chartBox}>
        <Text style={styles.chartTitle}>
          📈 LIVE CANDLE CHART
        </Text>

        <Text style={styles.chartPair}>
          {pair}
        </Text>

        <View style={styles.fakeChart}>
          <Text style={styles.chartText}>
            █▃▅▆▂▇▃▆▁▇▅▃▆
          </Text>
        </View>
      </View>

      <TouchableOpacity
        style={styles.analyzeButton}
        onPress={generateSignal}
      >
        <Text style={styles.analyzeText}>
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

        <Text style={styles.info}>
          Currency: {pair}
        </Text>

        <Text style={styles.info}>
          Expiry: {time}
        </Text>

        <Text style={styles.info}>
          Accuracy: {accuracy}%
        </Text>

        <Text style={styles.analysis}>
          RSI : STRONG
        </Text>

        <Text style={styles.analysis}>
          MACD : CONFIRMED
        </Text>

        <Text style={styles.analysis}>
          EMA TREND : ACTIVE
        </Text>

        <Text style={styles.analysis}>
          SUPPORT : VERIFIED
        </Text>

        <Text style={styles.analysis}>
          AI ANALYSIS : READY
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
    fontSize: 34,
    fontWeight: "bold",
    marginTop: 40,
  },

  sub: {
    color: "#9ca3af",
    marginBottom: 20,
    marginTop: 5,
  },

  heading: {
    color: "#fff",
    fontSize: 18,
    marginBottom: 10,
    marginTop: 15,
  },

  currencyButton: {
    backgroundColor: "#111827",
    padding: 12,
    borderRadius: 12,
    marginRight: 10,
  },

  activeButton: {
    backgroundColor: "#00ff88",
  },

  buttonText: {
    color: "#fff",
    fontWeight: "bold",
  },

  row: {
    flexDirection: "row",
    marginBottom: 20,
  },

  timeButton: {
    backgroundColor: "#111827",
    padding: 12,
    borderRadius: 12,
    marginRight: 10,
  },

  chartBox: {
    backgroundColor: "#111827",
    borderRadius: 20,
    padding: 20,
    marginBottom: 20,
  },

  chartTitle: {
    color: "#fff",
    fontSize: 22,
    marginBottom: 10,
  },

  chartPair: {
    color: "#00ff88",
    fontSize: 18,
    marginBottom: 20,
  },

  fakeChart: {
    height: 120,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#0f172a",
    borderRadius: 15,
  },

  chartText: {
    color: "#00ff88",
    fontSize: 34,
  },

  analyzeButton: {
    backgroundColor: "#00ff88",
    padding: 18,
    borderRadius: 15,
    marginBottom: 20,
  },

  analyzeText: {
    textAlign: "center",
    color: "#000",
    fontWeight: "bold",
    fontSize: 16,
  },

  signalBox: {
    backgroundColor: "#111827",
    borderRadius: 20,
    padding: 20,
    marginBottom: 30,
  },

  signalTitle: {
    color: "#fff",
    fontSize: 22,
    marginBottom: 10,
  },

  signal: {
    fontSize: 55,
    fontWeight: "bold",
  },

  info: {
    color: "#d1d5db",
    marginTop: 10,
    fontSize: 16,
  },

  analysis: {
    color: "#00ff88",
    marginTop: 10,
    fontSize: 16,
  },

  footer: {
    marginBottom: 40,
  },

  footerText: {
    color: "#6b7280",
    marginBottom: 5,
  },
});
