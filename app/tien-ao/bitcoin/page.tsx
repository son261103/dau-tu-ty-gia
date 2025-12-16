import { TrendingUp } from "lucide-react"

export default function BitcoinPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <main className="flex-1 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-4 py-8">
          <div className="mb-6">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Giá Bitcoin (BTC) Hôm Nay</h1>
            <p className="text-gray-600">Cập nhật lúc: 09:40:22 16/12/2025</p>
          </div>

          <div className="grid gap-4 md:grid-cols-4 mb-8">
            <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-lg p-6 text-white">
              <p className="text-sm opacity-90 mb-1">Giá hiện tại</p>
              <p className="text-2xl font-bold mb-2">$104,306.65</p>
              <div className="flex items-center gap-1 text-sm">
                <TrendingUp className="h-4 w-4" />
                <span>+6.25 (0.15%)</span>
              </div>
            </div>
            <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg p-6 text-white">
              <p className="text-sm opacity-90 mb-1">Giá cao nhất 24h</p>
              <p className="text-2xl font-bold">$105,420</p>
            </div>
            <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-lg p-6 text-white">
              <p className="text-sm opacity-90 mb-1">Giá thấp nhất 24h</p>
              <p className="text-2xl font-bold">$102,180</p>
            </div>
            <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg p-6 text-white">
              <p className="text-sm opacity-90 mb-1">Khối lượng 24h</p>
              <p className="text-2xl font-bold">$42.5B</p>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <div className="bg-gradient-to-r from-orange-500 to-orange-600 px-6 py-4">
              <h2 className="text-xl font-bold text-white">Thông Tin Bitcoin</h2>
            </div>
            <div className="p-6 space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="flex justify-between py-3 border-b">
                  <span className="text-gray-600">Vốn hóa thị trường</span>
                  <span className="font-semibold text-gray-900">$2,045.8B</span>
                </div>
                <div className="flex justify-between py-3 border-b">
                  <span className="text-gray-600">Nguồn cung lưu hành</span>
                  <span className="font-semibold text-gray-900">19.6M BTC</span>
                </div>
                <div className="flex justify-between py-3 border-b">
                  <span className="text-gray-600">Tổng nguồn cung</span>
                  <span className="font-semibold text-gray-900">21M BTC</span>
                </div>
                <div className="flex justify-between py-3 border-b">
                  <span className="text-gray-600">Giá cao nhất mọi thời đại</span>
                  <span className="font-semibold text-gray-900">$108,268</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
