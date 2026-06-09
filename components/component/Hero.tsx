import { BarChart3, Play } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";


const HeroSection = ()=> {
    return (
<section className="relative pt-20 pb-24 overflow-hidden">
                    <div className="max-w-7xl mx-auto px-6">
                        <div className="grid lg:grid-cols-2 gap-12 items-center">
                            <div>
                                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-semibold uppercase tracking-wider mb-6">
                                    <span className="w-1.5 h-1.5 bg-blue-600 rounded-full" />
                                    New v2.0 Available
                                </div>
                                <h1 className="text-5xl lg:text-6xl font-bold text-slate-900 leading-tight mb-6">
                                    Precision Billing
                                    <br />
                                    for Professionals.
                                </h1>
                                <p className="text-lg text-slate-600 mb-8 max-w-lg leading-relaxed">
                                    Streamline your invoicing process with LedgerFlow&apos;s
                                    architectural precision. Built for businesses, freelancers, and
                                    individuals.
                                </p>
                                <div className="flex items-center gap-4">
                                    <Link href="/signup">
                                        <Button className="bg-blue-900 hover:bg-blue-950 text-white h-12 px-6 rounded-lg font-medium">
                                            Get Started for Free
                                        </Button>
                                    </Link>
                                    <Button
                                        variant="outline"
                                        className="h-12 px-6 rounded-lg font-medium border-slate-300"
                                    >
                                        <Play className="w-4 h-4 mr-2" />
                                        Watch Demo
                                    </Button>
                                </div>
                            </div>
    
                            <div className="relative">
                                <div className="relative bg-slate-900 rounded-2xl shadow-2xl overflow-hidden border border-slate-800">
                                    <div className="p-6">
                                        <div className="flex items-center gap-2 mb-6">
                                            <div className="w-3 h-3 rounded-full bg-red-500" />
                                            <div className="w-3 h-3 rounded-full bg-yellow-500" />
                                            <div className="w-3 h-3 rounded-full bg-green-500" />
                                        </div>
                                        <div className="space-y-4">
                                            <div className="h-3 bg-slate-700 rounded w-3/4" />
                                            <div className="h-3 bg-slate-700 rounded w-1/2" />
                                            <div className="grid grid-cols-3 gap-4 mt-6">
                                                <div className="h-20 bg-slate-800 rounded-lg" />
                                                <div className="h-20 bg-slate-800 rounded-lg" />
                                                <div className="h-20 bg-slate-800 rounded-lg" />
                                            </div>
                                            <div className="h-32 bg-slate-800 rounded-lg mt-4" />
                                        </div>
                                    </div>
                                </div>
                                <div className="absolute -bottom-6 -left-6 bg-white rounded-xl shadow-xl p-4 border border-slate-100">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                                            <BarChart3 className="w-5 h-5 text-blue-700" />
                                        </div>
                                        <div>
                                            <p className="text-xs text-slate-500 font-medium uppercase">
                                                Revenue This Week
                                            </p>
                                            <p className="text-lg font-bold text-slate-900">
                                                $12,480.00
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
    
    )
    
}
export default HeroSection;