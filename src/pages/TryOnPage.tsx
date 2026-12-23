import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Camera, Sparkles } from "lucide-react";
import { useNavigate } from "react-router-dom";
const TryOnPage = () => {
	const navigate = useNavigate();
	return (
		<div className="min-h-screen bg-bg text-fg p-6">
			<h1 className="text-3xl font-bold mb-6">Try-On</h1>
			<div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
				<Card className="p-4 bg-card">
					<Camera className="mb-2 text-accent h-12 w-12" />
					<h3 className="font-semibold">Upload Image</h3>
					<p className="text-muted text-sm">Select a photo to try on garments</p>
				</Card>
				<Card className="p-4 bg-card">
					<Sparkles className="mb-2 text-primary h-12 w-12" />
					<h3 className="font-semibold">AI Analysis</h3>
					<p className="text-muted text-sm">Detect clothing items and patterns</p>
				</Card>
				<Card className="p-4 bg-card">
					<Camera className="mb-2 text-secondary h-12 w-12" />
					<h3 className="font-semibold">Virtual Try-On</h3>
					<p className="text-muted text-sm">See garments on your image</p>
				</Card>
			</div>
			<div className="mt-8">
				<Button onClick={() => navigate("/")} className="mt-4">
					← Back to Home
				</Button>
			</div>
		</div>
	);
};
export default TryOnPage;