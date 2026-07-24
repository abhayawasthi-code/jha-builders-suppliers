import { Link } from "react-router-dom";

/**
 * The one button used across the site.
 *
 * variant — primary (gold CTA) · dark (navy) · outline (on dark surfaces)
 *           subtle (quiet grey) · danger (destructive) · whatsapp
 * size    — sm · md · lg
 * as      — "button" (default) · "link" (react-router) · "a" (external / tel / mailto)
 *
 * Every variant carries its own focus ring colour so the keyboard focus stays
 * visible on both light and dark backgrounds.
 */

const SIZES = {
  sm: { padding: "11px 22px", fontSize: "13px" },
  md: { padding: "14px 30px", fontSize: "15px" },
  lg: { padding: "16px 36px", fontSize: "16px" },
};

const VARIANTS = {
  primary: {
    style: { backgroundColor: "#FFB703", color: "#16224A" },
    className: "hover:bg-[#010D14] hover:text-white focus-visible:outline-[#16224A]",
  },
  dark: {
    style: { backgroundColor: "#16224A", color: "#FFFFFF" },
    className: "hover:bg-[#FFB703] hover:text-[#010D14] focus-visible:outline-[#FFB703]",
  },
  outline: {
    style: { backgroundColor: "transparent", color: "#FFFFFF", boxShadow: "inset 0 0 0 2px #FFB703" },
    className: "hover:bg-[#FFB703] hover:text-[#010D14] focus-visible:outline-[#FFFFFF]",
  },
  subtle: {
    style: { backgroundColor: "#E8EAEE", color: "#16224A" },
    className: "hover:bg-[#D7DBE3] focus-visible:outline-[#16224A]",
  },
  danger: {
    style: { backgroundColor: "#B42318", color: "#FFFFFF" },
    className: "hover:bg-[#912018] focus-visible:outline-[#010D14]",
  },
  whatsapp: {
    style: { backgroundColor: "#25D366", color: "#FFFFFF" },
    className: "hover:bg-[#1EB558] focus-visible:outline-[#010D14]",
  },
};

const BASE =
  "inline-flex items-center justify-center gap-2 rounded-md font-bold uppercase tracking-wide " +
  "transition-all duration-300 ease-out hover:-translate-y-0.5 hover:shadow-lg " +
  "active:translate-y-0 focus-visible:outline focus-visible:outline-2 " +
  "focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-60 " +
  "disabled:hover:translate-y-0 disabled:hover:shadow-none " +
  "motion-reduce:transform-none motion-reduce:transition-colors";

export default function Button({
  variant = "primary",
  size = "md",
  as = "button",
  to,
  href,
  fullWidth = false,
  className = "",
  style = {},
  children,
  ...rest
}) {
  const v = VARIANTS[variant] || VARIANTS.primary;
  const s = SIZES[size] || SIZES.md;

  const classes = `${BASE} ${v.className} ${fullWidth ? "w-full" : ""} ${className}`;
  const styles = {
    fontFamily: "Roboto",
    lineHeight: 1.2,
    ...s,
    ...v.style,
    ...style,
  };

  if (as === "link") {
    return (
      <Link to={to} className={classes} style={styles} {...rest}>
        {children}
      </Link>
    );
  }

  if (as === "a") {
    return (
      <a href={href} className={classes} style={styles} {...rest}>
        {children}
      </a>
    );
  }

  return (
    <button className={classes} style={styles} {...rest}>
      {children}
    </button>
  );
}
