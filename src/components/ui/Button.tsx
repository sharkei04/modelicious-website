import React from "react";

type ButtonVariant = "pink" | "olive" | "cream";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  children: React.ReactNode;
}

const VARIANT_CLASS: Record<ButtonVariant, string> = {
  pink: "btn-glossy-pink",
  olive: "btn-glossy-olive",
  cream: "btn-cream-pill",
};

export function Button({
  variant = "pink",
  className = "",
  children,
  ...props
}: ButtonProps) {
  return (
    <button className={`${VARIANT_CLASS[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
}
