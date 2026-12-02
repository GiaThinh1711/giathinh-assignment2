import Header from "./components/Header.jsx";
import TodoList from "./components/TodoList.jsx";
import Card from "./components/Card.jsx";
import Footer from "./components/Footer.jsx";

function App() {
  return (
    <>
      <Header
        title="Welcome to My Website!"
        message="Thanks for visiting my site."
      />
      <TodoList
        todos={[
          { id: 1, text: "Complete React assignment", completed: false },
          { id: 2, text: "Study for math test", completed: false },
          { id: 3, text: "Do laundry", completed: true },
        ]}
      />
      <Card
        title="Hanoi Skyline at Night"
        subtitle="Capital City of Vietnam"
        content="A panoramic night view of Hanoi's modern skyline, blending glowing high-rises with the vibrant energy of Vietnam's historic capital."
        image="https://upload.wikimedia.org/wikipedia/commons/3/37/Hanoi_skyline_at_night.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original"
      />
      <Footer message="Contact me at contact@mywebsite.com" />
    </>
  );
}

export default App;