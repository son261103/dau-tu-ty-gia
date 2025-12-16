import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { TrendingUp, TrendingDown, Fuel, Droplet, ChevronRight } from "lucide-react"
import Link from "next/link"

export default function CommoditiesPage() {
  const fuelPrices = [
    {
      name: "Xăng E5 RON 92",
      price: "20.150",
      change: "+250",
      changePercent: "+1.26%",
      trend: "up",
      unit: "đồng/lít",
      icon: Fuel,
    },
    {
      name: "Xăng RON 95",
      price: "21.350",
      change: "+300",
      changePercent: "+1.43%",
      trend: "up",
      unit: "đồng/lít",
      icon: Fuel,
    },
    {
      name: "Dầu Diesel",
      price: "18.920",
      change: "-180",
      changePercent: "-0.94%",
      trend: "down",
      unit: "đồng/lít",
      icon: Droplet,
    },
    {
      name: "Dầu hỏa",
      price: "18.450",
      change: "-120",
      changePercent: "-0.65%",
      trend: "down",
      unit: "đồng/lít",
      icon: Droplet,
    },
  ]

  const priceHistory = [
    { date: "16/12/2025", e5: "20.150", ron95: "21.350", diesel: "18.920", kerosene: "18.450" },
    { date: "09/12/2025", e5: "19.900", ron95: "21.050", diesel: "19.100", kerosene: "18.570" },
    { date: "02/12/2025", e5: "19.750", ron95: "20.900", diesel: "19.250", kerosene: "18.680" },
    { date: "25/11/2025", e5: "19.850", ron95: "21.000", diesel: "19.180", kerosene: "18.620" },
    { date: "18/11/2025", e5: "20.100", ron95: "21.250", diesel: "19.350", kerosene: "18.750" },
    { date: "11/11/2025", e5: "20.250", ron95: "21.400", diesel: "19.480", kerosene: "18.820" },
  ]

  const regionalPrices = [
    { region: "Hà Nội", e5: "20.150", ron95: "21.350", diesel: "18.920" },
    { region: "TP.HCM", e5: "20.180", ron95: "21.380", diesel: "18.950" },
    { region: "Đà Nẵng", e5: "20.120", ron95: "21.320", diesel: "18.900" },
    { region: "Hải Phòng", e5: "20.140", ron95: "21.340", diesel: "18.910" },
    { region: "Cần Thơ", e5: "20.190", ron95: "21.390", diesel: "18.960" },
  ]

  return (
    <div className="min-h-screen bg-white text-gray-900">
      <div className="border-b border-gray-100 bg-white py-8 md:py-12">
        <div className="container mx-auto px-4 text-center max-w-4xl">
          <div className="mb-4 flex items-center justify-center gap-2 text-sm text-muted-foreground">
            <Link href="/" className="hover:text-primary transition-colors">
              Trang chủ
            </Link>
            <ChevronRight className="h-3 w-3" />
            <span className="text-gray-900 font-medium">Hàng hóa</span>
          </div>
          <h1 className="mb-4 text-3xl md:text-5xl font-bold tracking-tight text-gray-900 text-balance">
            Giá Hàng hóa & Xăng dầu
          </h1>
          <p className="text-base text-gray-500 max-w-2xl mx-auto">
            Cập nhật giá xăng dầu và hàng hóa mới nhất trên toàn quốc.
            Có hiệu lực từ: 15h00 ngày 16/12/2025
          </p>
        </div>
      </div>

      <main className="container mx-auto px-4 py-8 md:py-12 max-w-6xl">
        {/* Current Fuel Prices */}
        <div className="mb-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {fuelPrices.map((fuel) => (
            <div key={fuel.name} className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm hover:shadow-md transition-all">
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-medium text-gray-500">{fuel.name}</span>
                <div className="rounded-full bg-gray-50 p-2">
                    <fuel.icon className="h-4 w-4 text-gray-900" />
                </div>
              </div>
              <div>
                <div className="text-2xl font-bold text-gray-900 mb-1">
                  {fuel.price}
                  <span className="ml-1 text-sm font-normal text-muted-foreground">{fuel.unit}</span>
                </div>
                <div className="flex items-center text-xs">
                  {fuel.trend === "up" ? (
                    <TrendingUp className="mr-1 h-3 w-3 text-green-600" />
                  ) : (
                    <TrendingDown className="mr-1 h-3 w-3 text-red-600" />
                  )}
                  <span className={fuel.trend === "up" ? "text-green-600 font-medium" : "text-red-600 font-medium"}>
                    {fuel.change} ({fuel.changePercent})
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Price History */}
          <div className="rounded-2xl border border-gray-100 bg-white shadow-sm overflow-hidden">
            <div className="border-b border-gray-100 px-6 py-4 bg-gray-50/50">
              <h2 className="font-bold text-gray-900">Lịch sử Điều chỉnh Giá</h2>
              <p className="text-sm text-gray-500">30 ngày gần nhất (đồng/lít)</p>
            </div>
            <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-gray-100 bg-white">
                      <th className="px-6 py-3 text-left font-medium text-gray-500">Ngày</th>
                      <th className="px-6 py-3 text-right font-medium text-gray-500">E5</th>
                      <th className="px-6 py-3 text-right font-medium text-gray-500">RON95</th>
                      <th className="px-6 py-3 text-right font-medium text-gray-500">Diesel</th>
                      <th className="px-6 py-3 text-right font-medium text-gray-500">Hỏa</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {priceHistory.map((item, index) => (
                      <tr key={index} className="hover:bg-gray-50/50 transition-colors">
                        <td className="px-6 py-4 font-medium text-gray-900">{item.date}</td>
                        <td className="px-6 py-4 text-right text-gray-600">{item.e5}</td>
                        <td className="px-6 py-4 text-right text-gray-600">{item.ron95}</td>
                        <td className="px-6 py-4 text-right text-gray-600">{item.diesel}</td>
                        <td className="px-6 py-4 text-right text-gray-600">{item.kerosene}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
          </div>

          {/* Regional Prices */}
          <div className="rounded-2xl border border-gray-100 bg-white shadow-sm overflow-hidden h-fit">
            <div className="border-b border-gray-100 px-6 py-4 bg-gray-50/50">
              <h2 className="font-bold text-gray-900">Giá theo Khu vực</h2>
              <p className="text-sm text-gray-500">Cập nhật: 16/12/2025 (đồng/lít)</p>
            </div>
            <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-gray-100 bg-white">
                      <th className="px-6 py-3 text-left font-medium text-gray-500">Khu vực</th>
                      <th className="px-6 py-3 text-right font-medium text-gray-500">E5 RON 92</th>
                      <th className="px-6 py-3 text-right font-medium text-gray-500">RON 95</th>
                      <th className="px-6 py-3 text-right font-medium text-gray-500">Diesel</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {regionalPrices.map((item, index) => (
                      <tr key={index} className="hover:bg-gray-50/50 transition-colors">
                        <td className="px-6 py-4 font-medium text-gray-900">{item.region}</td>
                        <td className="px-6 py-4 text-right text-gray-600">{item.e5}</td>
                        <td className="px-6 py-4 text-right text-gray-600">{item.ron95}</td>
                        <td className="px-6 py-4 text-right text-gray-600">{item.diesel}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
            </div>
            <div className="bg-gray-50 p-4 border-t border-gray-100">
                <p className="text-xs text-gray-500 leading-relaxed">
                  <strong>Lưu ý:</strong> Giá có thể chênh lệch nhỏ tùy theo từng cửa hàng và khu vực cụ thể. Giá niêm
                  yết chưa bao gồm thuế VAT và các phụ phí khác (nếu có).
                </p>
            </div>
          </div>
        </div>

        {/* Additional Info */}
        <div className="mt-12 rounded-2xl bg-gray-900 text-white p-8">
            <h3 className="text-xl font-bold mb-6">Thông tin thị trường năng lượng</h3>
            <div className="grid gap-6 md:grid-cols-3">
              <Link
                href="/hang-hoa/xang-dau"
                className="group rounded-xl bg-gray-800 p-6 transition-colors hover:bg-gray-700"
              >
                <h4 className="font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">Lịch sử giá xăng dầu</h4>
                <p className="text-sm text-gray-400">Xem biểu đồ biến động giá trong 12 tháng qua và các kỳ điều hành.</p>
              </Link>
              <Link
                href="/hang-hoa/dau-hoa"
                className="group rounded-xl bg-gray-800 p-6 transition-colors hover:bg-gray-700"
              >
                <h4 className="font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">Phân tích xu hướng</h4>
                <p className="text-sm text-gray-400">Dự báo giá xăng dầu thế giới và tác động đến thị trường trong nước.</p>
              </Link>
              <Link
                href="/tin-tuc"
                className="group rounded-xl bg-gray-800 p-6 transition-colors hover:bg-gray-700"
              >
                <h4 className="font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">Tin tức năng lượng</h4>
                <p className="text-sm text-gray-400">Cập nhật tin tức mới nhất về thị trường năng lượng toàn cầu.</p>
              </Link>
            </div>
        </div>
      </main>
    </div>
  )
}
