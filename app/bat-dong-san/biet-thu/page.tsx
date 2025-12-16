export default function BietThuPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Giá Biệt Thự</h1>
        <p className="text-muted-foreground">Cập nhật thông tin giá biệt thự các khu vực tại Việt Nam</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
          <div className="p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-2">Biệt thự Quận 2 (Thủ Đức)</h3>
            <p className="text-3xl font-bold text-primary mb-4">120 - 300 tỷ VNĐ</p>
            <div className="space-y-2 text-sm text-gray-600">
              <p>Diện tích: 200 - 500 m²</p>
              <p>Khu vực: Thảo Điền, An Phú, Bình An</p>
              <p>
                Xu hướng: <span className="text-green-600 font-medium">↑ Tăng 8%</span>
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
          <div className="p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-2">Biệt thự Quận 7</h3>
            <p className="text-3xl font-bold text-primary mb-4">80 - 200 tỷ VNĐ</p>
            <div className="space-y-2 text-sm text-gray-600">
              <p>Diện tích: 180 - 400 m²</p>
              <p>Khu vực: Phú Mỹ Hưng, Tân Phú</p>
              <p>
                Xu hướng: <span className="text-green-600 font-medium">↑ Tăng 5%</span>
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
          <div className="p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-2">Biệt thự Quận 9 (Thủ Đức)</h3>
            <p className="text-3xl font-bold text-primary mb-4">50 - 150 tỷ VNĐ</p>
            <div className="space-y-2 text-sm text-gray-600">
              <p>Diện tích: 150 - 350 m²</p>
              <p>Khu vực: Vinhomes Grand Park</p>
              <p>
                Xu hướng: <span className="text-green-600 font-medium">↑ Tăng 12%</span>
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
          <div className="p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-2">Biệt thự Hà Nội - Tây Hồ</h3>
            <p className="text-3xl font-bold text-primary mb-4">100 - 250 tỷ VNĐ</p>
            <div className="space-y-2 text-sm text-gray-600">
              <p>Diện tích: 200 - 450 m²</p>
              <p>Khu vực: Tây Hồ, Quảng An</p>
              <p>
                Xu hướng: <span className="text-green-600 font-medium">↑ Tăng 7%</span>
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
          <div className="p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-2">Biệt thự Hà Nội - Long Biên</h3>
            <p className="text-3xl font-bold text-primary mb-4">60 - 180 tỷ VNĐ</p>
            <div className="space-y-2 text-sm text-gray-600">
              <p>Diện tích: 180 - 380 m²</p>
              <p>Khu vực: Vinhomes Riverside</p>
              <p>
                Xu hướng: <span className="text-green-600 font-medium">↑ Tăng 6%</span>
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
          <div className="p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-2">Biệt thự Đà Nẵng</h3>
            <p className="text-3xl font-bold text-primary mb-4">40 - 120 tỷ VNĐ</p>
            <div className="space-y-2 text-sm text-gray-600">
              <p>Diện tích: 150 - 320 m²</p>
              <p>Khu vực: Sơn Trà, Ngũ Hành Sơn</p>
              <p>
                Xu hướng: <span className="text-green-600 font-medium">↑ Tăng 10%</span>
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-8 bg-blue-50 border-l-4 border-primary p-6 rounded">
        <h2 className="text-xl font-bold text-gray-900 mb-3">Thông tin thị trường biệt thự</h2>
        <p className="text-gray-700 mb-2">
          Thị trường biệt thự cao cấp tại Việt Nam đang có xu hướng tăng trưởng mạnh, đặc biệt tại các khu vực đô thị
          lớn.
        </p>
        <p className="text-gray-700">
          Giá biệt thự phụ thuộc vào vị trí, diện tích, tiện ích và pháp lý. Các khu vực gần trung tâm thành phố có mức
          giá cao hơn.
        </p>
      </div>
    </div>
  )
}
