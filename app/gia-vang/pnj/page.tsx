import Link from "next/link"
import { ChevronRight } from "lucide-react"

export default function GiaVangPNJPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white py-6 md:py-8">
        <div className="container mx-auto px-4">
          <div className="mb-2 flex items-center gap-2 text-xs md:text-sm text-gray-500">
            <Link href="/" className="hover:text-primary transition-colors">
              Trang chủ
            </Link>
            <ChevronRight className="h-3 w-3 md:h-4 md:w-4" />
            <Link href="/gia-vang" className="hover:text-primary transition-colors">
              Giá vàng
            </Link>
            <ChevronRight className="h-3 w-3 md:h-4 md:w-4" />
            <span className="text-gray-900 font-medium">PNJ</span>
          </div>
          <h1 className="text-2xl md:text-4xl font-bold text-gray-900 mb-2">Giá Vàng PNJ Hôm Nay</h1>
          <p className="text-sm text-gray-500">Cập nhật lúc 09:40:22 16/12/2025</p>
        </div>
      </div>

      <main className="container mx-auto px-4 py-6 md:py-8">
        <div className="bg-white rounded-lg shadow-sm border overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
            <thead>
              <tr className="bg-primary text-primary-foreground">
                <th className="px-4 py-3 text-left font-semibold">Loại vàng</th>
                <th className="px-4 py-3 text-left font-semibold">Đơn vị</th>
                <th className="px-4 py-3 text-right font-semibold">Mua vào</th>
                <th className="px-4 py-3 text-right font-semibold">Bán ra</th>
                <th className="px-4 py-3 text-right font-semibold">Chênh lệch</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              <tr className="hover:bg-gray-50">
                <td className="px-4 py-3 font-medium">Vàng SJC 1L, 5c, 10c</td>
                <td className="px-4 py-3">1 chỉ</td>
                <td className="px-4 py-3 text-right font-medium">15.420.000</td>
                <td className="px-4 py-3 text-right font-medium text-green-600">15.620.000</td>
                <td className="px-4 py-3 text-right">200.000</td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="px-4 py-3 font-medium">Vàng PNJ 999.9</td>
                <td className="px-4 py-3">1 chỉ</td>
                <td className="px-4 py-3 text-right font-medium">15.280.000</td>
                <td className="px-4 py-3 text-right font-medium text-green-600">15.480.000</td>
                <td className="px-4 py-3 text-right">200.000</td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="px-4 py-3 font-medium">Vàng nữ trang 999.9</td>
                <td className="px-4 py-3">1 chỉ</td>
                <td className="px-4 py-3 text-right font-medium">15.180.000</td>
                <td className="px-4 py-3 text-right font-medium text-green-600">15.430.000</td>
                <td className="px-4 py-3 text-right">250.000</td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="px-4 py-3 font-medium">Vàng nữ trang 999</td>
                <td className="px-4 py-3">1 chỉ</td>
                <td className="px-4 py-3 text-right font-medium">15.130.000</td>
                <td className="px-4 py-3 text-right font-medium text-green-600">15.380.000</td>
                <td className="px-4 py-3 text-right">250.000</td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="px-4 py-3 font-medium">Vàng nữ trang 916</td>
                <td className="px-4 py-3">1 chỉ</td>
                <td className="px-4 py-3 text-right font-medium">13.850.000</td>
                <td className="px-4 py-3 text-right font-medium text-green-600">14.100.000</td>
                <td className="px-4 py-3 text-right">250.000</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div className="mt-8 bg-blue-50 border-l-4 border-primary p-6 rounded">
        <h2 className="text-xl font-bold text-gray-900 mb-3">Về PNJ</h2>
        <p className="text-gray-700 mb-2">
          PNJ (Phú Nhuận Jewelry) là công ty trang sức hàng đầu Việt Nam, niêm yết trên sàn chứng khoán.
        </p>
        <p className="text-gray-700">
          Giá vàng PNJ được cập nhật theo thời gian thực tại hơn 370 cửa hàng trên toàn quốc.
        </p>
      </div>
      </main>
    </div>
  )
}
