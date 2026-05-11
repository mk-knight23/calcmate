import { useMemo, useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { evaluateExpression } from "../lib/calculator";
import { colors } from "../theme/colors";

const keys = [
  ["AC", "(", ")", "÷"],
  ["7", "8", "9", "×"],
  ["4", "5", "6", "−"],
  ["1", "2", "3", "+"],
  ["0", ".", "%", "^"],
  ["⌫", "="]
];

function appendToken(expression: string, token: string): string {
  if (token === "×") return `${expression}×`;
  if (token === "÷") return `${expression}÷`;
  if (token === "−") return `${expression}−`;
  return `${expression}${token}`;
}

export function CalculatorScreen() {
  const [expression, setExpression] = useState("0");
  const [error, setError] = useState("");

  const preview = useMemo(() => {
    if (!expression || expression === "0") return "";
    const result = evaluateExpression(expression);
    return result.ok ? result.display : "";
  }, [expression]);

  function pressKey(key: string) {
    setError("");

    if (key === "AC") {
      setExpression("0");
      return;
    }

    if (key === "⌫") {
      setExpression((current) => (current.length > 1 ? current.slice(0, -1) : "0"));
      return;
    }

    if (key === "=") {
      const result = evaluateExpression(expression);
      if (result.ok) {
        setExpression(String(result.value));
      } else {
        setError(result.error);
      }
      return;
    }

    setExpression((current) => {
      const base = current === "0" && /[\d.]/.test(key) ? "" : current;
      return appendToken(base, key);
    });
  }

  return (
    <View style={styles.screen}>
      <View style={styles.display}>
        <Text style={styles.caption}>Calculator</Text>
        <Text adjustsFontSizeToFit numberOfLines={2} style={styles.expression}>
          {expression}
        </Text>
        <Text style={[styles.preview, error ? styles.error : null]}>
          {error || (preview ? `= ${preview}` : "Ready")}
        </Text>
      </View>

      <View style={styles.keypad}>
        {keys.map((row, rowIndex) => (
          <View key={rowIndex} style={styles.row}>
            {row.map((key) => {
              const isAction = ["AC", "⌫", "="].includes(key);
              const isOperator = ["÷", "×", "−", "+", "%", "^", "(", ")"].includes(key);
              return (
                <Pressable
                  key={key}
                  accessibilityRole="button"
                  accessibilityLabel={`Calculator key ${key}`}
                  onPress={() => pressKey(key)}
                  style={[
                    styles.key,
                    row[row.length - 1] === "=" && key === "=" ? styles.equalKey : null,
                    isOperator ? styles.operatorKey : null,
                    isAction ? styles.actionKey : null
                  ]}
                >
                  <Text style={[styles.keyText, isAction ? styles.actionText : null]}>{key}</Text>
                </Pressable>
              );
            })}
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    gap: 18
  },
  display: {
    minHeight: 180,
    justifyContent: "flex-end",
    backgroundColor: colors.ink,
    borderRadius: 8,
    padding: 20
  },
  caption: {
    color: "#BFD3FF",
    fontSize: 14,
    fontWeight: "700",
    marginBottom: 16,
    textTransform: "uppercase"
  },
  expression: {
    color: colors.surface,
    fontSize: 42,
    fontWeight: "800",
    textAlign: "right"
  },
  preview: {
    color: "#BFDBFE",
    minHeight: 28,
    marginTop: 10,
    fontSize: 18,
    textAlign: "right"
  },
  error: {
    color: "#FCA5A5"
  },
  keypad: {
    gap: 10
  },
  row: {
    flexDirection: "row",
    gap: 10
  },
  key: {
    flex: 1,
    minHeight: 64,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.key,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.line
  },
  operatorKey: {
    backgroundColor: colors.operator
  },
  actionKey: {
    backgroundColor: colors.ink
  },
  equalKey: {
    flex: 3,
    backgroundColor: colors.accent
  },
  keyText: {
    color: colors.ink,
    fontSize: 24,
    fontWeight: "800"
  },
  actionText: {
    color: colors.surface
  }
});
