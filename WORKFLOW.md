# Workflow Analysis: Round One vs. Round Two

## 1. Correctness and Code Quality
In Round One, I used a very lazy and simple prompt: "create form for settings". The AI generated just a basic HTML file and some CSS. While the code worked without errors, the form was completely useless. Clicking the "Save" button did nothing except refresh the page, and no data was actually being saved anywhere.

In Round Two, I gave the AI a much more detailed prompt with clear requirements. The AI created three organized files: index.html, styles.css, and settings.js. The code quality is much higher now. It uses localStorage, which means when I type something and click save, the settings actually stay there even if I refresh the browser.

## 2. Accessibility and Responsiveness
The first round had a very poor design. The input fields were just stacked on top of each other with minimal styling. It was not responsive at all and looked completely broken on mobile screens. 

In Round Two, I explicitly asked for a modern, responsive layout. The CSS is now much cleaner, using proper spacing, nice colors, and media queries. It looks and works great on both my desktop and mobile phone.

## 3. Edge Cases and Validation
Round One completely ignored input validation. I could leave the fields empty, type a fake email, or write a username with weird symbols, and the form would still "submit". 

Round Two solved this with real-time JavaScript validation in settings.js. Now, the username must be between 3 and 15 characters, and the email must be valid. If the user makes a mistake, friendly error messages show up directly under the input fields, and the form won't submit until they fix it.

## 4. Review Effort and Live Preview
Checking the code in Round One was super fast because there was almost nothing to look at, but it was a waste of time because the form didn't work. 

Reviewing Round Two took a bit more time because I had to check the JavaScript logic. However, the result is awesome. The live preview feature allows me to see the theme (light/dark) and font size changes instantly on the screen as soon as I change them, even before clicking save. This drill showed me that writing a detailed prompt at the start saves a lot of time because you don't have to fix broken or missing logic later.