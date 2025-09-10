const root = ReactDOM.createRoot(document.getElementById("rootReact"));
const headingElement = React.createElement(
  "h1",
  {id: "heading"},
  "Hello Santhosh Reddy This is React"
);
root.render(headingElement);

console.log(headingElement)