interface StepProgressProps {
  steps: string[];
  current: number;
}

const StepProgress = ({ steps, current }: StepProgressProps) => {
  return (
    <div className="flex items-center gap-1 w-full mt-6">
      {steps.map((step, i) => (
        <div key={step} className="flex-1 flex flex-col items-center gap-1.5">
          <div
            className={`h-1.5 w-full rounded-full transition-colors duration-300 ${
              i <= current ? "bg-primary" : "bg-border"
            }`}
          />
          <span
            className={`text-[10px] font-medium transition-colors ${
              i <= current ? "text-foreground" : "text-muted-foreground"
            }`}
          >
            {step}
          </span>
        </div>
      ))}
    </div>
  );
};

export default StepProgress;
