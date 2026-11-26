# Proof Press

An interactive workshop for Cashu input fees. Eight short puzzles teach keyset rates, transaction-level rounding, input selection and zero-fee proofs. Open `index.html` in a modern browser. All code runs locally and uses the browser's built-in JavaScript APIs.

## Play

1. Expand the one-minute guide if you are new to proofs or ppk.
2. Select proof cards until their value covers the target plus the input fee.
3. Watch the live fee calculation. Use a free hint when needed.
4. Check the payment to earn 10 points, with 5 extra for the lowest achievable fee.
5. Read the worked receipt and continue. The final review compares all eight fees.

Each puzzle awards points once. Minimum fee determines the bonus. Excess change does not reduce the score. The solver breaks equal-fee ties using smaller change, then fewer inputs. Progress resets when the page is reloaded.

## Fee model

The Cashu NUT-02 input-fee rule sums each selected proof's keyset rate, divides by 1,000 and rounds up once per transaction. This workshop models a single mint with sat-denominated proofs and one-sat fee granularity. Proof amounts and rates are illustrative. Lightning routing fees, output restrictions and token exchanges are outside this model.

[Cashu NUT-02 specification](https://cashubtc.github.io/nuts/02/)

## Validation

Requires Node.js to run checks. The game itself has no installation step.

```
node test.cjs
node test-flow.cjs
```

Calculation checks independently enumerate every proof combination in all eight puzzles using exact integer arithmetic. They verify fee boundaries, mixed rates, zero fees, solvability, scoring and optimal-selection tie breaking. Event-flow checks exercise all eight rounds, insufficient funds, hints, clearing, repeated submission, worked receipts, final review and restarting. Event-flow checks use a minimal DOM model. Actual browser rendering and physical-phone interaction remain unverified.

The layout adapts to two-column cards below 600 px. Controls use native buttons, visible keyboard focus, selected-state labels and live status messages. These provisions still require real-browser accessibility and visual checks.

## Development

Created in November 2026 with AI assistance for Nut November. This edition expands the earlier five-puzzle prototype with three lessons, free hints, a live fee formula and a final review. Decorative envelope rewards were removed to keep the interaction focused on learning fees.

## License

Apache License 2.0. See LICENSE.

## Open the game

Extract the ZIP and open index.html. Keep the source files together if you want to run the tests.

## 한국어 사용 안내

ZIP 압축을 푼 뒤 index.html을 브라우저로 열면 됩니다. 카드의 sat는 금액, ppk는 입력 수수료율입니다. 목표 금액과 수수료를 충당할 카드를 고르고 Check payment를 누르세요. Show hint로 도움말을 보고, Next puzzle로 넘어갑니다. 마지막 화면에서 8문제의 풀이를 복습할 수 있습니다. 화면은 대회 심사용 영어로 구성했습니다.
