import { useMemo, useState } from "react";
import { Ionicons } from "@expo/vector-icons";
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { currencies, convertCurrency } from "../data/currencies";
import { formatNumber } from "../lib/calculator";
import { colors } from "../theme/colors";

function CurrencyPicker({
  label,
  value,
  onChange
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <View style={styles.pickerBlock}>
      <Text style={styles.label}>{label}</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.currencyRow}>
        {currencies.map((currency) => {
          const selected = currency.code === value;
          return (
            <Pressable
              key={currency.code}
              accessibilityRole="button"
              accessibilityState={{ selected }}
              onPress={() => onChange(currency.code)}
              style={[styles.currencyChip, selected && styles.selectedChip]}
            >
              <Text style={[styles.currencyCode, selected && styles.selectedChipText]}>{currency.code}</Text>
              <Text style={[styles.currencyName, selected && styles.selectedChipSubText]}>{currency.symbol}</Text>
            </Pressable>
          );
        })}
      </ScrollView>
    </View>
  );
}

export function CurrencyConverterScreen() {
  const [amount, setAmount] = useState("100");
  const [from, setFrom] = useState("USD");
  const [to, setTo] = useState("INR");

  const numericAmount = Number(amount || 0);
  const converted = useMemo(() => convertCurrency(numericAmount, from, to), [numericAmount, from, to]);
  const fromCurrency = currencies.find((currency) => currency.code === from);
  const toCurrency = currencies.find((currency) => currency.code === to);

  function swap() {
    setFrom(to);
    setTo(from);
  }

  return (
    <View style={styles.screen}>
      <View style={styles.card}>
        <Text style={styles.caption}>Currency converter</Text>
        <TextInput
          accessibilityLabel="Amount to convert"
          keyboardType="decimal-pad"
          inputMode="decimal"
          value={amount}
          onChangeText={(text) => setAmount(text.replace(/[^\d.]/g, ""))}
          placeholder="Enter amount"
          placeholderTextColor={colors.muted}
          style={styles.input}
        />
        <Text style={styles.result} adjustsFontSizeToFit numberOfLines={1}>
          {toCurrency?.symbol} {formatNumber(converted, 2)}
        </Text>
        <Text style={styles.rate}>
          1 {from} = {formatNumber(convertCurrency(1, from, to), 4)} {to}
        </Text>
      </View>

      <View style={styles.controls}>
        <CurrencyPicker label="From" value={from} onChange={setFrom} />
        <Pressable accessibilityRole="button" accessibilityLabel="Swap currencies" onPress={swap} style={styles.swap}>
          <Ionicons name="swap-vertical" color={colors.surface} size={20} />
          <Text style={styles.swapText}>Swap</Text>
        </Pressable>
        <CurrencyPicker label="To" value={to} onChange={setTo} />
      </View>

      <View style={styles.note}>
        <Text style={styles.noteTitle}>Offline rates</Text>
        <Text style={styles.noteBody}>
          This frontend-only demo uses bundled sample rates, so conversion works without a server.
        </Text>
        <Text style={styles.noteBody}>
          Selected: {fromCurrency?.name} to {toCurrency?.name}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    gap: 18
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: 8,
    padding: 18,
    borderWidth: 1,
    borderColor: colors.line
  },
  caption: {
    color: colors.muted,
    fontSize: 14,
    fontWeight: "800",
    textTransform: "uppercase"
  },
  input: {
    minHeight: 64,
    color: colors.ink,
    fontSize: 32,
    fontWeight: "800",
    borderBottomWidth: 1,
    borderBottomColor: colors.line,
    marginTop: 12,
    paddingVertical: 6
  },
  result: {
    color: colors.primary,
    fontSize: 38,
    fontWeight: "900",
    marginTop: 18
  },
  rate: {
    color: colors.muted,
    fontSize: 16,
    marginTop: 8
  },
  controls: {
    gap: 12
  },
  pickerBlock: {
    gap: 8
  },
  label: {
    color: colors.ink,
    fontSize: 14,
    fontWeight: "800"
  },
  currencyRow: {
    gap: 8,
    paddingRight: 4
  },
  currencyChip: {
    minWidth: 76,
    minHeight: 58,
    justifyContent: "center",
    backgroundColor: colors.surface,
    borderColor: colors.line,
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 12
  },
  selectedChip: {
    backgroundColor: colors.primary,
    borderColor: colors.primaryDark
  },
  currencyCode: {
    color: colors.ink,
    fontSize: 16,
    fontWeight: "900"
  },
  currencyName: {
    color: colors.muted,
    fontSize: 13,
    marginTop: 2
  },
  selectedChipText: {
    color: colors.surface
  },
  selectedChipSubText: {
    color: "#DBEAFE"
  },
  swap: {
    minHeight: 50,
    flexDirection: "row",
    gap: 8,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.ink,
    borderRadius: 8
  },
  swapText: {
    color: colors.surface,
    fontWeight: "900",
    fontSize: 16
  },
  note: {
    backgroundColor: "#FFF7ED",
    borderColor: "#FED7AA",
    borderWidth: 1,
    borderRadius: 8,
    padding: 14,
    gap: 4
  },
  noteTitle: {
    color: colors.ink,
    fontSize: 15,
    fontWeight: "900"
  },
  noteBody: {
    color: colors.muted,
    fontSize: 14,
    lineHeight: 20
  }
});
