
import Nav from "./components/Nav";
import Mainroutes from "./routes/Mainroutes";
import "./App.css";

const App = () => {
  return (
    <div className="p-5 w-screen h-screen bg-gray-800 text-white">
      <Nav />
      <Mainroutes />
    </div>
  );
};

export default App;
