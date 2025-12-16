import { GoldPriceCard } from "@/components/gold-price-card"
import { ExchangeRateTable } from "@/components/exchange-rate-table"
import { CryptoPriceCard } from "@/components/crypto-price-card"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { TrendingUp, TrendingDown } from "lucide-react"
import Link from "next/link"

export default function HomePage() {
  const goldPrices = [
    {
      title: "Giá vàng SJC",
      location: "TP.Hồ Chí Minh",
      buyPrice: "15.500.000",
      sellPrice: "15.620.000",
      change: "+6.25",
      changePercent: "0.15%",
      isUp: true,
    },
    {
      title: "Giá vàng DOJI",
      location: "Hà Nội",
      buyPrice: "15.480.000",
      sellPrice: "15.600.000",
      change: "+5.00",
      changePercent: "0.12%",
      isUp: true,
    },
    {
      title: "Giá vàng PNJ",
      location: "TP.Hồ Chí Minh",
      buyPrice: "15.490.000",
      sellPrice: "15.610.000",
      change: "+8.50",
      changePercent: "0.18%",
      isUp: true,
    },
    {
      title: "Giá vàng Mi Hồng",
      location: "Miền Bắc",
      buyPrice: "15.470.000",
      sellPrice: "15.595.000",
      change: "+4.00",
      changePercent: "0.10%",
      isUp: true,
    },
  ]

  const exchangeRates = [
    {
      currency: "USD",
      code: "USD",
      buy: "26.088,00",
      sell: "26.398,00",
      change: "+6.25",
      changePercent: "+0.15%",
      isUp: true,
    },
    {
      currency: "EUR",
      code: "EUR",
      buy: "30.140,30",
      sell: "31.729,26",
      change: "+7.94",
      changePercent: "+0.18%",
      isUp: true,
    },
    {
      currency: "GBP",
      code: "GBP",
      buy: "34.290,69",
      sell: "35.746,27",
      change: "-0.23",
      changePercent: "-0.40%",
      isUp: false,
    },
    {
      currency: "JPY",
      code: "JPY",
      buy: "163,90",
      sell: "174,31",
      change: "-0.27",
      changePercent: "-0.48%",
      isUp: false,
    },
    { currency: "KRW", code: "KRW", buy: "15,50", sell: "18,69", change: "+0.10", changePercent: "+0.05%", isUp: true },
  ]

  const cryptoPrices = [
    { name: "Bitcoin", symbol: "BTC", price: "4,306.65", change24h: "+$56.59", changePercent: "+0.15%", isUp: true },
    { name: "Ethereum", symbol: "ETH", price: "2,234.12", change24h: "-$23.45", changePercent: "-0.40%", isUp: false },
    { name: "Binance Coin", symbol: "BNB", price: "312.45", change24h: "-$5.67", changePercent: "-0.43%", isUp: false },
    { name: "Cardano", symbol: "ADA", price: "0.52", change24h: "+$0.02", changePercent: "+0.25%", isUp: true },
  ]

  const worldGoldPrice = {
    price: "$4,308.34",
    change: "+$7.94",
    changePercent: "+0.18%",
    isUp: true,
  }

  const oilPrices = [
    { name: "WTI", price: "$56.59", change: "-$0.23", changePercent: "-0.40%", isUp: false },
    { name: "Brent", price: "$60.26", change: "-$0.30", changePercent: "-0.50%", isUp: false },
  ]

  return (
    <main className="container mx-auto px-4 py-8">
      {/* Hero Section */}
      <div className="mb-8 md:mb-12 text-center max-w-3xl mx-auto">
        <h1 className="mb-4 text-3xl md:text-4xl font-bold text-gray-900 tracking-tight">
          Tổng hợp Giá vàng SJC trên Toàn Quốc
        </h1>
        <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground mb-6">
          <span className="inline-block w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
          Cập nhật lúc 09:40:22 16/12/2025
        </div>
        <p className="text-base text-gray-600 leading-relaxed">
          Giá vàng SJC được cập nhật liên tục tại các hệ thống: SJC, DOJI, PNJ, Phú Quý, Bảo Tín Minh Châu. 
          Theo dõi bảng so sánh bên dưới để nắm bắt cơ hội đầu tư tốt nhất.
        </p>
      </div>

      {/* Price Dashboard */}
      <div className="mb-8 md:mb-12 grid gap-3 md:gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        <Card className="bg-card hover:shadow-md transition-shadow border-l-4 border-l-gold">
          <CardHeader className="pb-3">
            <CardTitle className="text-base text-muted-foreground">Giá vàng thế giới</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-baseline justify-between">
              <div>
                <p className="text-2xl font-bold text-gold">{worldGoldPrice.price}</p>
                <div
                  className={`mt-1 flex items-center gap-1 text-sm font-medium ${worldGoldPrice.isUp ? "text-green-up" : "text-red-down"}`}
                >
                  {worldGoldPrice.isUp ? <TrendingUp className="h-4 w-4" /> : <TrendingDown className="h-4 w-4" />}
                  <span>{worldGoldPrice.change}</span>
                  <span className="text-xs">({worldGoldPrice.changePercent})</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card hover:shadow-md transition-shadow">
          <CardHeader className="pb-3">
            <CardTitle className="text-base text-muted-foreground">Giá dầu thô thế giới</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {oilPrices.map((oil, index) => (
              <div key={index} className="flex items-center justify-between">
                <span className="text-sm font-medium">{oil.name}</span>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-sm font-semibold">{oil.price}</span>
                  <span className={`text-xs ${oil.isUp ? "text-green-up" : "text-red-down"}`}>{oil.changePercent}</span>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="bg-card hover:shadow-md transition-shadow">
          <CardHeader className="pb-3">
            <CardTitle className="text-base text-muted-foreground">Tỷ giá Vietcombank</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">USD</span>
                <div className="text-right">
                  <p className="text-sm font-semibold">26.088,00</p>
                  <p className="text-xs text-muted-foreground">Mua vào</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold">26.398,00</p>
                  <p className="text-xs text-muted-foreground">Bán ra</p>
                </div>
              </div>
            </div>
            <Link href="/ty-gia/vietcombank" className="mt-3 block text-center text-xs text-primary hover:underline">
              Xem bảng tỷ giá nội đoạn đầy đủ tại webgia.com
            </Link>
          </CardContent>
        </Card>

        <Card className="bg-card hover:shadow-md transition-shadow">
          <CardHeader className="pb-3">
            <CardTitle className="text-base text-muted-foreground">Bitcoin (BTC)</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-baseline justify-between">
              <div>
                <p className="text-2xl font-bold">${cryptoPrices[0].price}</p>
                <div
                  className={`mt-1 flex items-center gap-1 text-sm font-medium ${cryptoPrices[0].isUp ? "text-green-up" : "text-red-down"}`}
                >
                  {cryptoPrices[0].isUp ? <TrendingUp className="h-4 w-4" /> : <TrendingDown className="h-4 w-4" />}
                  <span>{cryptoPrices[0].change24h}</span>
                  <span className="text-xs">({cryptoPrices[0].changePercent})</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Gold Prices Section */}
      <section className="mb-8 md:mb-12">
        <div className="mb-4 md:mb-6 flex items-center justify-between">
          <h2 className="text-xl md:text-2xl font-bold">Giá vàng hôm nay</h2>
          <Link href="/gia-vang" className="text-xs md:text-sm text-primary hover:underline">
            Xem tất cả →
          </Link>
        </div>
        <div className="grid gap-4 md:gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {goldPrices.map((gold, index) => (
            <GoldPriceCard key={index} {...gold} />
          ))}
        </div>
      </section>

      {/* Exchange Rates Section */}
      <section className="mb-8 md:mb-12">
        <div className="mb-4 md:mb-6 flex items-center justify-between">
          <h2 className="text-xl md:text-2xl font-bold">Tỷ giá Vietcombank</h2>
          <Link href="/ty-gia/vietcombank" className="text-xs md:text-sm text-primary hover:underline">
            Xem tất cả →
          </Link>
        </div>
        <ExchangeRateTable title="Ngoại tệ" rates={exchangeRates} />
      </section>

      {/* Cryptocurrency Section */}
      <section className="mb-8 md:mb-12">
        <div className="mb-4 md:mb-6 flex items-center justify-between">
          <h2 className="text-xl md:text-2xl font-bold">Giá tiền ảo hôm nay</h2>
          <Link href="/tien-ao" className="text-xs md:text-sm text-primary hover:underline">
            Xem tất cả →
          </Link>
        </div>
        <div className="grid gap-3 md:gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {cryptoPrices.map((crypto, index) => (
            <CryptoPriceCard key={index} {...crypto} />
          ))}
        </div>
      </section>

      {/* Quick Links */}
      <section className="mb-8 md:mb-12">
        <h2 className="mb-4 md:mb-6 text-xl md:text-2xl font-bold">Công cụ tính toán</h2>
        <div className="grid gap-4 grid-cols-1 md:grid-cols-3">
          <Card className="hover:shadow-md transition-shadow cursor-pointer">
            <CardHeader>
              <CardTitle className="text-lg">Tính lãi suất ngân hàng</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">Công cụ tính lãi suất tiền gửi tiết kiệm, lãi suất kép</p>
              <Link href="/cong-cu/tinh-lai-suat" className="mt-4 inline-block text-sm text-primary hover:underline">
                Sử dụng ngay →
              </Link>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-shadow cursor-pointer">
            <CardHeader>
              <CardTitle className="text-lg">Quy đổi tiền tệ</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Chuyển đổi nhanh giữa các loại tiền tệ theo tỷ giá thực tế
              </p>
              <Link href="/cong-cu/quy-doi-tien-te" className="mt-4 inline-block text-sm text-primary hover:underline">
                Sử dụng ngay →
              </Link>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-shadow cursor-pointer">
            <CardHeader>
              <CardTitle className="text-lg">Tính lãi vay</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">Tính toán lãi vay mua nhà, mua xe theo dư nợ giảm dần</p>
              <Link href="/cong-cu/tinh-lai-vay" className="mt-4 inline-block text-sm text-primary hover:underline">
                Sử dụng ngay →
              </Link>
            </CardContent>
          </Card>
        </div>
      </section>
    </main>
  )
}
