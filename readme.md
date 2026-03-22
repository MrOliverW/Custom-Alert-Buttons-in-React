React app which features a toolbar component that houses multiple AlertButton components and utilizes props and event handlers.

ran this to get started
"npm create vite@latest alert-button-toolbar -- --template react"

ran
"npm install" in the project directory via a cd

started the dev server using
"npm run dev"

created foler "components" in the project "src" folder.
created file AlertButton.jsx in the components folder

created file Toolbar.jsx which acts as the parent container.

The button tag and the alert logic only needed to be writted once.

By using {children},we are able to pass more than just text. Including an <img> or an <i> icon tag inside the AlertButton tags in the Toolbar, and it would render perfectly.

Imported the Toolbar component into the app.jsx

didn't create  a components folder in the src folder because I have less than 5 components