import "./App.css";
import NavBar from "./components/NavBar";
import AppRoute from "./routes/AppRoute";

function App() {
  return (
    <div className="flex min-h-screen">
      <div className="h-[100vh] bg-gray-100">
        <NavBar />
      </div>
      <div className="flex-1 bg-gray-[#F9FAFB] p-6">
        <AppRoute />
      </div>
    </div>
  );
}

export default App;
