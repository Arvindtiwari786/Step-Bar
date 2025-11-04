import { useDispatch, useSelector } from "react-redux";
import { nextStep, prevStep } from "../redux/stepSlice";

const StepNavigation = () => {
  const dispatch = useDispatch();
  const { currentStep } = useSelector((state) => state.step);

  // Map steps to fixed percentages
  const stepPercentages = [0,30, 60, 90]; 
  const progress = stepPercentages[currentStep] || 0;

  return (
    <div>
      <div className="progress-container" style={{ marginBottom: "10px" }}>
        <div
          className="progress-bar"
          style={{
            width: `${progress}%`,
            height: "20px",
            backgroundColor: "green",
            transition: "width 0.3s",
          }}
        ></div>
      </div>
      <p>Progress: {progress}%</p>

      <div className="buttons">
        <button
          onClick={() => dispatch(prevStep())}
          disabled={currentStep === 0}
        >
          (--
        </button>
        <button
          onClick={() => dispatch(nextStep())}
          disabled={currentStep === stepPercentages.length - 1}
        >
          --)
        </button>
      </div>
    </div>
  );
};

export default StepNavigation;
