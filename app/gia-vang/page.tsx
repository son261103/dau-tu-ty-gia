import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ChevronRight } from "lucide-react"

export default function GoldPricePage() {
  const goldPrices = [
    {
      location: "TP.Hồ Chí Minh",
      system: "SJC",
      buy: "15.500.000",
      sell: "15.620.000",
      change: "+120.000",
      isUp: true,
    },
    {
      location: "TP.Hồ Chí Minh",
      system: "PNJ",
      buy: "15.490.000",
      sell: "15.610.000",
      change: "+110.000",
      isUp: true,
    },
    {
      location: "TP.Hồ Chí Minh",
      system: "DOJI",
      buy: "15.480.000",
      sell: "15.600.000",
      change: "+100.000",
      isUp: true,
    },
    { location: "Miền Bắc", system: "SJC", buy: "15.500.000", sell: "15.620.000", change: "+120.000", isUp: true },
    { location: "Miền Bắc", system: "Mi Hồng", buy: "15.470.000", sell: "15.595.000", change: "+95.000", isUp: true },
    { location: "Miền Bắc", system: "DOJI", buy: "15.480.000", sell: "15.600.000", change: "+100.000", isUp: true },
    { location: "Miền Bắc", system: "Ngọc Thẩm", buy: "15.475.000", sell: "15.598.000", change: "+98.000", isUp: true },
    { location: "Miền Trung", system: "Phú Quý", buy: "15.465.000", sell: "15.590.000", change: "+90.000", isUp: true },
  ]

  return (
    <div className="min-h-screen bg-white text-gray-900">
      <div className="bg-white py-8 md:py-12">
        <div className="container mx-auto px-4 text-center max-w-4xl">
          <div className="mb-4 flex items-center justify-center gap-2 text-sm text-muted-foreground">
            <Link href="/" className="hover:text-primary transition-colors">
              Trang chủ
            </Link>
            <ChevronRight className="h-3 w-3" />
            <Link href="/gia-vang" className="text-gray-900 font-medium">
              Giá vàng
            </Link>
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

      <main className="container mx-auto px-4 py-8 md:py-12 max-w-6xl">
        <div className="grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-8">
            <div className="rounded-2xl border border-gray-100 bg-white p-6 md:p-8 shadow-sm">
              <div className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h2 className="text-xl md:text-2xl font-bold text-gray-900">SJC Toàn Quốc</h2>
                    <p className="text-sm text-muted-foreground mt-1">Đơn vị: VNĐ/chỉ</p>
                </div>
                <div className="text-right">
                    <div className="text-3xl font-bold text-gray-900 tracking-tight">15.620.000</div>
                    <div className="flex items-center justify-end gap-1 text-sm font-medium text-green-600">
                        <span>↑ +120.000</span>
                        <span className="text-xs text-muted-foreground font-normal">(Hôm qua)</span>
                    </div>
                </div>
              </div>

              <div className="overflow-hidden rounded-xl border border-gray-100">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-gray-50/50 hover:bg-gray-50/50">
                      <TableHead className="font-semibold text-gray-600">Khu vực</TableHead>
                      <TableHead className="font-semibold text-gray-600">Hệ thống</TableHead>
                      <TableHead className="text-right font-semibold text-gray-600">Mua vào</TableHead>
                      <TableHead className="text-right font-semibold text-gray-600">Bán ra</TableHead>
                      <TableHead className="text-right font-semibold text-gray-600">Thay đổi</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {goldPrices.map((price, index) => (
                      <TableRow key={index} className="hover:bg-gray-50/50 border-gray-100">
                        <TableCell className="font-medium text-gray-900">{price.location}</TableCell>
                        <TableCell>
                          <span className="inline-flex items-center rounded-md bg-amber-50 px-2 py-1 text-xs font-medium text-amber-700 ring-1 ring-inset ring-amber-600/20">
                            {price.system}
                          </span>
                        </TableCell>
                        <TableCell className="text-right font-mono font-medium text-gray-700">
                          {price.buy}
                        </TableCell>
                        <TableCell className="text-right font-mono font-bold text-gray-900">
                          {price.sell}
                        </TableCell>
                        <TableCell className="text-right">
                          <span
                            className={`font-mono text-xs md:text-sm font-medium ${price.isUp ? "text-green-600" : "text-red-600"}`}
                          >
                            {price.change}
                          </span>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </div>
            
            <div className="rounded-2xl border border-gray-100 bg-white p-6 md:p-8 shadow-sm">
                <h2 className="text-xl font-bold mb-4">Thông tin thị trường</h2>
                <div className="prose prose-sm max-w-none text-gray-600">
                    <p>
                    Giá vàng SJC được cập nhật liên tục tại các hệ thống: SJC, DOJI, PNJ, Phú Quý, Bảo Tín Minh Châu. 
                    Màu <span className="text-green-600 font-medium">xanh</span> biểu thị giá tăng, 
                    màu <span className="text-red-600 font-medium">đỏ</span> biểu thị giá giảm so với phiên trước đó.
                    </p>
                </div>
            </div>
          </div>

          <div className="lg:col-span-1">
             <div className="sticky top-24 space-y-6">
                <div className="rounded-2xl border border-gray-100 bg-gray-50/50 p-6">
                    <h3 className="font-semibold text-gray-900 mb-4">Mẹo đầu tư vàng</h3>
                    <ul className="space-y-3 text-sm text-gray-600">
                        <li className="flex gap-2">
                            <span className="text-amber-500">•</span>
                            Theo dõi biến động tỷ giá USD
                        </li>
                        <li className="flex gap-2">
                            <span className="text-amber-500">•</span>
                            Mua khi giá giảm mạnh (bắt đáy)
                        </li>
                        <li className="flex gap-2">
                            <span className="text-amber-500">•</span>
                            Nên giữ vàng miếng SJC dài hạn
                        </li>
                    </ul>
                </div>
             </div>
          </div>
        </div>
      </main>
    </div>
  )
}
