export interface DetectedItem {
	tag: string;
	colour: string;
	pattern: string;
	confidence: number;
}
export async function detectClothing(_imageSrc: string | File): Promise<DetectedItem[]> {
// Stub for TensorFlow.js/ML Kit
	return [{ tag: "shirt", colour: "#2A7AE2", pattern: "solid", confidence: 0.95 }];
}