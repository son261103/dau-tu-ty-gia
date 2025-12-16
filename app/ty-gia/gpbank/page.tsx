export default function TyGiaGPBankPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Tỷ Giá Ngân Hàng GPBank</h1>
        <p className="text-muted-foreground">Cập nhật lúc 09:33:25 16/12/2025</p>
      </div>

      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-primary text-primary-foreground">
                <th className="px-4 py-3 text-left font-semibold">Ngoại tệ</th>
                <th className="px-4 py-3 text-right font-semibold">Mua vào</th>
                <th className="px-4 py-3 text-right font-semibold">Bán ra</th>
                <th className="px-4 py-3 text-right font-semibold">Chênh lệch</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              <tr className="hover:bg-gray-50">
                <td className="px-4 py-3 font-medium">USD</td>
                <td className="px-4 py-3 text-right font-medium">26.081,00</td>
                <td className="px-4 py-3 text-right font-medium text-green-600">26.391,00</td>
                <td className="px-4 py-3 text-right">310,00</td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="px-4 py-3 font-medium">EUR</td>
                <td className="px-4 py-3 text-right font-medium">30.131,20</td>
                <td className="px-4 py-3 text-right font-medium text-green-600">31.720,70</td>
                <td className="px-4 py-3 text-right">1.589,50</td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="px-4 py-3 font-medium">GBP</td>
                <td className="px-4 py-3 text-right font-medium">34.282,10</td>
                <td className="px-4 py-3 text-right font-medium text-green-600">35.737,80</td>
                <td className="px-4 py-3 text-right">1.455,70</td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="px-4 py-3 font-medium">JPY (100)</td>
                <td className="px-4 py-3 text-right font-medium">163,91</td>
                <td className="px-4 py-3 text-right font-medium text-green-600">174,31</td>
                <td className="px-4 py-3 text-right">10,40</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div className="mt-8 bg-blue-50 border-l-4 border-primary p-6 rounded">
        <h2 className="text-xl font-bold text-gray-900 mb-3">Về Ngân hàng GPBank</h2>
        <p className="text-gray-700">
          Ngân hàng Thương mại Cổ phần Dầu khí Toàn Cầu (GPBank) là ngân hàng thương mại cổ phần tại Việt Nam.
        </p>
      </div>
    </div>
  )
}
