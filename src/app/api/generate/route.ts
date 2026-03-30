import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

export async function POST(req: NextRequest) {
  try {
    const openai = new OpenAI({
      baseURL: "https://api.deepseek.com/v1",
      apiKey: process.env.OPENAI_API_KEY,
    });
    const { invoiceAmount, paymentTerms, invoiceDate, dueDate, earlyPaymentDiscount, vendorName, vendorRating, industryAverage, cashFlowPosition, workingCapitalNeeds, strategy } = await req.json();

    const prompt = `You are an expert accounts payable strategist and payment terms optimizer. Generate a comprehensive payment terms calculator and Net-30 (or Net-60/Net-90) optimization analysis.

**Invoice Details:**
- Invoice Amount: $${invoiceAmount ? Number(invoiceAmount).toLocaleString() : "N/A"}
- Payment Terms: ${paymentTerms || "Net 30"}
- Invoice Date: ${invoiceDate || "N/A"}
- Due Date: ${dueDate || "N/A"}
${earlyPaymentDiscount ? `Early Payment Discount Available: ${earlyPaymentDiscount}` : ""}
- Vendor: ${vendorName || "N/A"}
- Vendor Rating / Reliability: ${vendorRating || "Standard"}

**Context:**
- Industry Average Payment Terms: ${industryAverage || "Net 30"}
- Current Cash Flow Position: ${cashFlowPosition || "Stable"}
- Working Capital Needs: ${workingCapitalNeeds || "Moderate"}
- Optimization Strategy: ${strategy || "Balance cash retention with vendor relationships"}

Generate a comprehensive payment terms analysis including:
1. **Payment Terms Breakdown** - exact payment schedule (Net-30/45/60/90 details)
2. **Early Payment Analysis** - cost of early payment vs. benefit (discount value calculation)
3. **Discount Decision Matrix** - should you pay early? (ROI of paying early vs. holding cash)
4. **Cash Flow Impact** - how each option affects your working capital
5. **Vendor Relationship Impact** - how payment timing affects vendor relationship
6. **Cash Flow Timing Table** - recommended payment dates for maximum cash benefit
7. **AP Calendar** - optimal payment scheduling across multiple invoices
8. **Working Capital Optimization** - strategies like supply chain financing or dynamic discounting
9. **Vendor Classification** - which vendors deserve priority payment vs. standard terms
10. **Cost of Capital Comparison** - cost of early payment vs. cost of short-term borrowing
11. **Final Recommendation** - specific payment date recommendation with rationale

Calculate the annualized cost of not taking early payment discounts. Format as clean markdown with tables.`;

    const completion = await openai.chat.completions.create({
      model: "deepseek-chat",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.7,
      max_tokens: 2500,
    });

    return NextResponse.json({ output: completion.choices[0].message.content });
  } catch (error: unknown) {
    console.error("Error:", error);
    return NextResponse.json({ error: "Generation failed" }, { status: 500 });
  }
}
