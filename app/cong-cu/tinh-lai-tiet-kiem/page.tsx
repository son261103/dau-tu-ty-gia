import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ChevronRight } from "lucide-react"
import { SavingsCalculator } from "@/components/savings-calculator"

export default function SavingsCalculatorPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-br from-green-500 via-emerald-500 to-green-600 py-6 md:py-8">
        <div className="container mx-auto px-4">
          <div className="mb-2 flex items-center gap-2 text-xs md:text-sm text-white/90">
            <Link href="/" className="hover:text-white">
              Trang chủ
            </Link>
            <ChevronRight className="h-3 w-3 md:h-4 md:w-4" />
            <Link href="/cong-cu" className="hover:text-white">
              Công cụ
            </Link>
            <ChevronRight className="h-3 w-3 md:h-4 md:w-4" />
            <span className="text-white font-medium">Tính lãi tiết kiệm</span>
          </div>
          <h1 className="mb-2 text-xl md:text-3xl font-bold text-white text-balance">
            Công Cụ Tính Lãi Tiết Kiệm - Gửi Ngân Hàng
          </h1>
          <p className="text-xs md:text-sm text-white/90">Tính lãi suất tiết kiệm có kỳ hạn và lãi kép</p>
        </div>
      </div>

      <main className="container mx-auto px-4 py-6 md:py-8 -mt-6">
        <SavingsCalculator />

        <Card className="p-6 md:p-8 shadow-lg mt-6">
          <h2 className="text-xl md:text-2xl font-bold mb-4">Hướng dẫn sử dụng công cụ tính lãi tiết kiệm</h2>

          <div className="space-y-4 text-sm md:text-base leading-relaxed text-gray-700">
            <h3 className="text-lg font-semibold mt-6">I. Cách tính lãi tiết kiệm ngân hàng</h3>
            <p>Lãi tiết kiệm có thể được tính theo 2 phương pháp chính:</p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>
                <strong>Lãi đơn:</strong> Lãi chỉ được tính trên số tiền gốc ban đầu
              </li>
              <li>
                <strong>Lãi kép (Lãi suất cộng dồn):</strong> Lãi được cộng vào gốc và tính lãi cho kỳ tiếp theo
              </li>
            </ul>
            <p>
              Công cụ này tính theo phương pháp <strong>lãi kép</strong>, giúp bạn tối ưu hóa lợi nhuận từ tiết kiệm.
            </p>

            <h3 className="text-lg font-semibold mt-6">II. Lãi suất tiết kiệm hiện nay</h3>
            <p>
              Lãi suất tiết kiệm tại các ngân hàng Việt Nam dao động từ <strong>4.5% - 7%/năm</strong> tùy theo kỳ hạn
              và số tiền gửi:
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Kỳ hạn dưới 6 tháng: 4.5% - 5.5% /năm</li>
              <li>Kỳ hạn 6-12 tháng: 5.0% - 6.5% /năm</li>
              <li>Kỳ hạn trên 12 tháng: 5.5% - 7.0% /năm</li>
            </ul>

            <h3 className="text-lg font-semibold mt-6">III. So sánh lãi đơn và lãi kép</h3>
            <p>
              Với số tiền gửi <strong>100 triệu VNĐ</strong>, lãi suất <strong>5.5%/năm</strong> trong{" "}
              <strong>12 tháng</strong>:
            </p>
            <div className="bg-gray-100 p-4 rounded-lg mt-4">
              <ul className="space-y-2">
                <li>
                  <strong>Lãi đơn:</strong> 100.000.000 × 5.5% = 5.500.000 VNĐ
                </li>
                <li>
                  <strong>Lãi kép (tính hàng tháng):</strong> ≈ 5.638.000 VNĐ
                </li>
                <li className="text-green-600 font-semibold">→ Chênh lệch: +138.000 VNĐ (lãi kép có lợi hơn!)</li>
              </ul>
            </div>

            <div className="bg-green-50 border-l-4 border-green-500 p-4 mt-6 rounded">
              <p className="font-semibold text-green-800">💡 Mẹo gửi tiết kiệm thông minh:</p>
              <ul className="list-disc list-inside space-y-2 ml-4 text-sm text-green-700 mt-2">
                <li>Chọn kỳ hạn phù hợp với nhu cầu sử dụng tiền</li>
                <li>Chia nhỏ số tiền gửi với nhiều kỳ hạn khác nhau để linh hoạt</li>
                <li>So sánh lãi suất giữa các ngân hàng trước khi gửi</li>
                <li>Lưu ý phí rút trước hạn nếu có nhu cầu đột xuất</li>
                <li>Gửi tiết kiệm online thường có lãi suất cao hơn</li>
              </ul>
            </div>
          </div>

          <div className="mt-8 flex justify-center">
            <Button variant="outline" className="text-green-600 border-green-300 hover:bg-green-50 bg-transparent">
              Đọc tiếp →
            </Button>
          </div>
        </Card>
      </main>
    </div>
  )
}
