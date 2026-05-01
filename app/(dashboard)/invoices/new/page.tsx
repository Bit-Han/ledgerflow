"use client"
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { redirect } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/modules/supabase/client";
import { Filter, Download, Eye, Printer, Send, Plus, Loader2, ChevronDown, Trash2 } from "lucide-react";
import { formatCurrency, formatDate, statusConfig } from "@/lib/utils";





// ✅ Move supabase outside component so it's not recreated on every render
const supabase = createClient();

interface LineItem {
    id: string;
    description: string;
    quantity: number;
    rate: number;
}

export default function NewInvoicePage() {
    const router = useRouter();

    const [clients, setClients] = useState<Client[]>([]);
    const [profile, setProfile] = useState<Profile | null>(null);
    const [loading, setLoading] = useState(true); // ✅ true from the start
    const [saving, setSaving] = useState(false);

    const today = new Date().toISOString().split("T")[0];
    const due = new Date(Date.now() + 15 * 86400000).toISOString().split("T")[0];

    const [selectedClientId, setSelectedClientId] = useState("");
    const [invoiceNumber, setInvoiceNumber] = useState("");
    const [issueDate, setIssueDate] = useState(today);
    const [dueDate, setDueDate] = useState(due);
    const [taxRate, setTaxRate] = useState(0);
    const [notes, setNotes] = useState(
        "Payment is due within 15 days. Thank you for your business!",
    );
    const [items, setItems] = useState<LineItem[]>([
        { id: "1", description: "", quantity: 1, rate: 0 },
    ]);

    useEffect(() => {
        async function load() {
            const {
                data: { user },
            } = await supabase.auth.getUser();

            if (!user) {
                router.push("/auth/login");
                return;
            }

            const [
                { data: profileData },
                { data: clientsData },
                { data: invoicesCount },
            ] = await Promise.all([
                supabase.from("profiles").select("*").eq("id", user.id).single(),
                supabase
                    .from("clients")
                    .select("*")
                    .eq("user_id", user.id)
                    .order("name"),
                supabase.from("invoices").select("id").eq("user_id", user.id),
            ]);

            setProfile(profileData);
            setClients(clientsData ?? []);

            const count = invoicesCount?.length ?? 0;
            setInvoiceNumber(
                `INV-${new Date().getFullYear()}-${String(count + 1).padStart(4, "0")}`,
            );

            setLoading(false); // ✅ only set false after all data is ready
        }

        load();
    }, []); // ✅ safe because supabase is now a stable module-level reference

    const selectedClient = clients.find((c) => c.id === selectedClientId) ?? null;

    function addItem() {
        setItems([
            ...items,
            { id: Date.now().toString(), description: "", quantity: 1, rate: 0 },
        ]);
    }

    function removeItem(id: string) {
        if (items.length === 1) return;
        setItems(items.filter((i) => i.id !== id));
    }

    function updateItem(
        id: string,
        field: keyof LineItem,
        value: string | number,
    ) {
        setItems(items.map((i) => (i.id === id ? { ...i, [field]: value } : i)));
    }

    const subtotal = items.reduce((sum, i) => sum + i.quantity * i.rate, 0);
    const taxAmount = (subtotal * taxRate) / 100;
    const total = subtotal + taxAmount;

    async function handleSave(status: "draft" | "sent") {
        setSaving(true);

        const {
            data: { user },
        } = await supabase.auth.getUser();

        // ✅ Reset saving and redirect if no user
        if (!user) {
            setSaving(false);
            router.push("/auth/login");
            return;
        }

        const { data: invoice, error } = await supabase
            .from("invoices")
            .insert({
                user_id: user.id,
                client_id: selectedClientId || null,
                invoice_number: invoiceNumber,
                status,
                issue_date: issueDate,
                due_date: dueDate,
                subtotal,
                tax_rate: taxRate,
                tax_amount: taxAmount,
                total,
                notes,
            })
            .select()
            .single();

        if (error) {
            setSaving(false);
            alert(error.message);
            return;
        }

        if (items.some((i) => i.description)) {
            await supabase.from("invoice_items").insert(
                items
                    .filter((i) => i.description)
                    .map((i) => ({
                        invoice_id: invoice.id,
                        description: i.description,
                        quantity: i.quantity,
                        rate: i.rate,
                        amount: i.quantity * i.rate,
                    })),
            );
        }

        router.push("/dashboard/invoices");
    }

    if (loading) {
        return (
            <div className="flex items-center justify-center h-64">
                <Loader2 size={24} className="animate-spin text-slate-400" />
            </div>
        );
    }

    return (
        <div className="flex h-full">
            {/* ── Left: Form ── */}
            <div className="flex-1 overflow-y-auto p-8 border-r border-slate-200">
                <div className="max-w-xl">
                    <h1 className="font-sora text-2xl font-bold text-navy mb-1">
                        New Invoice
                    </h1>
                    <p className="text-slate-500 text-sm mb-8">
                        Draft your next payment request with precision.
                    </p>

                    {/* Business Details + Invoice Meta */}
                    <div className="grid grid-cols-2 gap-4 mb-6">
                        <div className="bg-white rounded-xl border border-slate-200 p-4">
                            <div className="flex items-center justify-between mb-3">
                                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                                    Business Details
                                </p>
                                <button className="text-xs text-blue-600 font-semibold hover:underline">
                                    Edit Default
                                </button>
                            </div>
                            <div className="space-y-3">
                                <div>
                                    <label className="form-label">Company Name</label>
                                    <input
                                        type="text"
                                        className="form-input"
                                        defaultValue={profile?.company_name ?? ""}
                                        placeholder="Your Company"
                                    />
                                </div>
                                <div>
                                    <label className="form-label">Tax ID / VAT</label>
                                    <input
                                        type="text"
                                        className="form-input"
                                        defaultValue={profile?.tax_id ?? ""}
                                        placeholder="Optional"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Invoice Meta */}
                        <div className="bg-white rounded-xl border border-slate-200 p-4">
                            <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
                                Invoice Meta
                            </p>
                            <div className="space-y-3">
                                <div className="grid grid-cols-2 gap-2">
                                    <div>
                                        <label className="form-label">Invoice #</label>
                                        <input
                                            type="text"
                                            className="form-input"
                                            value={invoiceNumber}
                                            onChange={(e) => setInvoiceNumber(e.target.value)}
                                        />
                                    </div>
                                    <div>
                                        <label className="form-label">Issue Date</label>
                                        <input
                                            type="date"
                                            className="form-input"
                                            value={issueDate}
                                            onChange={(e) => setIssueDate(e.target.value)}
                                        />
                                    </div>
                                </div>
                                <div>
                                    <label className="form-label">Client Selection</label>
                                    <div className="relative">
                                        <select
                                            className="form-input appearance-none pr-8"
                                            value={selectedClientId}
                                            onChange={(e) => setSelectedClientId(e.target.value)}
                                        >
                                            <option value="">Select a client...</option>
                                            {clients.map((c) => (
                                                <option key={c.id} value={c.id}>
                                                    {c.company || c.name}
                                                </option>
                                            ))}
                                        </select>
                                        <ChevronDown
                                            size={14}
                                            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Line Items */}
                    <div className="bg-white rounded-xl border border-slate-200 p-4 mb-4">
                        <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-4">
                            Line Items
                        </p>
                        <div className="grid grid-cols-[1fr_60px_90px_100px_32px] gap-2 mb-2">
                            {["Description", "Qty", "Rate", "Amount", ""].map((h) => (
                                <p
                                    key={h}
                                    className="text-[10px] font-semibold uppercase tracking-wider text-slate-400"
                                >
                                    {h}
                                </p>
                            ))}
                        </div>

                        <div className="space-y-2">
                            {items.map((item) => (
                                <div
                                    key={item.id}
                                    className="grid grid-cols-[1fr_60px_90px_100px_32px] gap-2 items-center"
                                >
                                    <input
                                        type="text"
                                        className="form-input text-xs"
                                        placeholder="Description..."
                                        value={item.description}
                                        onChange={(e) =>
                                            updateItem(item.id, "description", e.target.value)
                                        }
                                    />
                                    <input
                                        type="number"
                                        className="form-input text-xs"
                                        min="1"
                                        value={item.quantity}
                                        onChange={(e) =>
                                            updateItem(
                                                item.id,
                                                "quantity",
                                                parseFloat(e.target.value) || 0,
                                            )
                                        }
                                    />
                                    <div className="relative">
                                        <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400 text-xs">
                                            $
                                        </span>
                                        <input
                                            type="number"
                                            className="form-input text-xs pl-5"
                                            placeholder="0.00"
                                            value={item.rate || ""}
                                            onChange={(e) =>
                                                updateItem(
                                                    item.id,
                                                    "rate",
                                                    parseFloat(e.target.value) || 0,
                                                )
                                            }
                                        />
                                    </div>
                                    <p className="text-sm font-semibold text-blue-600 pl-1">
                                        {formatCurrency(item.quantity * item.rate)}
                                    </p>
                                    <button
                                        onClick={() => removeItem(item.id)}
                                        disabled={items.length === 1}
                                        className="w-7 h-7 flex items-center justify-center rounded-md text-slate-300 hover:text-red-400 hover:bg-red-50 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                                    >
                                        <Trash2 size={13} />
                                    </button>
                                </div>
                            ))}
                        </div>

                        <button
                            onClick={addItem}
                            className="flex items-center gap-1.5 mt-4 text-sm text-blue-600 font-semibold hover:text-blue-700 transition-colors"
                        >
                            <Plus size={15} />
                            Add New Line Item
                        </button>
                    </div>

                    {/* Notes & Terms */}
                    <div className="bg-white rounded-xl border border-slate-200 p-4">
                        <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
                            Notes & Terms
                        </p>
                        <textarea
                            className="form-input resize-none"
                            rows={3}
                            value={notes}
                            onChange={(e) => setNotes(e.target.value)}
                            placeholder="Payment terms, thank you note..."
                        />
                        <div className="flex items-center gap-3 mt-3">
                            <label className="form-label !mb-0 whitespace-nowrap">
                                Tax Rate (%)
                            </label>
                            <input
                                type="number"
                                className="form-input max-w-[80px]" // ✅ fixed
                                min="0"
                                max="100"
                                value={taxRate}
                                onChange={(e) => setTaxRate(parseFloat(e.target.value) || 0)}
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* ── Right: Live Preview ── */}
            <div className="w-[440px] shrink-0 flex flex-col bg-slate-50">
                {" "}
                {/* ✅ fixed */}
                <div className="px-6 pt-6 flex items-center justify-between mb-4">
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                        Live Preview
                    </p>
                    <div className="flex items-center gap-2">
                        <button className="w-8 h-8 flex items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-500 hover:bg-slate-50 transition-colors">
                            <Download size={14} />
                        </button>
                        <button className="w-8 h-8 flex items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-500 hover:bg-slate-50 transition-colors">
                            <Printer size={14} />
                        </button>
                    </div>
                </div>
                {/* Invoice Preview Card */}
                <div className="mx-6 flex-1 overflow-y-auto">
                    <div className="bg-white rounded-xl border border-slate-200 shadow-card-md p-6 min-h-[500px]">
                        {" "}
                        {/* ✅ fixed */}
                        {/* Invoice header */}
                        <div className="flex items-start justify-between mb-6">
                            <div className="flex items-center gap-2">
                                <div className="w-8 h-8 rounded-lg bg-navy flex items-center justify-center">
                                    <span className="text-white text-xs font-bold font-sora">
                                        L
                                    </span>
                                </div>
                                <div>
                                    <p className="font-sora font-bold text-navy text-sm">
                                        LedgerFlow
                                    </p>
                                    {profile?.company_name && (
                                        <p className="text-xs text-slate-400">
                                            {profile.company_name}
                                        </p>
                                    )}
                                </div>
                            </div>
                            <div className="text-right">
                                <p className="font-sora font-extrabold text-navy text-lg tracking-wide">
                                    INVOICE
                                </p>
                                <p className="text-xs text-slate-400">{invoiceNumber}</p>
                            </div>
                        </div>
                        {/* Billed to + Details */}
                        <div className="grid grid-cols-2 gap-4 mb-6 pb-4 border-b border-slate-100">
                            <div>
                                <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 mb-1">
                                    Billed To
                                </p>
                                {selectedClient ? (
                                    <>
                                        <p className="text-sm font-bold text-navy">
                                            {selectedClient.company || selectedClient.name}
                                        </p>
                                        <p className="text-xs text-slate-500">
                                            {selectedClient.address || selectedClient.email}
                                        </p>
                                    </>
                                ) : (
                                    <p className="text-xs text-slate-400 italic">
                                        Select a client...
                                    </p>
                                )}
                            </div>
                            <div className="text-right">
                                <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 mb-1">
                                    Details
                                </p>
                                <p className="text-xs text-slate-500">
                                    Issue Date: {issueDate}
                                </p>
                                <p className="text-xs text-slate-500">Due Date: {dueDate}</p>
                            </div>
                        </div>
                        {/* Line items preview */}
                        <div className="mb-6">
                            <div className="grid grid-cols-[1fr_70px_70px] gap-2 mb-2">
                                {["Item", "Price", "Total"].map((h) => (
                                    <p
                                        key={h}
                                        className={`text-[10px] font-semibold uppercase tracking-wider text-slate-400 ${
                                            h !== "Item" ? "text-right" : ""
                                        }`}
                                    >
                                        {h}
                                    </p>
                                ))}
                            </div>
                            <div className="space-y-2">
                                {items
                                    .filter((i) => i.description)
                                    .map((item) => (
                                        <div
                                            key={item.id}
                                            className="grid grid-cols-[1fr_70px_70px] gap-2"
                                        >
                                            <p className="text-xs text-slate-700 truncate">
                                                {item.description}
                                            </p>
                                            <p className="text-xs text-slate-500 text-right">
                                                {formatCurrency(item.rate)}
                                            </p>
                                            <p className="text-xs font-semibold text-navy text-right">
                                                {formatCurrency(item.quantity * item.rate)}
                                            </p>
                                        </div>
                                    ))}
                                {items.every((i) => !i.description) && (
                                    <p className="text-xs text-slate-300 italic text-center py-4">
                                        Line items will appear here...
                                    </p>
                                )}
                            </div>
                        </div>
                        {/* Totals */}
                        <div className="border-t border-slate-100 pt-3 space-y-1.5">
                            <div className="flex justify-between">
                                <span className="text-xs text-slate-500">Subtotal</span>
                                <span className="text-xs font-semibold">
                                    {formatCurrency(subtotal)}
                                </span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-xs text-slate-500">Tax ({taxRate}%)</span>
                                <span className="text-xs font-semibold">
                                    {formatCurrency(taxAmount)}
                                </span>
                            </div>
                            <div className="flex justify-between pt-2 border-t border-slate-200">
                                <span className="text-sm font-bold text-navy">Amount Due</span>
                                <span className="text-sm font-bold text-navy">
                                    {formatCurrency(total)}
                                </span>
                            </div>
                        </div>
                        {/* Notes preview */}
                        {notes && (
                            <div className="mt-4 pt-4 border-t border-slate-100">
                                <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 mb-1">
                                    Notes
                                </p>
                                <p className="text-xs text-slate-500 leading-relaxed">
                                    {notes}
                                </p>
                            </div>
                        )}
                    </div>
                </div>
                {/* Action Buttons */}
                <div className="px-6 py-4 flex gap-3 border-t border-slate-200 bg-white">
                    <button
                        onClick={() => handleSave("draft")}
                        disabled={saving}
                        className="btn-secondary flex-1 justify-center disabled:opacity-60"
                    >
                        {saving ? <Loader2 size={14} className="animate-spin" /> : null}
                        Save Draft
                    </button>
                    <button
                        onClick={() => handleSave("sent")}
                        disabled={saving}
                        className="btn-primary flex-1 justify-center disabled:opacity-60"
                    >
                        {saving ? <Loader2 size={14} className="animate-spin" /> : null}
                        Send Invoice
                    </button>
                </div>
            </div>
        </div>
    );
}