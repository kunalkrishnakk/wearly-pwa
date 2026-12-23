export interface WarpOptions {
	width: number;
	height: number;
	fabricMode: "solid" | "texture";
}
export async function warpGarment(garmentImg: HTMLImageElement, options: WarpOptions): Promise<HTMLCanvasElement> {
	const canvas = document.createElement("canvas");
	canvas.width = options.width;
	canvas.height = options.height;
	const ctx = canvas.getContext("2d")!;
	ctx.drawImage(garmentImg, 0, 0, options.width, options.height);
	return canvas;
}