// Shared field styling for the auth forms, kept out of AuthShell.jsx so that
// file only exports a component (React Fast Refresh requires this).

export const authInputClass =
  "w-full outline-none transition-colors focus:border-[#1B2A57]";

export const authInputStyle = {
  border: "1px solid #D8DCE4",
  borderRadius: "8px",
  padding: "12px 14px",
  fontFamily: "Roboto",
  fontSize: "15px",
  color: "#010D14",
};

export const authLabelStyle = {
  display: "block",
  color: "#010D14",
  fontFamily: "Roboto",
  fontSize: "13px",
  fontWeight: 600,
  marginBottom: "6px",
};

export const authButtonClass =
  "w-full font-bold uppercase transition-all duration-300 hover:bg-[#010D14] hover:text-white disabled:opacity-60";

export const authButtonStyle = {
  color: "#010D14",
  backgroundColor: "#FFB703",
  fontFamily: "Roboto",
  fontSize: "16px",
  borderRadius: "8px",
  padding: "14px 0",
};
