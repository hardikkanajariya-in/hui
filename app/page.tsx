import { Navbar } from "@/components/platform/navbar";
import { Footer } from "@/components/platform/footer";
import { FloatingShapes } from "@/components/platform/floating-shapes";
import PlatformHomePage from "./(platform)/page";

export default function HomePage() {
	return (
		<div className="flex flex-col min-h-screen">
			<FloatingShapes count={4} blur={100} speed={25} />
			<Navbar />
			<main id="main-content" className="flex-1 pt-16">
				<PlatformHomePage />
			</main>
			<Footer />
		</div>
	);
}

