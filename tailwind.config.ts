import type { Config } from "tailwindcss";
import { darkTheme, darkThemePlugin } from "./src/themes/dark";
export default {
	darkMode: ["class"],
	content: ["./pages/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./src/**/*.{ts,tsx}"],
	theme: {
		extend: {
			colors: {
			...darkTheme,
			border: "hsl(var(--border))",
			input: "hsl(var(--input))",
			ring: "hsl(var(--ring))",
			background: "hsl(var(--background))",
			foreground: "hsl(var(--foreground))",
			primary: { DEFAULT: "hsl(var(--primary))", foreground: "hsl(var(--primary-foreground))" },
			secondary: { DEFAULT: "hsl(var(--secondary))", foreground: "hsl(var(--secondary-foreground))" },
			card: { DEFAULT: "hsl(var(--card))", foreground: "hsl(var(--card-foreground))" },
			// ... (add other shadcn colors as needed)
			},
		},
	},
	plugins: [require("tailwindcss-animate"), darkThemePlugin],
} satisfies Config;