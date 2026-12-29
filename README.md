# Four-Operation Calculator (EdBytes FSD-04)

A clean, responsive four-operation calculator web application built with vanilla HTML, CSS, and JavaScript using the official EdBytes **TASK-FSD-04** starter pack.

## Project Overview

This project implements a minimal, accessible calculator with two numeric input fields (**Number 1** and **Number 2**), four explicit operation functions (`add`, `subtract`, `multiply`, and `divide`), clear validation and error handling, clean decimal formatting, a **Clear** reset button, and a readable result panel.

- **Live Demo:** https://ragul-gunasekaran.github.io/edbytes-fsd-task-04-four-operation-calculator/
- **Source Repository:** https://github.com/Ragul-Gunasekaran/edbytes-fsd-task-04-four-operation-calculator

## Features

- **Two numeric inputs:** Separate **Number 1** (`#a`) and **Number 2** (`#b`) fields supporting integers, decimals, and negative values.
- **Explicit operation functions:** Separate `add(a, b)`, `subtract(a, b)`, `multiply(a, b)`, and `divide(a, b)` functions invoked via a `switch` on each button's `data-op` attribute.
- **Clear input validation:** Rejects blank fields, invalid numeric syntax (`validity.badInput`), non-finite values, and division by zero (`Cannot divide by zero.`) without silently converting empty input into zero.
- **Clean decimal formatting:** Eliminates IEEE-754 display noise (for example, `0.1 + 0.2` renders cleanly as `0.3`) and normalizes `-0` to `0`.
- **Clear / Reset control:** Resets both inputs, validation states, active operation selection, and the result panel cleanly, then returns focus to **Number 1**.
- **Safe implementation:** Performs direct arithmetic with zero `eval()`, prevents accidental form reload, and updates the DOM safely via `textContent`.
- **Responsive layout:** Clean white-and-navy interface verified at desktop (`1440px`), tablet (`768px`), and mobile (`375px`) resolutions with zero horizontal overflow.

## Four Mathematical Operations

| Operation | Symbol | JavaScript Function |
| :--- | :---: | :--- |
| Addition | `+` | `add(a, b)` |
| Subtraction | `−` | `subtract(a, b)` |
| Multiplication | `×` | `multiply(a, b)` |
| Division | `÷` | `divide(a, b)` |

## Input Validation and Error Handling

- **Blank inputs (one or both):** Displays `Please enter both numbers before calculating.` and marks missing field(s) with `aria-invalid="true"`.
- **Non-numeric or partial syntax input:** `<input type="number">` blocks arbitrary letters without coercing to `0`, and `validity.badInput` / non-finite checks report `Please enter valid numeric values in both fields.`.
- **Division by zero:** Prevents calculation when dividing by `0`, marks **Number 2** as invalid, and displays `Cannot divide by zero.`.
- **Overflow / non-finite results:** Displays `Result is too large to display.` instead of `Infinity` or `NaN`.

## Technologies Used

- HTML5 (semantic structure, labelled numeric inputs, `role="status"` live result region)
- CSS3 (CSS custom properties, Grid, Flexbox, responsive media query, visible focus states)
- Vanilla JavaScript (ES6+, explicit arithmetic functions, input validation, DOM API)
- Zero external libraries or build steps

## Project Structure

```text
edbytes-fsd-task-04-four-operation-calculator/
├── index.html          # Application markup for inputs, operations, result box, and Clear button
├── style.css           # Clean white-and-navy responsive styling
├── app.js              # Explicit add/subtract/multiply/divide functions, Clear reset, and validation
├── README.md           # Project documentation and test results
├── LICENSE.txt         # Starter pack CC0 1.0 license notice
├── START-HERE.md       # Official starter pack instructions
├── EXAMPLE-OUTPUT.md   # Starter pack target output notes
├── PASS-CHECKLIST.md   # Required checks checklist
└── guide.md            # Starter pack reference guide
```

## Installation & Running Locally

No package installation or build tools are required.

1. Clone the repository:

   ```bash
   git clone https://github.com/Ragul-Gunasekaran/edbytes-fsd-task-04-four-operation-calculator.git
   cd edbytes-fsd-task-04-four-operation-calculator
   ```

2. Open `index.html` directly in a modern browser, **or** serve it locally:

   ```bash
   python -m http.server 4175 --bind 127.0.0.1
   ```

   Then visit `http://127.0.0.1:4175/`.

## Five Testing Examples & QA Report

All five required examples, additional edge cases, and responsive viewports were verified in Google Chrome (`159.0.8154.113`) via Chrome DevTools Protocol against `http://127.0.0.1:4175/` with `0` console errors and `0` failed network requests:

| Test | First Number | Operation | Second Number | Expected Result | Actual Result |
|---|---:|---|---:|---|---|
| 1 | `10` | Addition (`+`) | `5` | `15` | `15` — Pass |
| 2 | `20` | Subtraction (`−`) | `8` | `12` | `12` — Pass |
| 3 | `6` | Multiplication (`×`) | `7` | `42` | `42` — Pass |
| 4 | `25` | Division (`÷`) | `5` | `5` | `5` — Pass |
| 5 | `10` | Division (`÷`) | `0` | Division-by-zero error | `Cannot divide by zero.` — Pass |

Additional checks verified:
- **Decimals & precision:** `2.5 + 1.5` displayed `4`; `0.1 + 0.2` displayed `0.3`.
- **Negative numbers:** `-5 + 3` displayed `-2`.
- **Empty & invalid inputs:** Blank fields, alphabetic typing (`abc`), and partial syntax (`1e`) displayed clear validation messages without silently coercing to `0`.
- **Clear button & keyboard interaction:** **Clear** resets inputs, active operation highlight, `aria-invalid`, and result box; `Enter` on focused operation buttons triggers calculation cleanly.
- **Responsive viewports (`1440px`, `768px`, `375px`):** Zero horizontal overflow (`scrollWidth === innerWidth`) and full-width stacked controls on mobile.

## What I Learned

I learned how to structure arithmetic logic cleanly using explicit functions (`add`, `subtract`, `multiply`, `divide`) without `eval()`, why blank or invalid inputs must be rejected explicitly rather than coerced to `0`, how to catch division by zero and IEEE-754 floating-point precision artifacts (`0.1 + 0.2`), and how `input.validity.badInput` pairs with empty-string checks on `<input type="number">` fields.
