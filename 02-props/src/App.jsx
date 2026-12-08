import React from "react";
import Card from "./Components/Card";

const App = () => {
  return (
    <div className="parent">
      <Card
        user="Sam"
        age={20}
        img="https://images.unsplash.com/photo-1796398524108-76190e9f2f6a?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
      />
      <Card
        user="Rakesh"
        age={24}
        img="https://images.unsplash.com/photo-1796580748971-6f1fdd0dc08a?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
      />
    </div>
  );
};

export default App;
