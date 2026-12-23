import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { Shirt, PaperBag, Sparkles } from "lucide-react";
const WardrobePage = () => {
	const navigate = useNavigate();
	return (
		<div className="min-h-screen bg-bg text-fg p-6">
			<h1 className="text-3xl font-bold mb-6">Wardrobe</h1>
			<div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
				<Card className="p-4 bg-card">
					<Shirt className="mb-2 text-primary h-12 w-12" />
					<h3 className="font-semibold">Tops</h3>
					<p className="text-muted text-sm">12 items</p>
				</Card>
				<Card className="p-4 bg-card">
					<PaperBag className="mb-2 text-secondary h-12 w-12" />
					<h3 className="font-semibold">Bottoms</h3>
					<p className="text-muted text-sm">8 items</p>
				</Card>
				<Card className="p-4 bg-card">
					<Sparkles className="mb-2 text-accent h-12 w-12" />
					<h3 className="font-semibold">Accessories</h3>
					<p className="text-muted text-sm">5 items</p>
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
export default WardrobePage;