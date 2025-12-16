import { PageHero } from "@/components/page-hero"

export default function TyGiaTechcombankPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <PageHero
        title="Tỷ Giá Ngân Hàng Techcombank"
        subtitle="Theo dõi tỷ giá ngoại tệ tại Techcombank, cập nhật trong ngày."
        breadcrumbs={[
          { label: "Trang chủ", href: "/" },
          { label: "Tỷ giá ngân hàng", href: "/ty-gia" },
          { label: "Techcombank" },
        ]}
        meta="Cập nhật: 16/12/2025"
      />

      <main className="container mx-auto px-4 py-10 md:py-14">
        <div className="rounded-2xl border border-border bg-card shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-muted/30">
                  <th className="px-4 py-3 text-left font-semibold">Ngoại tệ</th>
                  <th className="px-4 py-3 text-right font-semibold">Mua vào</th>
                  <th className="px-4 py-3 text-right font-semibold">Bán ra</th>
                  <th className="px-4 py-3 text-right font-semibold">Chênh lệch</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                <tr className="hover:bg-muted/30 transition-colors">
                  <td className="px-4 py-3 font-medium">USD</td>
                  <td className="px-4 py-3 text-right font-medium font-mono">26.085,00</td>
                  <td className="px-4 py-3 text-right font-medium font-mono text-green-up">26.395,00</td>
                  <td className="px-4 py-3 text-right font-mono text-muted-foreground">310,00</td>
                </tr>
                <tr className="hover:bg-muted/30 transition-colors">
                  <td className="px-4 py-3 font-medium">EUR</td>
                  <td className="px-4 py-3 text-right font-medium font-mono">30.135,20</td>
                  <td className="px-4 py-3 text-right font-medium font-mono text-green-up">31.724,15</td>
                  <td className="px-4 py-3 text-right font-mono text-muted-foreground">1.588,95</td>
                </tr>
                <tr className="hover:bg-muted/30 transition-colors">
                  <td className="px-4 py-3 font-medium">GBP</td>
                  <td className="px-4 py-3 text-right font-medium font-mono">34.285,50</td>
                  <td className="px-4 py-3 text-right font-medium font-mono text-green-up">35.741,20</td>
                  <td className="px-4 py-3 text-right font-mono text-muted-foreground">1.455,70</td>
                </tr>
                <tr className="hover:bg-muted/30 transition-colors">
                  <td className="px-4 py-3 font-medium">JPY (100)</td>
                  <td className="px-4 py-3 text-right font-medium font-mono">163,85</td>
                  <td className="px-4 py-3 text-right font-medium font-mono text-green-up">174,25</td>
                  <td className="px-4 py-3 text-right font-mono text-muted-foreground">10,40</td>
                </tr>
                <tr className="hover:bg-muted/30 transition-colors">
                  <td className="px-4 py-3 font-medium">AUD</td>
                  <td className="px-4 py-3 text-right font-medium font-mono">16.485,00</td>
                  <td className="px-4 py-3 text-right font-medium font-mono text-green-up">17.315,00</td>
                  <td className="px-4 py-3 text-right font-mono text-muted-foreground">830,00</td>
                </tr>
                <tr className="hover:bg-muted/30 transition-colors">
                  <td className="px-4 py-3 font-medium">CAD</td>
                  <td className="px-4 py-3 text-right font-medium font-mono">18.250,00</td>
                  <td className="px-4 py-3 text-right font-medium font-mono text-green-up">19.180,00</td>
                  <td className="px-4 py-3 text-right font-mono text-muted-foreground">930,00</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-8 rounded-2xl border border-border bg-primary/5 p-6">
          <h2 className="text-xl font-bold mb-3">Về Ngân hàng Techcombank</h2>
          <p className="text-muted-foreground mb-2">
            Ngân hàng TMCP Kỹ Thương Việt Nam (Techcombank) là một trong những ngân hàng thương mại cổ phần hàng đầu tại
            Việt Nam.
          </p>
          <p className="text-muted-foreground">
            Tỷ giá Techcombank được cập nhật theo thời gian thực và áp dụng cho các giao dịch ngoại tệ.
          </p>
        </div>
      </main>
    </div>
  )
}
