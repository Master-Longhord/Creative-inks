import { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import Link from "next/link";

type ButtonVariant = "primary" | "secondary" | "inverted";

interface BaseProps {
  children: ReactNode;
  variant?: ButtonVariant;
  className?: string;
}

const getVariantClasses = (variant: ButtonVariant) => {
  if (variant === "secondary") {
    return "border border-black bg-transparent text-black hover:bg-black/5 focus-visible:ring-black";
  }
  if (variant === "inverted") {
    return "bg-white text-black hover:bg-beige-soft hover:text-black focus-visible:ring-white focus-visible:ring-offset-black";
  }
  // primary
  return "bg-black text-white hover:bg-accent hover:text-white focus-visible:ring-black";
};

const getBaseClasses = () => "inline-flex items-center justify-center rounded-full px-[24px] py-[14px] text-sm font-medium transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#F5F1EB]";

type ButtonAsButtonProps = BaseProps & ButtonHTMLAttributes<HTMLButtonElement> & { href?: never };
type ButtonAsLinkProps = BaseProps & AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

type ButtonProps = ButtonAsButtonProps | ButtonAsLinkProps;

export function Button({ children, variant = "primary", className = "", ...props }: ButtonProps) {
  const classes = `${getBaseClasses()} ${getVariantClasses(variant)} ${className}`;

  if (props.href) {
    const { href, ...rest } = props as ButtonAsLinkProps;
    return (
      <Link href={href} className={classes} {...rest}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} {...(props as ButtonAsButtonProps)}>
      {children}
    </button>
  );
}
