import { TrendingUp, TrendingDown } from "lucide-react"

export default function EURPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <main className="flex-1 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-4 py-8">
          <div className="mb-6">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Tỷ Giá EUR - Euro Hôm Nay</h1>
            <p className="text-gray-600">Cập nhật lúc: 09:40:22 16/12/2025</p>
          </div>

          <div className="grid gap-4 md:grid-cols-3 mb-8">
            <div className="bg-gradient-to-br from-primary to-orange-500 rounded-lg p-6 text-white">
              <p className="text-sm opacity-90 mb-1">Giá mua</p>
              <p className="text-3xl font-bold mb-2">30,140 VNĐ</p>
              <div className="flex items-center gap-1 text-sm">
                <TrendingDown className="h-4 w-4" />
                <span>-45 (-0.15%)</span>
              </div>
            </div>
            <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg p-6 text-white">
              <p className="text-sm opacity-90 mb-1">Giá bán</p>
              <p className="text-3xl font-bold mb-2">31,729 VNĐ</p>
              <div className="flex items-center gap-1 text-sm">
                <TrendingDown className="h-4 w-4" />
                <span>-50 (-0.16%)</span>
              </div>
            </div>
            <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-lg p-6 text-white">
              <p className="text-sm opacity-90 mb-1">Giá trung bình</p>
              <p className="text-3xl font-bold mb-2">30,935 VNĐ</p>
              <div className="flex items-center gap-1 text-sm">
                <TrendingDown className="h-4 w-4" />
                <span>-47 (-0.15%)</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <div className="bg-gradient-to-r from-primary to-orange-500 px-6 py-4">
              <h2 className="text-xl font-bold text-white">Tỷ Giá EUR Tại Các Ngân Hàng</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-gray-50 border-b">
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Ngân hàng</th>
                    <th className="px-6 py-3 text-right text-sm font-semibold text-gray-900">Mua vào</th>
                    <th className="px-6 py-3 text-right text-sm font-semibold text-gray-900">Bán ra</th>
                    <th className="px-6 py-3 text-right text-sm font-semibold text-gray-900">Chênh lệch</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {[
                    { bank: "Vietcombank", buy: "30,140.30", sell: "31,729.26", diff: "1,589", trend: "down" },
                    { bank: "ACB", buy: "30,150.00", sell: "31,740.00", diff: "1,590", trend: "down" },
                    { bank: "Techcombank", buy: "30,145.00", sell: "31,735.00", diff: "1,590", trend: "up" },
                    { bank: "BIDV", buy: "30,135.00", sell: "31,725.00", diff: "1,590", trend: "down" },
                    { bank: "Agribank", buy: "30,130.00", sell: "31,720.00", diff: "1,590", trend: "down" },
                  ].map((rate) => (
                    <tr key={rate.bank} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4 text-sm font-medium text-gray-900">{rate.bank}</td>
                      <td className="px-6 py-4 text-sm text-right text-green-600 font-semibold">{rate.buy}</td>
                      <td className="px-6 py-4 text-sm text-right text-red-600 font-semibold">{rate.sell}</td>
                      <td className="px-6 py-4 text-sm text-right">
                        <div className="flex items-center justify-end gap-1">
                          {rate.trend === "up" ? (
                            <TrendingUp className="h-4 w-4 text-green-500" />
                          ) : (
                            <TrendingDown className="h-4 w-4 text-red-500" />
                          )}
                          <span className={rate.trend === "up" ? "text-green-600" : "text-red-600"}>{rate.diff}</span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
