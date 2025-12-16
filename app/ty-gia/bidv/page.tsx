import { PageHero } from "@/components/page-hero"

export default function TyGiaBIDVPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <PageHero
        title="Tỷ Giá Ngân Hàng BIDV"
        subtitle="Theo dõi tỷ giá ngoại tệ tại BIDV, cập nhật trong ngày."
        breadcrumbs={[{ label: "Trang chủ", href: "/" }, { label: "Tỷ giá ngân hàng", href: "/ty-gia" }, { label: "BIDV" }]}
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
                  <td className="px-4 py-3 font-medium flex items-center gap-2">
                    <span className="text-lg">🇺🇸</span>
                    <span>USD</span>
                  </td>
                  <td className="px-4 py-3 text-right font-medium font-mono">26.070,00</td>
                  <td className="px-4 py-3 text-right font-medium font-mono text-green-up">26.380,00</td>
                  <td className="px-4 py-3 text-right font-mono text-muted-foreground">310,00</td>
                </tr>
                <tr className="hover:bg-muted/30 transition-colors">
                  <td className="px-4 py-3 font-medium flex items-center gap-2">
                    <span className="text-lg">🇪🇺</span>
                    <span>EUR</span>
                  </td>
                  <td className="px-4 py-3 text-right font-medium font-mono">30.120,30</td>
                  <td className="px-4 py-3 text-right font-medium font-mono text-green-up">31.709,26</td>
                  <td className="px-4 py-3 text-right font-mono text-muted-foreground">1.588,96</td>
                </tr>
                <tr className="hover:bg-muted/30 transition-colors">
                  <td className="px-4 py-3 font-medium flex items-center gap-2">
                    <span className="text-lg">🇬🇧</span>
                    <span>GBP</span>
                  </td>
                  <td className="px-4 py-3 text-right font-medium font-mono">34.270,69</td>
                  <td className="px-4 py-3 text-right font-medium font-mono text-green-up">35.726,27</td>
                  <td className="px-4 py-3 text-right font-mono text-muted-foreground">1.455,58</td>
                </tr>
                <tr className="hover:bg-muted/30 transition-colors">
                  <td className="px-4 py-3 font-medium flex items-center gap-2">
                    <span className="text-lg">🇯🇵</span>
                    <span>JPY (100)</span>
                  </td>
                  <td className="px-4 py-3 text-right font-medium font-mono">16.310,00</td>
                  <td className="px-4 py-3 text-right font-medium font-mono text-green-up">17.351,00</td>
                  <td className="px-4 py-3 text-right font-mono text-muted-foreground">1.041,00</td>
                </tr>
                <tr className="hover:bg-muted/30 transition-colors">
                  <td className="px-4 py-3 font-medium flex items-center gap-2">
                    <span className="text-lg">🇦🇺</span>
                    <span>AUD</span>
                  </td>
                  <td className="px-4 py-3 text-right font-medium font-mono">16.470,00</td>
                  <td className="px-4 py-3 text-right font-medium font-mono text-green-up">17.300,00</td>
                  <td className="px-4 py-3 text-right font-mono text-muted-foreground">830,00</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-8 rounded-2xl border border-border bg-primary/5 p-6">
          <h2 className="text-xl font-bold mb-3">Về Ngân hàng BIDV</h2>
          <p className="text-muted-foreground mb-2">
            Ngân hàng TMCP Đầu tư và Phát triển Việt Nam (BIDV) là một trong bốn ngân hàng thương mại nhà nước lớn nhất
            Việt Nam.
          </p>
          <p className="text-muted-foreground">
            Tỷ giá BIDV được cập nhật hàng ngày và áp dụng cho các giao dịch chuyển tiền, ngoại hối.
          </p>
        </div>
      </main>
    </div>
  )
}
