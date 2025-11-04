import StepProgressBar from "./components/stepProgressBar";
import StepNavigation from "./components/stepNavigation";
import "./App.css";

function App() {
  return (
    <div className="container">
      <h2>Step Progress Bar</h2>
      <StepProgressBar />
      <StepNavigation />
    </div>
  );
}

export default App;
