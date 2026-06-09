const TrustFeatures = () => {
	return (
		<section className="py-12 border-y border-slate-100 bg-slate-50/50">
			<div className="max-w-7xl mx-auto px-6">
				<p className="text-center text-xs font-semibold text-slate-400 uppercase tracking-widest mb-8">
					Trusted by Modern Industry Leaders
				</p>
				<div className="flex items-center justify-center gap-12 flex-wrap">
					{["VOLTA", "STRATA", "QUANTUM", "EQUITY", "NEXUS"].map((name) => (
						<span
							key={name}
							className="text-lg font-bold text-slate-400 tracking-wider"
						>
							{name}
						</span>
					))}
				</div>
			</div>
		</section>
	);
};
export default TrustFeatures;
