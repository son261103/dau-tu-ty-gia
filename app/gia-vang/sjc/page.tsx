import Link from "next/link"
import { ChevronRight } from "lucide-react"

export default function GiaVangSJCPage() {
  return (
    <div className="min-h-screen bg-white text-gray-900">
      <div className="bg-white py-8 md:py-12">
        <div className="container mx-auto px-4 text-center max-w-4xl">
          <div className="mb-4 flex items-center justify-center gap-2 text-sm text-muted-foreground">
            <Link href="/" className="hover:text-primary transition-colors">
              Trang chủ
            </Link>
            <ChevronRight className="h-3 w-3" />
            <Link href="/gia-vang" className="hover:text-primary transition-colors">
              Giá vàng
            </Link>
            <ChevronRight className="h-3 w-3" />
            <span className="text-gray-900 font-medium">SJC</span>
          </div>
          <h1 className="mb-4 text-3xl md:text-5xl font-bold tracking-tight text-gray-900 text-balance">
            Giá Vàng SJC Hôm Nay
          </h1>
          <div className="flex items-center justify-center gap-2 text-sm text-gray-500">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
            Cập nhật lúc <span className="font-medium text-gray-700">09:40:22</span> ngày 16/12/2025
          </div>
        </div>
      </div>

      <main className="container mx-auto px-4 py-8 md:py-12 max-w-4xl">
        <div className="rounded-2xl border border-gray-100 bg-white p-6 md:p-8 shadow-sm mb-8">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-100">
                  <th className="px-4 py-4 text-left font-semibold text-gray-600">Khu vực</th>
                  <th className="px-4 py-4 text-left font-semibold text-gray-600">Hệ thống</th>
                  <th className="px-4 py-4 text-right font-semibold text-gray-600">Mua vào</th>
                  <th className="px-4 py-4 text-right font-semibold text-gray-600">Bán ra</th>
                  <th className="px-4 py-4 text-right font-semibold text-gray-600">Chênh lệch</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                <tr className="hover:bg-gray-50/50 transition-colors">
                  <td className="px-4 py-4 font-medium">TP.Hồ Chí Minh</td>
                  <td className="px-4 py-4">
                    <span className="inline-flex items-center rounded-md bg-amber-50 px-2 py-1 text-xs font-medium text-amber-700 ring-1 ring-inset ring-amber-600/20">
                      SJC
                    </span>
                  </td>
                  <td className="px-4 py-4 text-right font-mono font-medium text-gray-700">15.420.000</td>
                  <td className="px-4 py-4 text-right font-mono font-bold text-gray-900">15.620.000</td>
                  <td className="px-4 py-4 text-right font-mono text-sm text-muted-foreground">200.000</td>
                </tr>
                <tr className="hover:bg-gray-50/50 transition-colors">
                  <td className="px-4 py-4 font-medium">Hà Nội</td>
                  <td className="px-4 py-4">
                    <span className="inline-flex items-center rounded-md bg-amber-50 px-2 py-1 text-xs font-medium text-amber-700 ring-1 ring-inset ring-amber-600/20">
                      SJC
                    </span>
                  </td>
                  <td className="px-4 py-4 text-right font-mono font-medium text-gray-700">15.420.000</td>
                  <td className="px-4 py-4 text-right font-mono font-bold text-gray-900">15.620.000</td>
                  <td className="px-4 py-4 text-right font-mono text-sm text-muted-foreground">200.000</td>
                </tr>
                <tr className="hover:bg-gray-50/50 transition-colors">
                  <td className="px-4 py-4 font-medium">Đà Nẵng</td>
                  <td className="px-4 py-4">
                    <span className="inline-flex items-center rounded-md bg-amber-50 px-2 py-1 text-xs font-medium text-amber-700 ring-1 ring-inset ring-amber-600/20">
                      SJC
                    </span>
                  </td>
                  <td className="px-4 py-4 text-right font-mono font-medium text-gray-700">15.420.000</td>
                  <td className="px-4 py-4 text-right font-mono font-bold text-gray-900">15.620.000</td>
                  <td className="px-4 py-4 text-right font-mono text-sm text-muted-foreground">200.000</td>
                </tr>
                <tr className="hover:bg-gray-50/50 transition-colors">
                  <td className="px-4 py-4 font-medium">Cần Thơ</td>
                  <td className="px-4 py-4">
                    <span className="inline-flex items-center rounded-md bg-amber-50 px-2 py-1 text-xs font-medium text-amber-700 ring-1 ring-inset ring-amber-600/20">
                      SJC
                    </span>
                  </td>
                  <td className="px-4 py-4 text-right font-mono font-medium text-gray-700">15.420.000</td>
                  <td className="px-4 py-4 text-right font-mono font-bold text-gray-900">15.620.000</td>
                  <td className="px-4 py-4 text-right font-mono text-sm text-muted-foreground">200.000</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="rounded-xl bg-gray-50 p-6 md:p-8">
          <h2 className="text-lg font-bold text-gray-900 mb-4">Thông tin giá vàng SJC</h2>
          <div className="space-y-4 text-sm text-gray-600 leading-relaxed">
            <p>
              Giá vàng SJC được cập nhật liên tục tại các hệ thống: SJC, DOJI, PNJ, Phú Quý, Bảo Tín Minh Châu.
            </p>
            <p>
              Trong bảng so sánh trên, giá <span className="font-bold text-gray-900">Bán ra</span> là mức giá bạn phải trả khi mua vàng từ doanh nghiệp.
              Chênh lệch là khoản phí chênh lệch giữa giá mua và giá bán, phản ánh mức độ biến động và rủi ro của thị trường.
            </p>
          </div>
        </div>
      </main>
    </div>
  )
}
