# Password Generator

A simple, browser-based password generator built with HTML, CSS, and vanilla JavaScript. I created this project to learn front-end fundamentals by writing code directly and understanding how things work, rather than passively watching long video courses.

## Features

- **Adjustable Length:** Set the password length using a range slider (default: `10`).
- **Character Options:** Include or exclude uppercase letters, lowercase letters, numbers, and symbols with checkboxes.
- **Empty Selection Check:** Prevents empty or invalid output by displaying an `alert` if no character group is selected.
- **Copy to Clipboard:** Copy the generated password in one click using `navigator.clipboard`, with a 1.5-second `Copied!` button feedback.
- **Length Warning:** Logs `"Weak"` to the browser console when the selected password length is less than 8 characters.

## Built With

- HTML5
- CSS3
- JavaScript

No external libraries, frameworks, or build tools are used.

## Project Structure

```text
├── index.html   # UI structure (slider, checkboxes, output box, and buttons)
├── style.css    # Styling and layout
└── script.js    # Character pool, random password generation, and clipboard logic
```

## Usage

Download or clone this repository and open `index.html` in a modern web browser.

1. Choose your desired password length with the slider.
2. Check the character types you want to include.
3. Click **Generate** to create a password.
4. Click **Copy** to copy the password to your clipboard.

## What I Practiced

- Selecting DOM elements and handling events (`document.getElementById`, `addEventListener`)
- The difference between `.value` (form/input elements) and `.textContent` (plain text and button labels)
- Conditional statements and building a dynamic character pool with `+=`
- `for` loops, `Math.random()`, and `Math.floor()` for random index selection
- `navigator.clipboard.writeText()` and `setTimeout()` for user feedback
- Keeping the slider value and displayed length in sync across page reloads

## Security Note

This project is built for learning purposes. Because it relies on JavaScript's standard `Math.random()` function, it is not a replacement for a real password manager for sensitive or high-security accounts.

## Planned Improvements

- Addition of Turkish Language Support
- Switch from `Math.random()` to the cryptographically stronger `crypto.getRandomValues()` API
- Turn the console `"Weak"` warning into a visual password strength indicator in the UI
- Ensure at least one character from each selected group is included in every generated password
- Polish the visual design and mobile responsiveness in `style.css`
