export type StorageMode = "local" | "icloud" | "google-drive";
export interface AppSettings {
	storageMode: StorageMode;
	wardrobeSuggestions: boolean;
	theme: "system" | "dark" | "light";
}
export const defaultSettings: AppSettings = {
	storageMode: "local",
	wardrobeSuggestions: true,
	theme: "system",
};
export const settingsReducer = (state: AppSettings = defaultSettings, partial: Partial<AppSettings>) => ({ ...state, ...partial } as AppSettings);