
export default function VietcombankInterestPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <main className="flex-1 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-4 py-8">
          <div className="mb-6">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Lãi Suất Tiết Kiệm Vietcombank</h1>
            <p className="text-gray-600">Cập nhật lúc: 09:40:22 16/12/2025</p>
          </div>

          <div className="bg-white rounded-lg shadow-md overflow-hidden mb-8">
            <div className="bg-gradient-to-r from-primary to-orange-500 px-6 py-4">
              <h2 className="text-xl font-bold text-white">Lãi Suất Tiết Kiệm VNĐ</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-gray-50 border-b">
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Kỳ hạn</th>
                    <th className="px-6 py-3 text-right text-sm font-semibold text-gray-900">Lãi suất (%/năm)</th>
                    <th className="px-6 py-3 text-right text-sm font-semibold text-gray-900">
                      Lãi suất online (%/năm)
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {[
                    { term: "Không kỳ hạn", rate: "0.20", online: "-" },
                    { term: "1 tháng", rate: "1.90", online: "2.10" },
                    { term: "2 tháng", rate: "2.00", online: "2.20" },
                    { term: "3 tháng", rate: "2.30", online: "2.50" },
                    { term: "6 tháng", rate: "3.30", online: "3.50" },
                    { term: "9 tháng", rate: "3.50", online: "3.70" },
                    { term: "12 tháng", rate: "4.60", online: "4.80" },
                    { term: "18 tháng", rate: "4.70", online: "4.90" },
                    { term: "24 tháng", rate: "4.80", online: "5.00" },
                    { term: "36 tháng", rate: "4.80", online: "5.00" },
                  ].map((item) => (
                    <tr key={item.term} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4 text-sm font-medium text-gray-900">{item.term}</td>
                      <td className="px-6 py-4 text-sm text-right text-primary font-semibold">{item.rate}</td>
                      <td className="px-6 py-4 text-sm text-right text-green-600 font-semibold">{item.online}</td>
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
