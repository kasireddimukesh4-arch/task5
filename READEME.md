1. Website Layout
The site has three main parts:
Header → Shows the title and menu links (About, Contact).
About Section → A short intro about you and a button that the visitor can click.
Contact Section → A form where visitors can send you their name, email, and a message.
Footer → Copyright notice.

2. Styling (CSS)
The background color, fonts, and spacing are set to make the site look neat.

The header has a colored background with white text.

Buttons change color when hovered over.

Sections are placed inside white boxes with rounded corners and shadows for a clean look.

3. JavaScript Interaction
There are two main interactive features:

A. Button Click Message
In the About section, there’s a button.

When the visitor clicks it, JavaScript changes a text area on the page to display a thank-you or welcome message.

B. Contact Form Validation
When a visitor tries to send the form, JavaScript first checks if the details are correct:

Name → Must not be empty.

Email → Must be filled in and look like a valid email (example@mail.com).

Message → Must not be empty and should have at least 10 characters.

If something is wrong, a red error message appears under the field.

If everything is correct, the visitor sees a pop-up saying the form was submitted successfully, and the form clears for a new message.

4. Overall Flow
User opens the page.

They can read your About section, click the button to see a welcome message.

If they fill out the Contact form and submit:

JavaScript checks the inputs first.

If there are mistakes → error messages appear instantly.

If all is fine → success message appears.

<img width="1917" height="674" alt="Screenshot 2025-08-13 211235" src="https://github.com/user-attachments/assets/98eba962-0c48-4177-89d1-4e27f96b3ba6" />
