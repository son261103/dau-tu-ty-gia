import { PageHero } from "@/components/page-hero"

export default function TyGiaAgribankPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <PageHero
        title="Tỷ Giá Ngân Hàng Agribank"
        subtitle="Theo dõi tỷ giá ngoại tệ tại Agribank, cập nhật trong ngày."
        breadcrumbs={[
          { label: "Trang chủ", href: "/" },
          { label: "Tỷ giá ngân hàng", href: "/ty-gia" },
          { label: "Agribank" },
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
                  <td className="px-4 py-3 text-right font-medium font-mono">26.070,00</td>
                  <td className="px-4 py-3 text-right font-medium font-mono text-green-up">26.380,00</td>
                  <td className="px-4 py-3 text-right font-mono text-muted-foreground">310,00</td>
                </tr>
                <tr className="hover:bg-muted/30 transition-colors">
                  <td className="px-4 py-3 font-medium">EUR</td>
                  <td className="px-4 py-3 text-right font-medium font-mono">30.120,00</td>
                  <td className="px-4 py-3 text-right font-medium font-mono text-green-up">31.710,00</td>
                  <td className="px-4 py-3 text-right font-mono text-muted-foreground">1.590,00</td>
                </tr>
                <tr className="hover:bg-muted/30 transition-colors">
                  <td className="px-4 py-3 font-medium">GBP</td>
                  <td className="px-4 py-3 text-right font-medium font-mono">34.280,00</td>
                  <td className="px-4 py-3 text-right font-medium font-mono text-green-up">35.730,00</td>
                  <td className="px-4 py-3 text-right font-mono text-muted-foreground">1.450,00</td>
                </tr>
                <tr className="hover:bg-muted/30 transition-colors">
                  <td className="px-4 py-3 font-medium">JPY (100)</td>
                  <td className="px-4 py-3 text-right font-medium font-mono">164,00</td>
                  <td className="px-4 py-3 text-right font-medium font-mono text-green-up">174,50</td>
                  <td className="px-4 py-3 text-right font-mono text-muted-foreground">10,50</td>
                </tr>
                <tr className="hover:bg-muted/30 transition-colors">
                  <td className="px-4 py-3 font-medium">AUD</td>
                  <td className="px-4 py-3 text-right font-medium font-mono">16.480,00</td>
                  <td className="px-4 py-3 text-right font-medium font-mono text-green-up">17.300,00</td>
                  <td className="px-4 py-3 text-right font-mono text-muted-foreground">820,00</td>
                </tr>
                <tr className="hover:bg-muted/30 transition-colors">
                  <td className="px-4 py-3 font-medium">CHF</td>
                  <td className="px-4 py-3 text-right font-medium font-mono">29.300,00</td>
                  <td className="px-4 py-3 text-right font-medium font-mono text-green-up">30.770,00</td>
                  <td className="px-4 py-3 text-right font-mono text-muted-foreground">1.470,00</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-8 rounded-2xl border border-border bg-primary/5 p-6">
          <h2 className="text-xl font-bold mb-3">Về Ngân hàng Agribank</h2>
          <p className="text-muted-foreground mb-2">
            Ngân hàng Nông nghiệp và Phát triển Nông thôn Việt Nam (Agribank) là ngân hàng thương mại nhà nước lớn nhất
            Việt Nam.
          </p>
          <p className="text-muted-foreground">
            Tỷ giá Agribank được cập nhật liên tục và áp dụng cho các giao dịch ngoại tệ tại quầy.
          </p>
        </div>
      </main>
    </div>
  )
}
