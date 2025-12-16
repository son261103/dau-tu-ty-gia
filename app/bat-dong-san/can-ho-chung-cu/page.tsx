export default function CanHoChungCuPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Giá Căn Hộ Chung Cư</h1>
        <p className="text-muted-foreground">Thông tin giá căn hộ chung cư tại các thành phố lớn</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
          <div className="p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-2">Quận 1 - TPHCM</h3>
            <p className="text-3xl font-bold text-primary mb-4">80 - 150 triệu/m²</p>
            <div className="space-y-2 text-sm text-gray-600">
              <p>Loại hình: Cao cấp, hạng sang</p>
              <p>Diện tích: 60 - 120 m²</p>
              <p>
                Xu hướng: <span className="text-green-600 font-medium">↑ Tăng 6%</span>
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
          <div className="p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-2">Quận 2 - Thủ Đức</h3>
            <p className="text-3xl font-bold text-primary mb-4">50 - 90 triệu/m²</p>
            <div className="space-y-2 text-sm text-gray-600">
              <p>Loại hình: Cao cấp, trung cấp</p>
              <p>Diện tích: 60 - 100 m²</p>
              <p>
                Xu hướng: <span className="text-green-600 font-medium">↑ Tăng 9%</span>
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
          <div className="p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-2">Quận 7 - TPHCM</h3>
            <p className="text-3xl font-bold text-primary mb-4">45 - 80 triệu/m²</p>
            <div className="space-y-2 text-sm text-gray-600">
              <p>Loại hình: Trung cấp, cao cấp</p>
              <p>Diện tích: 65 - 110 m²</p>
              <p>
                Xu hướng: <span className="text-green-600 font-medium">↑ Tăng 5%</span>
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
          <div className="p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-2">Ba Đình - Hà Nội</h3>
            <p className="text-3xl font-bold text-primary mb-4">70 - 120 triệu/m²</p>
            <div className="space-y-2 text-sm text-gray-600">
              <p>Loại hình: Cao cấp, hạng sang</p>
              <p>Diện tích: 70 - 130 m²</p>
              <p>
                Xu hướng: <span className="text-green-600 font-medium">↑ Tăng 7%</span>
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
          <div className="p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-2">Cầu Giấy - Hà Nội</h3>
            <p className="text-3xl font-bold text-primary mb-4">55 - 95 triệu/m²</p>
            <div className="space-y-2 text-sm text-gray-600">
              <p>Loại hình: Trung cấp, cao cấp</p>
              <p>Diện tích: 65 - 120 m²</p>
              <p>
                Xu hướng: <span className="text-green-600 font-medium">↑ Tăng 8%</span>
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
          <div className="p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-2">Hải Châu - Đà Nẵng</h3>
            <p className="text-3xl font-bold text-primary mb-4">35 - 65 triệu/m²</p>
            <div className="space-y-2 text-sm text-gray-600">
              <p>Loại hình: Trung cấp, cao cấp</p>
              <p>Diện tích: 60 - 100 m²</p>
              <p>
                Xu hướng: <span className="text-green-600 font-medium">↑ Tăng 10%</span>
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-8 bg-blue-50 border-l-4 border-primary p-6 rounded">
        <h2 className="text-xl font-bold text-gray-900 mb-3">Thông tin thị trường căn hộ chung cư</h2>
        <p className="text-gray-700 mb-2">
          Thị trường căn hộ chung cư tại các thành phố lớn đang có xu hướng tăng trưởng ổn định với nhu cầu cao từ người
          mua ở thực.
        </p>
        <p className="text-gray-700">
          Giá căn hộ phụ thuộc vào vị trí, view, tầng, hướng và tiện ích khu vực. Các dự án gần trung tâm có mức giá cao
          hơn.
        </p>
      </div>
    </div>
  )
}
