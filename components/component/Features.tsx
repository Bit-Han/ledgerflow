import { ArrowRight, BarChart3, FileText, Users } from "lucide-react";
import Link from "next/link";



const Features = () => {
  return (
    <section id="features" className="py-24">
                    <div className="max-w-7xl mx-auto px-6">
                        <div className="flex items-end justify-between mb-12">
                            <div>
                                <h2 className="text-3xl font-bold text-slate-900 mb-4">
                                    Built for precision. Designed for ease.
                                </h2>
                                <p className="text-slate-600 max-w-xl">
                                    We removed the complexity of invoicing, leaving you with a
                                    clean, powerful interface that works as hard as you do.
                                </p>
                            </div>
                            <Link
                                href="#"
                                className="hidden md:flex items-center gap-2 text-sm font-medium text-blue-700 hover:text-blue-800 transition-colors"
                            >
                                Explore all features <ArrowRight className="w-4 h-4" />
                            </Link>
                        </div>
    
                        <div className="grid md:grid-cols-3 gap-8">
                            <div className="bg-white rounded-2xl p-8 border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                                <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center mb-6">
                                    <FileText className="w-6 h-6 text-blue-700" />
                                </div>
                                <h3 className="text-lg font-semibold text-slate-900 mb-3">
                                    Real-time Invoice Builder
                                </h3>
                                <p className="text-slate-600 text-sm leading-relaxed">
                                    See your invoice come to life as you type. Our architectural
                                    preview ensures your branding looks perfect every time.
                                </p>
                            </div>
                            <div className="bg-white rounded-2xl p-8 border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                                <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center mb-6">
                                    <Users className="w-6 h-6 text-blue-700" />
                                </div>
                                <h3 className="text-lg font-semibold text-slate-900 mb-3">
                                    Client Management
                                </h3>
                                <p className="text-slate-600 text-sm leading-relaxed">
                                    Keep your client profiles organized. Automated reminders and
                                    history tracking keep your relationships professional.
                                </p>
                            </div>
                            <div className="bg-white rounded-2xl p-8 border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                                <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center mb-6">
                                    <BarChart3 className="w-6 h-6 text-blue-700" />
                                </div>
                                <h3 className="text-lg font-semibold text-slate-900 mb-3">
                                    Financial Analytics
                                </h3>
                                <p className="text-slate-600 text-sm leading-relaxed">
                                    Visualize your growth with editorial-grade reporting. Monitor
                                    cash flow, overdue accounts, and seasonal trends instantly.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>
    
        )
    }
    export default Features