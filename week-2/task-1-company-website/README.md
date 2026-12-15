Green Leaf Nursery - Responsive Company Website:

A four-page company website for a made-up plant nursery and garden care business, built as Task 1 of week 2. It is made with HTML, CSS and a little JavaScript.

Live site: https://ashleshakatore.github.io/Internship-Tasks/week-2/task-1-company-website/

Why I built it:
The task was to build a multi-page company website that works properly on every screen size, with a clear structure, a mobile menu and a form that checks what the user types. I kept the tools simple and spent the time on layout, spacing and consistency across all pages.

What's on the site:
1.Home: hero section with a button, three feature cards and a call-to-action
2.About: company story with an image, three values and a team section
3.Services: six service cards in a grid
4.Contact: contact form with validation, plus address, phone, email and timings

Tools used:
HTML5, using semantic tags like header, nav, main, section, article, aside and footer
CSS3, with CSS variables for the colours, Flexbox and Grid for layout, and a media query for smaller screens
JavaScript (ES6) for the hamburger menu and the form validation
Font Awesome for the icons
Git and GitHub
VS Code with the Live Server extension

How it's built:
1.One stylesheet (style.css) and one script (script.js) shared by every page. Colours are set once as variables at the top of the stylesheet, so the theme can be changed in one place.
2.Green colour scheme: dark green for headings, buttons and the footer, a lighter leaf green for accents, and a pale green background.
3.The navbar turns into a hamburger menu on screens 768px wide or less. The button toggles an open class with JavaScript, and aria-expanded is updated so screen readers know if the menu is open.
4.The card sections use Grid with auto-fit, so the cards wrap by themselves. The hero, about section and contact layout switch to a single column below 768px.
5.The same navbar and footer are used on all four pages, and the current page is underlined in the navbar.
6.The contact form is checked field by field when the user clicks away, and again on submit. Errors appear in red under the field. The browser's default popups are turned off with novalidate so the messages look the same everywhere.
7.Images have alt text and were compressed before adding them.

Project Structure:
task-1-company-website/
  index.html      - home page
  about.html      - about page
  services.html   - services page
  contact.html    - contact page with the form
  css/style.css   - styles shared by all pages
  js/script.js    - hamburger menu and form validation
  images/         - images used on the pages
  screenshots/    - screenshots used in this README
  README.md       - project details

How to Run:
1.Download or clone this repository.
2.Open index.html in any browser.

There is nothing to install and no build step. An internet connection is needed only to load the Font Awesome icons.

Screenshots:
1.Home Page (Mobile, Tablet, Desktop):
![Home mobile](screenshots/home-mobile.png)
![Home tablet](screenshots/home-tablet.png)
![Home desktop](screenshots/home-desktop.png)

2.About Page (Mobile, Tablet, Desktop):
![About mobile](screenshots/about-mobile.png)
![About tablet](screenshots/about-tablet.png)
![About desktop](screenshots/about-desktop.png)

3.Services Page (Mobile, Tablet, Desktop):
![Services mobile](screenshots/services-mobile.png)
![Services tablet](screenshots/services-tablet.png)
![Services desktop](screenshots/services-desktop.png)

4.Contact Page (Mobile, Tablet, Desktop):
![Contact mobile](screenshots/contact-mobile.png)
![Contact tablet](screenshots/contact-tablet.png)
![Contact desktop](screenshots/contact-desktop.png)

Things to know:
1.The contact form only works on the front end. There is no backend in this project, so a message is not delivered anywhere. A form service like Formspree could be connected later.
2.The company name, team members, address, phone number and email are sample content, because the business is made up.
3.I tested every page in Chrome DevTools at 375px (mobile), 768px (tablet) and 1440px (desktop).

Author
Ashlesha Katore