import { useSelector } from "react-redux";

const StepProgressBar = () => {
  const { currentStep, steps } = useSelector((state) => state.step);

  return (
    <div className="progressbar">
      {steps.map((label, index) => (
        <div className="step" key={index}>
          <div
            className={`circle ${index <= currentStep ? "active" : ""}`}
          >
            {index <= currentStep ? "#" : ""}
          </div>
          <span className="label">{label}</span>
          {index !== steps.length - 1 && (
            <div
              className={`line ${index < currentStep ? "active" : ""}`}
            ></div>
          )}
        </div>
      ))}
    </div>
  );
};

export default StepProgressBar;
