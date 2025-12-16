import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { TrendingUp, TrendingDown, Home, Building2, MapPin, Calculator, ChevronRight } from "lucide-react"
import Link from "next/link"

export default function RealEstatePage() {
  const marketStats = [
    {
      title: "Giá trung bình",
      value: "45.2 triệu/m²",
      change: "+2.5%",
      trend: "up",
      icon: Home,
    },
    {
      title: "Giao dịch tháng này",
      value: "1,234",
      change: "+8.2%",
      trend: "up",
      icon: Building2,
    },
    {
      title: "Khu vực hot nhất",
      value: "Quận 2",
      change: "+15.3%",
      trend: "up",
      icon: MapPin,
    },
    {
      title: "Tăng trưởng năm",
      value: "+12.8%",
      change: "So với 2024",
      trend: "up",
      icon: TrendingUp,
    },
  ]

  const priceByDistrict = [
    { district: "Quận 1", price: "120-250", avgPrice: "185", change: "+3.2%" },
    { district: "Quận 2", price: "80-150", avgPrice: "115", change: "+15.3%" },
    { district: "Quận 3", price: "90-180", avgPrice: "135", change: "+5.1%" },
    { district: "Quận 4", price: "60-120", avgPrice: "90", change: "+2.8%" },
    { district: "Quận 5", price: "70-140", avgPrice: "105", change: "+4.2%" },
    { district: "Quận 7", price: "75-160", avgPrice: "117.5", change: "+8.7%" },
    { district: "Quận 10", price: "85-170", avgPrice: "127.5", change: "+3.9%" },
    { district: "Bình Thạnh", price: "55-110", avgPrice: "82.5", change: "+6.4%" },
    { district: "Thủ Đức", price: "50-100", avgPrice: "75", change: "+12.1%" },
  ]

  const propertyTypes = [
    { type: "Căn hộ chung cư", avgPrice: "42.5 triệu/m²", transactions: 856, growth: "+8.5%" },
    { type: "Nhà riêng", avgPrice: "85.2 triệu/m²", transactions: 234, growth: "+5.2%" },
    { type: "Đất nền", avgPrice: "65.8 triệu/m²", transactions: 178, growth: "+12.8%" },
    { type: "Biệt thự", avgPrice: "125.5 triệu/m²", transactions: 45, growth: "+3.1%" },
    { type: "Nhà mặt phố", avgPrice: "180.2 triệu/m²", transactions: 67, growth: "+6.7%" },
    { type: "Văn phòng", avgPrice: "55.3 triệu/m²", transactions: 123, growth: "+4.9%" },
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
            <span className="text-gray-900 font-medium">Bất động sản</span>
          </div>
          <h1 className="mb-4 text-3xl md:text-5xl font-bold tracking-tight text-gray-900 text-balance">
            Thị trường Bất động sản
          </h1>
          <p className="text-base text-gray-500 max-w-2xl mx-auto">
            Cập nhật giá nhà đất, căn hộ, xu hướng thị trường bất động sản mới nhất tại Việt Nam.
          </p>
          <div className="mt-4 text-sm text-gray-400">
             Cập nhật lúc: 09:40:22 16/12/2025
          </div>
        </div>
      </div>

      <main className="container mx-auto px-4 py-8 md:py-12 max-w-6xl">
        {/* Market Stats */}
        <div className="mb-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {marketStats.map((stat) => (
            <div key={stat.title} className="group rounded-2xl border border-gray-100 bg-white p-6 shadow-sm hover:shadow-md transition-all">
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-medium text-gray-500">{stat.title}</span>
                <div className="rounded-full bg-gray-50 p-2 group-hover:bg-blue-50 transition-colors">
                    <stat.icon className="h-4 w-4 text-gray-900 group-hover:text-blue-600" />
                </div>
              </div>
              <div>
                <div className="text-2xl font-bold text-gray-900 mb-1">{stat.value}</div>
                <div className="flex items-center text-xs">
                  {stat.trend === "up" ? (
                    <TrendingUp className="mr-1 h-3 w-3 text-green-600" />
                  ) : (
                    <TrendingDown className="mr-1 h-3 w-3 text-red-600" />
                  )}
                  <span className={stat.trend === "up" ? "text-green-600 font-medium" : "text-red-600 font-medium"}>{stat.change}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Price by District */}
          <div className="rounded-2xl border border-gray-100 bg-white shadow-sm overflow-hidden">
            <div className="border-b border-gray-100 px-6 py-4">
              <h2 className="font-bold text-gray-900">Giá theo Quận/Huyện (TP.HCM)</h2>
              <p className="text-sm text-gray-500">Đơn vị: triệu/m²</p>
            </div>
            <div className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-gray-50/50">
                      <th className="px-6 py-3 text-left font-medium text-gray-500">Quận/Huyện</th>
                      <th className="px-6 py-3 text-right font-medium text-gray-500">Giá thấp-cao</th>
                      <th className="px-6 py-3 text-right font-medium text-gray-500">TB</th>
                      <th className="px-6 py-3 text-right font-medium text-gray-500">Thay đổi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {priceByDistrict.map((item, index) => (
                      <tr key={index} className="hover:bg-gray-50/50 transition-colors">
                        <td className="px-6 py-4 font-medium text-gray-900">{item.district}</td>
                        <td className="px-6 py-4 text-right text-gray-500">{item.price}</td>
                        <td className="px-6 py-4 text-right font-bold text-gray-900">{item.avgPrice}</td>
                        <td className="px-6 py-4 text-right">
                          <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-green-50 text-green-700">
                            {item.change}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Property Types */}
          <div className="rounded-2xl border border-gray-100 bg-white shadow-sm overflow-hidden h-fit">
            <div className="border-b border-gray-100 px-6 py-4">
              <h2 className="font-bold text-gray-900">Giá theo Loại hình</h2>
              <p className="text-sm text-gray-500">Giao dịch tháng 12/2025</p>
            </div>
            <div className="p-6 space-y-6">
                {propertyTypes.map((item, index) => (
                  <div key={index} className="flex items-center justify-between pb-6 border-b border-gray-50 last:border-0 last:pb-0">
                    <div>
                      <p className="font-bold text-gray-900 mb-1">{item.type}</p>
                      <p className="text-xs text-gray-500">{item.transactions} giao dịch</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-gray-900">{item.avgPrice}</p>
                      <p className="text-xs font-medium text-green-600">{item.growth}</p>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </div>

        {/* Calculator Link */}
        <div className="mt-12 rounded-2xl bg-gray-900 text-white p-8 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-6">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gray-800 text-white">
                <Calculator className="h-8 w-8" />
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">Công cụ Tính toán Bất động sản</h3>
                <p className="text-gray-400 max-w-md">
                    Tính toán lãi suất vay mua nhà, dự tính khả năng chi trả và lợi nhuận đầu tư (ROI) chính xác.
                </p>
              </div>
            </div>
            <Link
              href="/bat-dong-san/cong-cu-tinh-toan"
              className="whitespace-nowrap rounded-xl bg-white px-8 py-3 text-sm font-bold text-gray-900 transition-colors hover:bg-gray-100"
            >
              Sử dụng ngay
            </Link>
        </div>
      </main>
    </div>
  )
}
