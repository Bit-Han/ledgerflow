import Link from "next/link";
import { Button } from "@/components/ui/button";

const Cta = () => {
    return (
        <section className="py-24">
				<div className="max-w-7xl mx-auto px-6">
					<div className="bg-blue-900 rounded-3xl p-16 text-center">
						<h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
							Ready to streamline your billing?
						</h2>
						<p className="text-blue-200 mb-8 max-w-xl mx-auto">
							Join over 10,000 professionals who use LedgerFlow to reclaim their
							time and get paid faster.
						</p>
						<div className="flex items-center justify-center gap-4">
							<Link href="/signup">
								<Button className="bg-white text-blue-900 hover:bg-blue-50 h-12 px-8 rounded-lg font-medium">
									Get Started for Free
								</Button>
							</Link>
							<Button
								variant="outline"
								className="bg-transparent border-blue-400 text-white hover:bg-blue-800 h-12 px-8 rounded-lg font-medium"
							>
								Talk to an Expert
							</Button>
						</div>
					</div>
				</div>
			</section>
    )
}
export default Cta;