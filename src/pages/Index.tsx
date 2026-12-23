import { Card } from "@/components/ui/card";
import { useNavigate } from "react-router-dom";
import { Camera, Shirt } from "lucide-react";
const Index = () => {
	const navigate = useNavigate();
	return (
		<div className="min-h-screen bg-bg text-fg p-6 flex flex-col items-center">
			<h1 className="text-3xl font-bold mb-8">Wearly</h1>
			<div className="grid grid-cols-2 gap-4 w-full max-w-md">
				<Card onClick={() => navigate("/wardrobe")} className="p-5 cursor-pointer bg-card">
					<Shirt className="mb-2 text-primary" />
					<h3 className="font-semibold">Wardrobe</h3>
				</Card>
				<Card onClick={() => navigate("/try-on")} className="p-5 cursor-pointer bg-card">
					<Camera className="mb-2 text-accent" />
					<h3 className="font-semibold">Try‑On</h3>
				</Card>
			</div>
		</div>
	);
};
export default Index;