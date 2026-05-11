export type CalculatorResult = {
  ok: true;
  value: number;
  display: string;
} | {
  ok: false;
  error: string;
};

const operators = new Set(["+", "-", "*", "/", "%", "^"]);
const precedence: Record<string, number> = {
  "+": 1,
  "-": 1,
  "*": 2,
  "/": 2,
  "%": 2,
  "^": 3
};

const rightAssociative = new Set(["^"]);

function normalize(input: string): string {
  return input
    .replaceAll("×", "*")
    .replaceAll("÷", "/")
    .replaceAll("−", "-")
    .replaceAll("π", String(Math.PI))
    .replaceAll("e", String(Math.E))
    .replace(/\s+/g, "");
}

function tokenize(input: string): string[] {
  const source = normalize(input);
  const tokens: string[] = [];
  let index = 0;

  while (index < source.length) {
    const char = source[index] as string;
    const prev = tokens[tokens.length - 1];
    const unaryMinus = char === "-" && (!prev || operators.has(prev) || prev === "(");

    if (/\d|\./.test(char) || unaryMinus) {
      let number = unaryMinus ? "-" : "";
      index += unaryMinus ? 1 : 0;

      while (index < source.length) {
        const digit = source[index] as string;
        if (!/[\d.]/.test(digit)) break;
        number += digit;
        index += 1;
      }

      if (number === "-" || number.split(".").length > 2 || Number.isNaN(Number(number))) {
        throw new Error("Invalid number");
      }

      tokens.push(number);
      continue;
    }

    if (operators.has(char) || char === "(" || char === ")") {
      tokens.push(char);
      index += 1;
      continue;
    }

    throw new Error("Unsupported input");
  }

  return tokens;
}

function toRpn(tokens: string[]): string[] {
  const output: string[] = [];
  const stack: string[] = [];

  for (const token of tokens) {
    if (!Number.isNaN(Number(token))) {
      output.push(token);
      continue;
    }

    if (operators.has(token)) {
      while (stack.length > 0) {
        const top = stack[stack.length - 1];
        if (!top || !operators.has(top)) break;

        const topPrecedence = precedence[top] as number;
        const tokenPrecedence = precedence[token] as number;
        const higher = topPrecedence > tokenPrecedence;
        const equalAndLeft = topPrecedence === tokenPrecedence && !rightAssociative.has(token);
        if (!higher && !equalAndLeft) break;

        output.push(stack.pop() as string);
      }
      stack.push(token);
      continue;
    }

    if (token === "(") {
      stack.push(token);
      continue;
    }

    if (token === ")") {
      while (stack.length > 0 && stack[stack.length - 1] !== "(") {
        output.push(stack.pop() as string);
      }
      if (stack.pop() !== "(") throw new Error("Mismatched parentheses");
    }
  }

  while (stack.length > 0) {
    const token = stack.pop() as string;
    if (token === "(" || token === ")") throw new Error("Mismatched parentheses");
    output.push(token);
  }

  return output;
}

function evaluateRpn(tokens: string[]): number {
  const stack: number[] = [];

  for (const token of tokens) {
    if (!Number.isNaN(Number(token))) {
      stack.push(Number(token));
      continue;
    }

    const right = stack.pop();
    const left = stack.pop();
    if (left === undefined || right === undefined) throw new Error("Incomplete expression");

    switch (token) {
      case "+":
        stack.push(left + right);
        break;
      case "-":
        stack.push(left - right);
        break;
      case "*":
        stack.push(left * right);
        break;
      case "/":
        if (right === 0) throw new Error("Cannot divide by zero");
        stack.push(left / right);
        break;
      case "%":
        stack.push(left % right);
        break;
      case "^":
        stack.push(left ** right);
        break;
      default:
        throw new Error("Unknown operator");
    }
  }

  const result = stack[0];
  if (stack.length !== 1 || result === undefined || !Number.isFinite(result)) {
    throw new Error("Invalid result");
  }
  return result;
}

export function formatNumber(value: number, maximumFractionDigits = 8): string {
  return new Intl.NumberFormat("en-US", {
    maximumFractionDigits,
    useGrouping: true
  }).format(Number(value.toPrecision(12)));
}

export function evaluateExpression(input: string): CalculatorResult {
  try {
    const value = evaluateRpn(toRpn(tokenize(input)));
    return {
      ok: true,
      value,
      display: formatNumber(value)
    };
  } catch (error) {
    return {
      ok: false,
      error: error instanceof Error ? error.message : "Calculation failed"
    };
  }
}
