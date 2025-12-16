import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ChevronRight } from "lucide-react"
import { LoanCalculator } from "@/components/loan-calculator"

export default function LoanCalculatorPage() {
  return (
    <div className="min-h-screen bg-white text-gray-900">
      <div className="border-b border-gray-100 bg-white py-8 md:py-12">
        <div className="container mx-auto px-4 text-center max-w-4xl">
          <div className="mb-4 flex items-center justify-center gap-2 text-sm text-muted-foreground">
            <Link href="/" className="hover:text-primary transition-colors">
              Trang chủ
            </Link>
            <ChevronRight className="h-3 w-3" />
            <Link href="/cong-cu" className="hover:text-primary transition-colors">
              Công cụ
            </Link>
            <ChevronRight className="h-3 w-3" />
            <span className="text-gray-900 font-medium">Tính lãi vay</span>
          </div>
          <h1 className="mb-4 text-3xl md:text-5xl font-bold tracking-tight text-gray-900 text-balance">
            Công Cụ Tính Lãi Vay
          </h1>
          <p className="text-base text-gray-500 max-w-2xl mx-auto">
            Tính toán chính xác lịch trả nợ vay mua nhà, mua xe theo dư nợ giảm dần hoặc dư nợ ban đầu.
          </p>
        </div>
      </div>

      <main className="container mx-auto px-4 py-8 md:py-12 max-w-5xl">
        <div className="rounded-2xl border border-gray-100 bg-white shadow-sm p-6 md:p-8">
            <LoanCalculator />
        </div>

        <div className="mt-8 grid gap-8 md:grid-cols-2">
            <div className="rounded-2xl bg-gray-50 p-6 md:p-8 border border-gray-100">
                <h2 className="text-xl font-bold text-gray-900 mb-4">Hướng dẫn tính lãi vay</h2>
                <div className="space-y-4 text-sm text-gray-600 leading-relaxed">
                    <p>
                        Công cụ hỗ trợ tính toán khoản vay theo 2 phương pháp phổ biến nhất tại các ngân hàng hiện nay:
                    </p>
                    <ul className="space-y-2">
                        <li className="flex gap-2">
                            <span className="font-bold text-gray-900">• Dư nợ giảm dần:</span>
                            Tiền lãi tính trên số tiền thực tế còn nợ. Tiền lãi giảm dần theo thời gian.
                        </li>
                        <li className="flex gap-2">
                            <span className="font-bold text-gray-900">• Dư nợ ban đầu:</span>
                            Tiền lãi tính cố định trên số tiền vay ban đầu. Tiền lãi không đổi trong suốt kỳ hạn.
                        </li>
                    </ul>
                </div>
            </div>

            <div className="rounded-2xl bg-blue-50/50 p-6 md:p-8 border border-blue-100">
                <h2 className="text-xl font-bold text-blue-900 mb-4">Mẹo vay vốn hiệu quả</h2>
                <ul className="space-y-3 text-sm text-blue-800">
                    <li className="flex gap-3">
                        <span className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-200 text-blue-700 flex items-center justify-center font-bold text-xs">1</span>
                        <span>So sánh lãi suất thực tế (thường là lãi suất ưu đãi năm đầu + biên độ thả nổi các năm sau).</span>
                    </li>
                    <li className="flex gap-3">
                        <span className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-200 text-blue-700 flex items-center justify-center font-bold text-xs">2</span>
                        <span>Chọn thời gian vay phù hợp để cân đối dòng tiền hàng tháng, tránh áp lực trả nợ quá lớn.</span>
                    </li>
                    <li className="flex gap-3">
                        <span className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-200 text-blue-700 flex items-center justify-center font-bold text-xs">3</span>
                        <span>Lưu ý phí phạt trả nợ trước hạn (thường từ 1-3% trong 3-5 năm đầu).</span>
                    </li>
                </ul>
            </div>
        </div>
      </main>
    </div>
  )
}
