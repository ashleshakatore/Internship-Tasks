Task 3: CSS Challenge

A set of three small CSS exercises: a Flexbox card row, a Grid gallery and a simple animation component. Built with plain HTML and CSS only, no frameworks or libraries.

Live demo: https://ashleshakatore.github.io/Internship-Tasks/week-1/task-3-css-challenge/

What's Inside
1. Flexbox Layout

Three "Why Choose Us" cards placed in a row on desktop. On screens smaller than 700px the cards stack vertically. I used display: flex, justify-content, align-items, gap and flex: 1 so the cards share the width equally. Each card lifts slightly on hover.

2. Grid Layout

A plant collection gallery with 6 items (image + name). It uses grid-template-columns: repeat(3, 1fr) on desktop, 2 columns on tablet and 1 column on mobile. All cards have the same styling and equal spacing.

3. Animation

Two simple animations:

A "Shop Now" button that moves up a little and changes color on hover (transition and transform)
A loading spinner made with @keyframes and rotate

Screenshots:
Flexbox - Desktop View:
![alt text](<Screenshots/flexbox dekstop.png>)


Flexbox - Mobile View:
![alt text](<Screenshots/flexbox mobile.png>)


Grid Gallery Result:
![alt text](Screenshots/grid.png)


Animation(Button hover and spinner):
![alt text](Screenshots/animation.png)





Project Structure

Task 3/
  index.html    - main page with all three sections
  style.css     - basic styles for the page
  flexbox.css   - flexbox cards
  grid.css      - grid gallery
  animation.css - button hover and spinner
  images/       - plant photos for the gallery
  screenshots/  - screenshots used in this README
  README.md     

How to Run:
1.Download or clone this repository.
2.Open index.html in any browser.

No installation is needed.

Best Practices Followed:
1.Separate CSS file for each challenge
2.Class names based on purpose (card-row, gallery-item, shop-btn)
3.No absolute positioning used for layout
4.Tested on desktop, tablet and mobile widths using browser developer tools

What I Learned:
1.Flexbox is good for laying items out in one direction (a row or a column), while Grid is better when I need rows and columns together.
2.Media queries let me change flex-direction and the number of grid columns at different screen sizes.
3.object-fit: cover keeps images the same size inside the grid without stretching them.
4.Small, slow animations look better than big ones.


Author
Ashlesha Katore