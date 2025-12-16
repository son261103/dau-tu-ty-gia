import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import Link from "next/link"
import { PageHero } from "@/components/page-hero"

export default function InterestRatePage() {
  const interestRates = [
    {
      bank: "Vietcombank",
      rate1m: "2.0%",
      rate3m: "2.7%",
      rate6m: "3.0%",
      rate12m: "4.6%",
      rate24m: "4.7%",
      highlight: "4.7%",
    },
    {
      bank: "VietinBank",
      rate1m: "2.0%",
      rate3m: "2.7%",
      rate6m: "3.0%",
      rate12m: "4.7%",
      rate24m: "4.8%",
      highlight: "4.8%",
    },
    {
      bank: "BIDV",
      rate1m: "2.0%",
      rate3m: "2.7%",
      rate6m: "3.0%",
      rate12m: "4.7%",
      rate24m: "4.8%",
      highlight: "4.8%",
    },
    {
      bank: "Agribank",
      rate1m: "2.0%",
      rate3m: "2.7%",
      rate6m: "3.0%",
      rate12m: "4.7%",
      rate24m: "4.8%",
      highlight: "4.8%",
    },
    {
      bank: "Techcombank",
      rate1m: "3.0%",
      rate3m: "3.4%",
      rate6m: "3.8%",
      rate12m: "4.9%",
      rate24m: "5.0%",
      highlight: "5.0%",
    },
    {
      bank: "VPBank",
      rate1m: "3.2%",
      rate3m: "3.5%",
      rate6m: "4.0%",
      rate12m: "5.0%",
      rate24m: "5.2%",
      highlight: "5.2%",
    },
    {
      bank: "TPBank",
      rate1m: "3.1%",
      rate3m: "3.6%",
      rate6m: "4.1%",
      rate12m: "5.1%",
      rate24m: "5.3%",
      highlight: "5.3%",
    },
    {
      bank: "MSB",
      rate1m: "3.3%",
      rate3m: "3.7%",
      rate6m: "4.2%",
      rate12m: "5.2%",
      rate24m: "5.4%",
      highlight: "5.4%",
    },
    {
      bank: "SeABank",
      rate1m: "3.5%",
      rate3m: "3.9%",
      rate6m: "4.4%",
      rate12m: "5.3%",
      rate24m: "5.5%",
      highlight: "5.5%",
    },
    {
      bank: "VIB",
      rate1m: "3.0%",
      rate3m: "3.5%",
      rate6m: "4.0%",
      rate12m: "5.0%",
      rate24m: "5.1%",
      highlight: "5.1%",
    },
    { bank: "MB", rate1m: "2.8%", rate3m: "3.2%", rate6m: "3.7%", rate12m: "4.8%", rate24m: "4.9%", highlight: "4.9%" },
    {
      bank: "ACB",
      rate1m: "3.0%",
      rate3m: "3.4%",
      rate6m: "3.9%",
      rate12m: "4.9%",
      rate24m: "5.0%",
      highlight: "5.0%",
    },
  ]

  return (
    <div className="min-h-screen bg-background text-foreground">
      <PageHero
        title="Lãi Suất Ngân Hàng Hôm Nay"
        subtitle="So sánh lãi suất tiết kiệm mới nhất từ các ngân hàng lớn. Chọn kỳ hạn phù hợp để tối ưu lợi nhuận."
        breadcrumbs={[{ label: "Trang chủ", href: "/" }, { label: "Lãi suất" }]}
        meta="Cập nhật: 16/12/2025"
      />

      <main className="container mx-auto px-4 py-10 md:py-14">
        <div className="grid gap-8 lg:grid-cols-4">
          <div className="lg:col-span-3">
             <div className="rounded-2xl border border-gray-100 bg-white shadow-sm overflow-hidden">
              <div className="border-b border-gray-100 px-6 py-4 flex items-center justify-between bg-gray-50/50">
                <h2 className="font-bold text-gray-900">Bảng lãi suất tiết kiệm (%/năm)</h2>
                <span className="text-xs text-muted-foreground">Cập nhật: 16/12/2025</span>
              </div>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-white hover:bg-white border-gray-100">
                      <TableHead className="w-[180px] font-semibold text-gray-900">Ngân hàng</TableHead>
                      <TableHead className="text-right font-semibold text-gray-600">1 tháng</TableHead>
                      <TableHead className="text-right font-semibold text-gray-600">3 tháng</TableHead>
                      <TableHead className="text-right font-semibold text-gray-600">6 tháng</TableHead>
                      <TableHead className="text-right font-semibold text-gray-600">12 tháng</TableHead>
                      <TableHead className="text-right font-semibold text-gray-600">24 tháng</TableHead>
                      <TableHead className="text-right font-bold text-primary">Cao nhất</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {interestRates.map((rate, index) => (
                      <TableRow key={index} className="hover:bg-gray-50/50 border-gray-100 transition-colors">
                        <TableCell>
                          <span className="font-semibold text-gray-900 text-sm">{rate.bank}</span>
                        </TableCell>
                        <TableCell className="text-right font-mono text-sm text-gray-600">{rate.rate1m}</TableCell>
                        <TableCell className="text-right font-mono text-sm text-gray-600">{rate.rate3m}</TableCell>
                        <TableCell className="text-right font-mono text-sm text-gray-600">{rate.rate6m}</TableCell>
                        <TableCell className="text-right font-mono text-sm text-gray-600">{rate.rate12m}</TableCell>
                        <TableCell className="text-right font-mono text-sm text-gray-600">{rate.rate24m}</TableCell>
                        <TableCell className="text-right">
                          <span className="font-mono font-bold text-primary text-sm bg-primary/5 px-2 py-1 rounded">
                            {rate.highlight}
                          </span>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </div>
            
            <div className="mt-8 rounded-2xl bg-muted/30 p-6 md:p-8 border border-border">
              <h2 className="mb-4 text-lg font-bold">Lưu ý về lãi suất tiết kiệm</h2>
              <div className="space-y-3 text-sm leading-relaxed text-muted-foreground">
                <p>• Lãi suất trên là lãi suất tiết kiệm tại quầy dành cho khách hàng cá nhân gửi tiền bằng VND.</p>
                <p>• Lãi suất có thể thay đổi tùy theo chính sách của từng ngân hàng và thời điểm gửi tiền mà không cần báo trước.</p>
                <p>• Một số ngân hàng có thể áp dụng lãi suất ưu đãi cao hơn cho khách hàng gửi online (từ 0.1% - 0.3%) hoặc gửi số tiền lớn.</p>
                <p>• Để biết mức lãi suất chính xác nhất tại thời điểm gửi tiền, quý khách vui lòng liên hệ trực tiếp chi nhánh ngân hàng gần nhất.</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-1 space-y-6">
            <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
              <h3 className="font-bold mb-2">Công cụ tính lãi</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Tính toán nhanh số tiền lãi nhận được khi gửi tiết kiệm.
              </p>
              <Link
                href="/cong-cu/tinh-lai-suat"
                className="block w-full text-center rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors"
              >
                Tính lãi ngay
              </Link>
            </div>

            <div className="rounded-2xl border border-border bg-muted/30 p-6">
               <h3 className="font-bold mb-2">Mẹo gửi tiết kiệm</h3>
               <ul className="space-y-3 text-sm text-muted-foreground">
                 <li className="flex gap-2">
                   <span>✓</span>
                   Chọn kỳ hạn phù hợp nhu cầu vốn
                 </li>
                 <li className="flex gap-2">
                   <span>✓</span>
                   Gửi online thường lãi cao hơn
                 </li>
                 <li className="flex gap-2">
                   <span>✓</span>
                   Chia nhỏ sổ tiết kiệm
                 </li>
               </ul>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
