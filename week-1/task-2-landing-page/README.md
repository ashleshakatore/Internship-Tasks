Leaf & Root Nursery: Landing Page
A responsive landing page for a small plant nursery and garden care business, built as Task 2. It uses plain HTML and CSS.

Live site: https://ashleshakatore.github.io/REPO-NAME/task-2-landing-page/

Leaf & Root Nursery is a made-up business. The address, phone number and figures on the page are placeholders.

Why a plant nursery

I wanted a business that is easy to understand at a glance, with services that fit naturally into cards, and a calm look that works well with plenty of whitespace. A nursery also gave me a clear colour palette to build the brand around: greens, cream and one warm accent.

Page sections
1.Navigation bar: brand name, links to each section, and a "Book a Visit" button
2.Hero: headline, short supporting text, two buttons and an image
3.Services: six cards (indoor plants, garden setup, plant care visits, pots and soil, workshops, plant rescue)
4.About: a short statement about the nursery and three key numbers
5.Contact: business details and a contact form
6.Footer: brand, quick links and copyright

The order follows the idea of leading with the main message, then the services, then trust, and ending on the action.

Design choices
1.Colours: deep green for headings and the brand, cream and sand backgrounds, and a dark terracotta for buttons. The terracotta is dark enough for white text to stay readable.
2.Type scale: Georgia for headings, with 54px, 36px and 20px for the three heading levels on desktop, and the system font at 16px for body text. Headings shrink to 36px and 28px on mobile.
3.Consistency: all colours and fonts are CSS variables at the top of style.css. Buttons and cards share the same 10px corner radius, and sections use the same vertical spacing.
4.Icons: the leaf icon is a small inline SVG that is defined once and reused in every card.


Responsive behaviour
1.Below 768px, two-column layouts become one column, headings and section spacing get smaller, and the menu links wrap onto several lines with larger tap areas.
2.The header is sticky on desktop. On mobile it scrolls away with the page, because three rows of menu would cover too much of a small screen.
3.The service cards use CSS Grid with auto-fit, so they move from three columns to two to one without extra rules.
4.Buttons are at least 44px tall, and form fields are at least 48px tall with a 16px font, so they are comfortable to tap.
5.Images scale with their container and keep their proportions.

Contact form:
The form has name, email, phone (optional) and message fields. It uses HTML validation only:

1.required on name, email and message
2.type="email" for the email check
3.a pattern on the phone field for a 10-digit Indian mobile number
4.minlength on name and message

There is no backend, so a valid submission does not send the message anywhere.

Tools used:
HTML5 with semantic elements
CSS3 with variables, Flexbox, Grid and media queries
Git and GitHub
VS Code with Live Server

Sreenshots:
1.Home Page
![alt text](screenshots/Home.png)

2.Service Page
![alt text](screenshots/services.png)

3.About Page
![alt text](screenshots/about.png)

4.Contact Page
![alt text](screenshots/contact.png)


File structure:
index.html: the whole page, with all the sections
style.css: all the styling, including the mobile rules at the bottom
assets/images: the hero image
screenshots: the screenshots shown in this README


Running it locally
1.Clone the repository:
git clone https://github.com/ashleshakatore/REPO-NAME.git
2.Open the task-2-landing-page folder.
3.Open index.html in a browser, or right-click it in VS Code and choose "Open with Live Server".

There is nothing to install.


Author
Ashlesha Katore