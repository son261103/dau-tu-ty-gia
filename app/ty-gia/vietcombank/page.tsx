import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import Link from "next/link"
import { PageHero } from "@/components/page-hero"

export default function VietcombankExchangeRatePage() {
  const exchangeRates = [
    {
      currency: "USD",
      flag: "🇺🇸",
      name: "Đô la Mỹ",
      buy: "26.088,00",
      transfer: "26.243,00",
      sell: "26.398,00",
      change: "+6.25",
      isUp: true,
    },
    {
      currency: "EUR",
      flag: "🇪🇺",
      name: "Euro",
      buy: "30.140,30",
      transfer: "30.934,78",
      sell: "31.729,26",
      change: "+7.94",
      isUp: true,
    },
    {
      currency: "GBP",
      flag: "🇬🇧",
      name: "Bảng Anh",
      buy: "34.290,69",
      transfer: "35.018,48",
      sell: "35.746,27",
      change: "-0.23",
      isUp: false,
    },
    {
      currency: "JPY",
      flag: "🇯🇵",
      name: "Yên Nhật",
      buy: "163,90",
      transfer: "169,11",
      sell: "174,31",
      change: "-0.27",
      isUp: false,
    },
    {
      currency: "KRW",
      flag: "🇰🇷",
      name: "Won Hàn Quốc",
      buy: "15,50",
      transfer: "17,10",
      sell: "18,69",
      change: "+0.10",
      isUp: true,
    },
    {
      currency: "AUD",
      flag: "🇦🇺",
      name: "Đô la Úc",
      buy: "18.072,47",
      transfer: "18.475,04",
      sell: "18.877,61",
      change: "+12.35",
      isUp: true,
    },
    {
      currency: "CAD",
      flag: "🇨🇦",
      name: "Đô la Canada",
      buy: "19.679,80",
      transfer: "20.092,78",
      sell: "20.505,76",
      change: "+8.12",
      isUp: true,
    },
    {
      currency: "CHF",
      flag: "🇨🇭",
      name: "Franc Thụy Sĩ",
      buy: "30.623,77",
      transfer: "31.253,62",
      sell: "31.883,47",
      change: "-5.45",
      isUp: false,
    },
    {
      currency: "CNY",
      flag: "🇨🇳",
      name: "Nhân dân tệ",
      buy: "3.626,81",
      transfer: "3.702,77",
      sell: "3.778,73",
      change: "+2.15",
      isUp: true,
    },
    {
      currency: "HKD",
      flag: "🇭🇰",
      name: "Đô la Hồng Kông",
      buy: "3.353,35",
      transfer: "3.421,35",
      sell: "3.489,35",
      change: "+1.85",
      isUp: true,
    },
    {
      currency: "SGD",
      flag: "🇸🇬",
      name: "Đô la Singapore",
      buy: "19.612,86",
      transfer: "20.011,88",
      sell: "20.410,90",
      change: "+4.20",
      isUp: true,
    },
    {
      currency: "THB",
      flag: "🇹🇭",
      name: "Bạt Thái",
      buy: "752,18",
      transfer: "767,54",
      sell: "782,90",
      change: "-1.15",
      isUp: false,
    },
  ]

  return (
    <div className="min-h-screen bg-background text-foreground">
      <PageHero
        title="Tỷ giá Ngoại Tệ Vietcombank Hôm Nay"
        subtitle="Bảng tỷ giá ngoại tệ tại Vietcombank: mua tiền mặt, mua chuyển khoản và bán ra."
        breadcrumbs={[{ label: "Trang chủ", href: "/" }, { label: "Tỷ giá ngân hàng", href: "/ty-gia" }, { label: "Vietcombank" }]}
        meta="Cập nhật: 16/12/2025"
      />

      <main className="container mx-auto px-4 py-10 md:py-14">
        <Card className="p-4 md:p-6 mb-6 shadow-lg">
          <Tabs defaultValue="usd-vnd" className="mb-6">
            <TabsList className="grid w-full max-w-md grid-cols-2">
              <TabsTrigger value="usd-vnd" className="gap-2">
                <span className="text-lg">🇺🇸</span> USD → VND
              </TabsTrigger>
              <TabsTrigger value="vnd-usd" className="gap-2">
                VND → <span className="text-lg">🇺🇸</span> USD
              </TabsTrigger>
            </TabsList>
            <TabsContent value="usd-vnd" className="mt-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-bold">1 USD = 26.398,00 VNĐ</h2>
                <div className="text-right">
                  <span className="text-green-600 font-semibold text-sm">↑ +6.25</span>
                  <p className="text-xs text-muted-foreground">So với hôm qua</p>
                </div>
              </div>
            </TabsContent>
            <TabsContent value="vnd-usd" className="mt-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-bold">1.000.000 VNĐ = 37,90 USD</h2>
                <div className="text-right">
                  <span className="text-green-600 font-semibold text-sm">↑ +0.09</span>
                  <p className="text-xs text-muted-foreground">So với hôm qua</p>
                </div>
              </div>
            </TabsContent>
          </Tabs>

          <div className="overflow-x-auto rounded-lg border">
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/30">
                  <TableHead className="min-w-[80px] font-semibold">Ngoại tệ</TableHead>
                  <TableHead className="min-w-[120px] font-semibold">Tên ngoại tệ</TableHead>
                  <TableHead className="text-right min-w-[100px] font-semibold">Mua vào</TableHead>
                  <TableHead className="text-right min-w-[110px] font-semibold">Chuyển khoản</TableHead>
                  <TableHead className="text-right min-w-[100px] font-semibold">Bán ra</TableHead>
                  <TableHead className="text-right min-w-[90px] font-semibold">Thay đổi</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {exchangeRates.map((rate, index) => (
                  <TableRow key={index} className="hover:bg-gray-50">
                    <TableCell className="font-semibold text-primary text-sm">
                      <div className="flex items-center gap-2">
                        <span className="text-lg">{rate.flag}</span>
                        {rate.currency}
                      </div>
                    </TableCell>
                    <TableCell className="text-muted-foreground text-sm">{rate.name}</TableCell>
                    <TableCell className="text-right">
                      <span className="font-mono font-semibold text-sm">{rate.buy}</span>
                    </TableCell>
                    <TableCell className="text-right">
                      <span className="font-mono text-sm">{rate.transfer}</span>
                    </TableCell>
                    <TableCell className="text-right">
                      <span className="font-mono font-semibold text-sm">{rate.sell}</span>
                    </TableCell>
                    <TableCell className="text-right">
                      <span
                        className={`font-mono text-xs md:text-sm font-medium ${rate.isUp ? "text-green-600" : "text-red-600"}`}
                      >
                        {rate.change}
                      </span>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </Card>

        <Card className="p-6 md:p-8 shadow-lg">
          <h2 className="text-xl md:text-2xl font-bold mb-4">Giới thiệu về Tỷ Giá Vietcombank</h2>

          <div className="space-y-4 text-sm md:text-base leading-relaxed text-gray-700">
            <h3 className="text-lg font-semibold mt-6">I. Tỷ giá USD/VND tại Vietcombank hôm nay</h3>
            <p>
              Bạn đang tìm kiếm tỷ giá <strong>chuyển đổi USD sang VND</strong> tại Vietcombank? Cập nhật ngày{" "}
              <span className="text-primary font-semibold">16/12/2025</span>, tỷ giá USD là{" "}
              <strong>1 USD = 26.398,00 VNĐ</strong> (giá bán ra).
            </p>
            <p>
              <strong>Vietcombank</strong> (Ngân hàng TMCP Ngoại thương Việt Nam) là một trong những ngân hàng thương
              mại lớn nhất Việt Nam, với mạng lưới rộng khắp và uy tín cao trong lĩnh vực giao dịch ngoại tệ.
            </p>

            <h3 className="text-lg font-semibold mt-6">II. Tỷ giá các ngoại tệ chính tại Vietcombank</h3>
            <p>Dựa trên bảng tỷ giá hôm nay (16/12/2025), bạn có thể theo dõi tỷ giá của các ngoại tệ phổ biến:</p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>
                <strong>🇺🇸 USD (Đô la Mỹ):</strong> 26.088,00 (mua vào) - 26.398,00 (bán ra)
              </li>
              <li>
                <strong>🇪🇺 EUR (Euro):</strong> 30.140,30 (mua vào) - 31.729,26 (bán ra)
              </li>
              <li>
                <strong>🇬🇧 GBP (Bảng Anh):</strong> 34.290,69 (mua vào) - 35.746,27 (bán ra)
              </li>
              <li>
                <strong>🇯🇵 JPY (Yên Nhật):</strong> 163,90 (mua vào) - 174,31 (bán ra) cho 100 JPY
              </li>
            </ul>

            <h3 className="text-lg font-semibold mt-6">III. Cách đọc bảng tỷ giá Vietcombank</h3>
            <p>Để hiểu rõ hơn về bảng tỷ giá, bạn cần nắm các khái niệm sau:</p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>
                <strong>Giá mua vào (Buying rate):</strong> Là giá ngân hàng mua ngoại tệ từ khách hàng. Khi bạn muốn
                bán ngoại tệ cho ngân hàng, bạn sẽ nhận được giá này.
              </li>
              <li>
                <strong>Giá chuyển khoản (Transfer rate):</strong> Áp dụng cho các giao dịch chuyển khoản quốc tế và
                thanh toán không dùng tiền mặt.
              </li>
              <li>
                <strong>Giá bán ra (Selling rate):</strong> Là giá ngân hàng bán ngoại tệ cho khách hàng. Khi bạn muốn
                mua ngoại tệ từ ngân hàng, bạn sẽ phải trả giá này.
              </li>
            </ul>

            <div className="bg-primary/5 border-l-4 border-primary p-4 mt-6 rounded">
              <p className="font-semibold text-foreground">💡 Lưu ý quan trọng:</p>
              <p className="text-sm text-muted-foreground mt-2">
                Chênh lệch giữa giá mua và giá bán được gọi là "spread". Spread càng nhỏ thì tỷ giá càng có lợi cho
                khách hàng. Tỷ giá có thể thay đổi nhiều lần trong ngày tùy theo biến động thị trường.
              </p>
            </div>

            <h3 className="text-lg font-semibold mt-6">IV. Tỷ giá ngoại tệ tại 40 ngân hàng Việt Nam</h3>
            <p>
              Dưới đây là bảng chi tiết tỷ giá USD mua vào và bán ra theo các hình thức khác nhau tại 40 ngân hàng 1
              phút trước ngày 16/12/2025 theo giờ Việt Nam:
            </p>
            <p className="text-sm text-muted-foreground italic">
              Ngoài Vietcombank, bạn có thể tham khảo tỷ giá tại các ngân hàng khác như BIDV, VietinBank, Techcombank,
              ACB, MB Bank... để so sánh và chọn tỷ giá tốt nhất.
            </p>
          </div>

          <div className="mt-8 flex justify-center">
            <Button variant="outline" className="text-primary border-primary/30 hover:bg-primary/5 bg-transparent">
              Đọc tiếp →
            </Button>
          </div>
        </Card>
      </main>
    </div>
  )
}
