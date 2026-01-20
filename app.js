import React from "react";

const App = () => {
  return React.createElement(
    "div",
    null,
    React.createElement("h1", null, "Simple React SSR"),
    React.createElement("p", null, "This is rendered on the server")
  );
};

export default App;