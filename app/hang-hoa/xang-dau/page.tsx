export default function XangDauPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Giá Xăng Dầu Hôm Nay</h1>
        <p className="text-muted-foreground">Cập nhật lúc 15:00:00 16/12/2025</p>
      </div>

      <div className="bg-white rounded-lg shadow-md overflow-hidden mb-8">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-primary text-primary-foreground">
                <th className="px-4 py-3 text-left font-semibold">Loại xăng dầu</th>
                <th className="px-4 py-3 text-right font-semibold">Giá bán (VNĐ/lít)</th>
                <th className="px-4 py-3 text-right font-semibold">Thay đổi</th>
                <th className="px-4 py-3 text-right font-semibold">Tỷ lệ (%)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              <tr className="hover:bg-gray-50">
                <td className="px-4 py-3 font-medium">Xăng E5 RON 92</td>
                <td className="px-4 py-3 text-right text-2xl font-bold text-primary">21.320</td>
                <td className="px-4 py-3 text-right text-green-600 font-medium">+450</td>
                <td className="px-4 py-3 text-right text-green-600 font-medium">+2.16%</td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="px-4 py-3 font-medium">Xăng RON 95</td>
                <td className="px-4 py-3 text-right text-2xl font-bold text-primary">22.180</td>
                <td className="px-4 py-3 text-right text-green-600 font-medium">+520</td>
                <td className="px-4 py-3 text-right text-green-600 font-medium">+2.40%</td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="px-4 py-3 font-medium">Dầu Diesel 0.05S</td>
                <td className="px-4 py-3 text-right text-2xl font-bold text-primary">20.150</td>
                <td className="px-4 py-3 text-right text-green-600 font-medium">+380</td>
                <td className="px-4 py-3 text-right text-green-600 font-medium">+1.92%</td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="px-4 py-3 font-medium">Dầu Hỏa</td>
                <td className="px-4 py-3 text-right text-2xl font-bold text-primary">19.850</td>
                <td className="px-4 py-3 text-right text-green-600 font-medium">+340</td>
                <td className="px-4 py-3 text-right text-green-600 font-medium">+1.74%</td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="px-4 py-3 font-medium">Dầu Mazut 180CST</td>
                <td className="px-4 py-3 text-right text-2xl font-bold text-primary">18.620</td>
                <td className="px-4 py-3 text-right text-green-600 font-medium">+290</td>
                <td className="px-4 py-3 text-right text-green-600 font-medium">+1.58%</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="bg-gradient-to-br from-green-50 to-green-100 border border-green-200 rounded-lg p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-3">Kỳ điều chỉnh tiếp theo</h3>
          <p className="text-gray-700 mb-2">
            Ngày: <span className="font-bold">Thứ Năm, 19/12/2025</span>
          </p>
          <p className="text-gray-700">
            Giờ: <span className="font-bold">15:00</span>
          </p>
        </div>

        <div className="bg-gradient-to-br from-blue-50 to-blue-100 border border-blue-200 rounded-lg p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-3">Dự báo xu hướng</h3>
          <p className="text-gray-700 mb-2">
            Giá dầu thế giới: <span className="text-green-600 font-bold">Tăng nhẹ</span>
          </p>
          <p className="text-gray-700">
            Tỷ giá USD/VND: <span className="text-blue-600 font-bold">Ổn định</span>
          </p>
        </div>
      </div>

      <div className="mt-8 bg-blue-50 border-l-4 border-primary p-6 rounded">
        <h2 className="text-xl font-bold text-gray-900 mb-3">Về giá xăng dầu</h2>
        <p className="text-gray-700 mb-2">
          Giá xăng dầu trong nước được điều chỉnh định kỳ theo giá xăng dầu thế giới và tỷ giá USD/VND.
        </p>
        <p className="text-gray-700">
          Bộ Công Thương và Bộ Tài chính thực hiện điều chỉnh giá xăng dầu thường xuyên (khoảng 10-15 ngày/lần).
        </p>
      </div>
    </div>
  )
}
