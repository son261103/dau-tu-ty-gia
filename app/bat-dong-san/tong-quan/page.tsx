export default function BatDongSanTongQuanPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Tổng Quan Thị Trường Bất Động Sản</h1>
        <p className="text-muted-foreground">Cập nhật lúc 10:00:00 16/12/2025</p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-primary">
          <div className="text-sm text-muted-foreground mb-1">Giá trung bình</div>
          <div className="text-2xl font-bold text-gray-900">45 tr/m²</div>
          <div className="text-xs text-green-600 mt-1">+2.5% so với tháng trước</div>
        </div>
        <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-blue-500">
          <div className="text-sm text-muted-foreground mb-1">Giao dịch tháng</div>
          <div className="text-2xl font-bold text-gray-900">1.234</div>
          <div className="text-xs text-green-600 mt-1">+5.2% so với tháng trước</div>
        </div>
        <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-green-500">
          <div className="text-sm text-muted-foreground mb-1">Căn hộ bán</div>
          <div className="text-2xl font-bold text-gray-900">8.567</div>
          <div className="text-xs text-red-600 mt-1">-1.8% so với tháng trước</div>
        </div>
        <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-orange-500">
          <div className="text-sm text-muted-foreground mb-1">Căn hộ cho thuê</div>
          <div className="text-2xl font-bold text-gray-900">3.421</div>
          <div className="text-xs text-green-600 mt-1">+3.1% so với tháng trước</div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md overflow-hidden mb-8">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-xl font-bold text-gray-900">Giá bất động sản theo khu vực</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50">
                <th className="px-4 py-3 text-left font-semibold text-gray-900">Khu vực</th>
                <th className="px-4 py-3 text-right font-semibold text-gray-900">Giá TB (tr/m²)</th>
                <th className="px-4 py-3 text-right font-semibold text-gray-900">Thay đổi</th>
                <th className="px-4 py-3 text-right font-semibold text-gray-900">Giao dịch</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              <tr className="hover:bg-gray-50">
                <td className="px-4 py-3 font-medium">Quận 1 (TP.HCM)</td>
                <td className="px-4 py-3 text-right font-medium text-primary">85</td>
                <td className="px-4 py-3 text-right text-green-600">+3.2%</td>
                <td className="px-4 py-3 text-right">156</td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="px-4 py-3 font-medium">Quận 2 (TP.HCM)</td>
                <td className="px-4 py-3 text-right font-medium text-primary">72</td>
                <td className="px-4 py-3 text-right text-green-600">+4.1%</td>
                <td className="px-4 py-3 text-right">234</td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="px-4 py-3 font-medium">Quận 7 (TP.HCM)</td>
                <td className="px-4 py-3 text-right font-medium text-primary">68</td>
                <td className="px-4 py-3 text-right text-green-600">+2.8%</td>
                <td className="px-4 py-3 text-right">189</td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="px-4 py-3 font-medium">Ba Đình (Hà Nội)</td>
                <td className="px-4 py-3 text-right font-medium text-primary">95</td>
                <td className="px-4 py-3 text-right text-green-600">+2.5%</td>
                <td className="px-4 py-3 text-right">98</td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="px-4 py-3 font-medium">Cầu Giấy (Hà Nội)</td>
                <td className="px-4 py-3 text-right font-medium text-primary">78</td>
                <td className="px-4 py-3 text-right text-green-600">+3.5%</td>
                <td className="px-4 py-3 text-right">145</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div className="bg-blue-50 border-l-4 border-primary p-6 rounded">
        <h2 className="text-xl font-bold text-gray-900 mb-3">Nhận định thị trường</h2>
        <p className="text-gray-700 mb-2">
          Thị trường bất động sản đang có dấu hiệu phục hồi với lượng giao dịch tăng nhẹ trong quý 4/2025.
        </p>
        <p className="text-gray-700">
          Giá bất động sản tại các khu vực trung tâm vẫn duy trì xu hướng tăng nhẹ do nguồn cung hạn chế.
        </p>
      </div>
    </div>
  )
}
