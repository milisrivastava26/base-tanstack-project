import React from "react";
import classNames from "classnames";

type CustomButtonProps = {
  label: string;
  onClick?: () => void;
  variant?: "primary" | "outline";
  isDisabled?: boolean;
  isLoading?: boolean;
  icon?: React.ReactNode;
  isFullWidth?: boolean;
};

const CustomButton: React.FC<CustomButtonProps> = ({ label, onClick, variant = "primary", isDisabled = false, isLoading = false, icon, isFullWidth }) => {
  const isButtonDisabled = isDisabled || isLoading;

  const baseStyles = `h-7 px-5 py-5 rounded-full transition-colors inline-flex items-center justify-center gap-2`;
  const variantStyles = classNames({
    "bg-[#6750A4] border border-[#6750A4] text-white hover:bg-[#6750A4]": variant === "primary" && !isButtonDisabled,
    "bg-[#6750A4] text-white": variant === "primary" && isButtonDisabled,
    "border border-[#6750A4] text-[#6750A4] hover:border-purple-800 hover:text-purple-800 bg-transparent": variant === "outline" && !isButtonDisabled,
    "border border-purple-500 text-purple-500 bg-transparent": variant === "outline" && isButtonDisabled,
    "w-full": isFullWidth,
  });

  return (
    <button
      disabled={isButtonDisabled}
      onClick={onClick}
      className={classNames(baseStyles, variantStyles, {
        "cursor-not-allowed": isButtonDisabled,
        "cursor-pointer": !isButtonDisabled,
        "opacity-50": isButtonDisabled,
      })}
    >
      {icon && <span className="text-lg">{icon}</span>}
      {isLoading ? <p className="text-xs">Loading...</p> : label}
    </button>
  );
};

export default CustomButton;
