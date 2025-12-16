import Link from "next/link"
import { ChevronRight } from "lucide-react"

export default function GiaVangDOJIPage() {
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
            <span className="text-gray-900 font-medium">DOJI</span>
          </div>
          <h1 className="text-2xl md:text-4xl font-bold text-gray-900 mb-2">Giá Vàng DOJI Hôm Nay</h1>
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
                <td className="px-4 py-3 font-medium">Vàng SJC 1L, 5c</td>
                <td className="px-4 py-3">1 chỉ</td>
                <td className="px-4 py-3 text-right font-medium">15.420.000</td>
                <td className="px-4 py-3 text-right font-medium text-green-600">15.620.000</td>
                <td className="px-4 py-3 text-right">200.000</td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="px-4 py-3 font-medium">Vàng DOJI 999.9</td>
                <td className="px-4 py-3">1 chỉ</td>
                <td className="px-4 py-3 text-right font-medium">15.300.000</td>
                <td className="px-4 py-3 text-right font-medium text-green-600">15.500.000</td>
                <td className="px-4 py-3 text-right">200.000</td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="px-4 py-3 font-medium">Vàng nữ trang 999.9</td>
                <td className="px-4 py-3">1 chỉ</td>
                <td className="px-4 py-3 text-right font-medium">15.200.000</td>
                <td className="px-4 py-3 text-right font-medium text-green-600">15.450.000</td>
                <td className="px-4 py-3 text-right">250.000</td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="px-4 py-3 font-medium">Vàng nữ trang 999</td>
                <td className="px-4 py-3">1 chỉ</td>
                <td className="px-4 py-3 text-right font-medium">15.150.000</td>
                <td className="px-4 py-3 text-right font-medium text-green-600">15.400.000</td>
                <td className="px-4 py-3 text-right">250.000</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div className="mt-8 bg-blue-50 border-l-4 border-primary p-6 rounded">
        <h2 className="text-xl font-bold text-gray-900 mb-3">Về DOJI</h2>
        <p className="text-gray-700 mb-2">
          DOJI là một trong những thương hiệu vàng bạc đá quý uy tín hàng đầu tại Việt Nam với hơn 30 năm kinh nghiệm.
        </p>
        <p className="text-gray-700">Giá vàng DOJI được cập nhật liên tục và đồng bộ trên toàn hệ thống.</p>
      </div>
      </main>
    </div>
  )
}
