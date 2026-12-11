Portfolio Website:

My personal portfolio, built as Task 1. It is a small multi-page site made with  HTML and CSS.

Live site:[ https://ashleshakatore.github.io/REPO-NAME/task-1-portfolio/](https://ashleshakatore.github.io/Internship-Tasks/week-1/task-1-portfolio/)

Why I built it:
The task was to build a portfolio that presents a web developer clearly, with a good structure and a clean look. I wanted to show that I can build a responsive, readable site using only the basics, so I kept the tools simple and spent the time on layout, spacing and consistency.

What's on the site:
1.Home: intro with my photo, a short skills overview and three featured projects
2.About: a short profile, career interests, education and my research paper
3.Skills: my technologies grouped by area, with a line about where I used each one
4.Projects: my three projects with the technologies used
5.Resume: my resume as a page, plus a button to download the PDF
6.Contact: email, GitHub and LinkedIn links, and a contact form

Tools used:
HTML5, using semantic tags like header, nav, main, section, article and footer
CSS3, with CSS variables for the colours and fonts, Flexbox and Grid for layout, and media queries for smaller screens
Git and GitHub
VS Code with the Live Server extension

How it's built:
1.One stylesheet (style.css) shared by every page. Colours and fonts are set once as variables at the top, so the theme can be changed in one place.
2.Reusable classes like .card, .btn and .tags instead of inline styles.
3.Dark theme with a teal accent colour.
4.The layout switches to a single column below 800px.
5.Links and buttons all have hover and keyboard focus styles, images have alt text, and there is a "skip to content" link at the top of each page.
6.The GitHub and LinkedIn icons in the footer are inline SVG, so no icon library is needed.

Project Structure:
task-3-css-challenge/
  index.html      - main page with all sections
  style.css       - basic styles for the page
  contact.html.   - contact form
  about.html      - about information
  resume.html     - resume to view or download
  skills.html     - skils page  
  assets/image/   - image for the profile
  screenshots/    - screenshots used in this README
  README.md       - project details

Running it locally
Clone the repository:
git clone https://github.com/ashleshakatore/REPO-NAME.git
Open the task-1-portfolio folder.
Open index.html in your browser. If you use VS Code, right-click it and choose "Open with Live Server".

There is nothing to install and no build step.

Screenshots:
1.Home Page(Desktop View):
![alt text](screenshots/Home.dekstop.png)

2.Home Page(Mobile View):
![alt text](screenshots/Home.mobile.png)

3.Projects Page:
![alt text](screenshots/Project.png)

4.Skills Page:
![alt text](screenshots/Skills.png)

5.Resume Page:
![alt text](screenshots/Resume.png)

6.About Page:
![alt text](screenshots/About.png)

7.Contact Page:
![alt text](screenshots/Contact.png)


Things to know:
1.The contact form only exists on the front end. There is no backend in this project, so a message is not delivered anywhere. A form service like Formspree could be connected later.
2.I did not use JavaScript. I chose to focus on getting the HTML and CSS right first. A light and dark mode toggle and a project filter are things I would add next.


Author
Ashlesha Katore
