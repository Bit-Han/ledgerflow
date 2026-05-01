// lib/pdf.ts
import { PDFDocument, rgb, StandardFonts } from "pdf-lib";
import { Invoice } from "./types/types";

const fmt = (n: number) =>
	new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(
		n,
	);

export async function generateInvoicePDF(
	invoice: Invoice,
): Promise<Uint8Array> {
	const pdfDoc = await PDFDocument.create();
	const page = pdfDoc.addPage([595, 842]); // A4
	const { width, height } = page.getSize();

	const fontBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
	const fontReg = await pdfDoc.embedFont(StandardFonts.Helvetica);

	const navy = rgb(0.06, 0.17, 0.37);
	const black = rgb(0.1, 0.1, 0.1);
	const gray = rgb(0.5, 0.5, 0.5);
	const lightGray = rgb(0.93, 0.93, 0.93);
	const white = rgb(1, 1, 1);

	// Header background
	page.drawRectangle({
		x: 0,
		y: height - 120,
		width,
		height: 120,
		color: navy,
	});

	// Business name
	page.drawText(invoice.business_name || "LedgerFlow", {
		x: 48,
		y: height - 52,
		size: 24,
		font: fontBold,
		color: white,
	});

	if (invoice.business_address) {
		page.drawText(invoice.business_address, {
			x: 48,
			y: height - 72,
			size: 9,
			font: fontReg,
			color: rgb(0.7, 0.8, 0.9),
		});
	}

	// INVOICE label
	page.drawText("INVOICE", {
		x: width - 160,
		y: height - 52,
		size: 22,
		font: fontBold,
		color: white,
	});

	page.drawText(invoice.invoice_number, {
		x: width - 160,
		y: height - 72,
		size: 10,
		font: fontReg,
		color: rgb(0.7, 0.8, 0.9),
	});

	// Bill to section
	let y = height - 160;
	page.drawText("BILLED TO", {
		x: 48,
		y,
		size: 8,
		font: fontBold,
		color: gray,
	});
	y -= 18;
	page.drawText(invoice.client_name || "Client Name", {
		x: 48,
		y,
		size: 12,
		font: fontBold,
		color: black,
	});
	y -= 16;
	if (invoice.client_email) {
		page.drawText(invoice.client_email, {
			x: 48,
			y,
			size: 9,
			font: fontReg,
			color: gray,
		});
		y -= 14;
	}
	if (invoice.client_address) {
		const lines = invoice.client_address.split("\n");
		for (const line of lines) {
			page.drawText(line, { x: 48, y, size: 9, font: fontReg, color: gray });
			y -= 13;
		}
	}

	// Details column
	const detailX = width - 200;
	let dy = height - 160;
	page.drawText("DETAILS", {
		x: detailX,
		y: dy,
		size: 8,
		font: fontBold,
		color: gray,
	});
	dy -= 18;
	page.drawText("Issue Date:", {
		x: detailX,
		y: dy,
		size: 9,
		font: fontBold,
		color: black,
	});
	page.drawText(invoice.issue_date, {
		x: detailX + 75,
		y: dy,
		size: 9,
		font: fontReg,
		color: black,
	});
	dy -= 14;
	if (invoice.due_date) {
		page.drawText("Due Date:", {
			x: detailX,
			y: dy,
			size: 9,
			font: fontBold,
			color: black,
		});
		page.drawText(invoice.due_date, {
			x: detailX + 75,
			y: dy,
			size: 9,
			font: fontReg,
			color: black,
		});
		dy -= 14;
	}
	page.drawText("Status:", {
		x: detailX,
		y: dy,
		size: 9,
		font: fontBold,
		color: black,
	});
	page.drawText(invoice.status.toUpperCase(), {
		x: detailX + 75,
		y: dy,
		size: 9,
		font: fontReg,
		color: black,
	});

	// Line items table header
	const tableTop = Math.min(y, dy) - 32;
	page.drawRectangle({
		x: 48,
		y: tableTop,
		width: width - 96,
		height: 28,
		color: navy,
	});

	const cols = { desc: 48, qty: 330, rate: 400, total: 500 };
	page.drawText("DESCRIPTION", {
		x: cols.desc + 8,
		y: tableTop + 9,
		size: 8,
		font: fontBold,
		color: white,
	});
	page.drawText("QTY", {
		x: cols.qty,
		y: tableTop + 9,
		size: 8,
		font: fontBold,
		color: white,
	});
	page.drawText("RATE", {
		x: cols.rate,
		y: tableTop + 9,
		size: 8,
		font: fontBold,
		color: white,
	});
	page.drawText("TOTAL", {
		x: cols.total,
		y: tableTop + 9,
		size: 8,
		font: fontBold,
		color: white,
	});

	// Line items rows
	let rowY = tableTop - 4;
	const items = invoice.line_items || [];
	items.forEach((item, i) => {
		rowY -= 28;
		if (i % 2 === 1) {
			page.drawRectangle({
				x: 48,
				y: rowY - 4,
				width: width - 96,
				height: 28,
				color: lightGray,
			});
		}
		page.drawText(item.description || "", {
			x: cols.desc + 8,
			y: rowY + 8,
			size: 9,
			font: fontReg,
			color: black,
			maxWidth: 270,
		});
		page.drawText(String(item.qty), {
			x: cols.qty,
			y: rowY + 8,
			size: 9,
			font: fontReg,
			color: black,
		});
		page.drawText(fmt(item.rate), {
			x: cols.rate,
			y: rowY + 8,
			size: 9,
			font: fontReg,
			color: black,
		});
		page.drawText(fmt(item.amount), {
			x: cols.total,
			y: rowY + 8,
			size: 9,
			font: fontBold,
			color: black,
		});
	});

	// Totals section
	const totalsY = rowY - 50;
	const lineWidth = width - 96;

	// Subtotal
	page.drawText("Subtotal", {
		x: cols.rate - 10,
		y: totalsY,
		size: 9,
		font: fontReg,
		color: gray,
	});
	page.drawText(fmt(invoice.subtotal), {
		x: cols.total,
		y: totalsY,
		size: 9,
		font: fontReg,
		color: black,
	});

	// Tax
	page.drawText(`Tax (${invoice.tax_rate}%)`, {
		x: cols.rate - 10,
		y: totalsY - 18,
		size: 9,
		font: fontReg,
		color: gray,
	});
	page.drawText(fmt(invoice.tax_amount), {
		x: cols.total,
		y: totalsY - 18,
		size: 9,
		font: fontReg,
		color: black,
	});

	// Divider
	page.drawLine({
		start: { x: cols.rate - 10, y: totalsY - 30 },
		end: { x: width - 48, y: totalsY - 30 },
		thickness: 1,
		color: lightGray,
	});

	// Amount Due
	page.drawText("Amount Due", {
		x: cols.rate - 10,
		y: totalsY - 50,
		size: 12,
		font: fontBold,
		color: navy,
	});
	page.drawText(fmt(invoice.total), {
		x: cols.total - 10,
		y: totalsY - 50,
		size: 14,
		font: fontBold,
		color: navy,
	});

	// Notes
	if (invoice.notes) {
		const notesY = totalsY - 90;
		page.drawText("NOTES & TERMS", {
			x: 48,
			y: notesY,
			size: 8,
			font: fontBold,
			color: gray,
		});
		page.drawText(invoice.notes, {
			x: 48,
			y: notesY - 16,
			size: 9,
			font: fontReg,
			color: black,
			maxWidth: 300,
		});
	}

	// Footer
	page.drawLine({
		start: { x: 48, y: 50 },
		end: { x: width - 48, y: 50 },
		thickness: 1,
		color: lightGray,
	});
	page.drawText("Generated by LedgerFlow", {
		x: 48,
		y: 34,
		size: 8,
		font: fontReg,
		color: gray,
	});
	page.drawText(invoice.invoice_number, {
		x: width - 160,
		y: 34,
		size: 8,
		font: fontReg,
		color: gray,
	});

	return pdfDoc.save();
}
