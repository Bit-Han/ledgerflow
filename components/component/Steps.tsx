


const Steps = () => {   
    return (
        			<section className="py-24 bg-slate-50">
				<div className="max-w-7xl mx-auto px-6">
					<div className="text-center mb-16">
						<h2 className="text-3xl font-bold text-slate-900 mb-4">
							Three steps to seamless billing
						</h2>
						<p className="text-slate-600">Get started in minutes, not hours.</p>
					</div>

					<div className="grid md:grid-cols-3 gap-12">
						{[
							{
								step: "01",
								title: "Connect your brand",
								desc: "Upload your logo, set your colors, and define your payment terms once.",
							},
							{
								step: "02",
								title: "Draft and Send",
								desc: "Add line items with one-click presets and send via secure link or PDF.",
							},
							{
								step: "03",
								title: "Get Paid Fast",
								desc: "Enable integrated payments so your clients can pay directly from the invoice.",
							},
						].map((item) => (
							<div key={item.step} className="relative">
								<span className="text-5xl font-bold text-slate-200 absolute -top-8 left-0">
									{item.step}
								</span>
								<div className="pt-8">
									<h3 className="text-lg font-semibold text-slate-900 mb-3">
										{item.title}
									</h3>
									<p className="text-slate-600 text-sm leading-relaxed">
										{item.desc}
									</p>
								</div>
							</div>
						))}
					</div>
				</div>
			</section>
    )
}

export default Steps;