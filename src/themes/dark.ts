export const darkTheme = {
	background: "#0F0F1A",
	foreground: "#E5E5E5",
	primary: "#6366F1",
	primaryForeground: "#FFFFFF",
	secondary: "#A78BF5",
	secondaryForeground: "#FFFFFF",
	accent: "#F472B6",
	accentForeground: "#FFFFFF",
	muted: "#71717A",
	card: "#1E1E2a",
	border: "#3F3F4F",
};
export const darkThemePlugin = {
	theme: {
		extend: {
			colors: {
				bg: "var(--bg, #0F0F1A)",
				fg: "var(--fg, #E5E5E5)",
				primary: "var(--primary, #6366F1)",
				secondary: "var(--secondary, #A78BF5)",
				accent: "var(--accent, #F472B6)",
				card: "var(--card, #1E1E2a)",
				border: "var(--border, #3F3F4F)",
			},
		},
	},
};