import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import Link from "next/link"
import { PageHero } from "@/components/page-hero"

export default function NgoaiTePage() {
  const exchangeRates = [
    {
      currency: "USD",
      flag: "🇺🇸",
      name: "Đô la Mỹ",
      buy: "26.088,00",
      sell: "26.398,00",
      change: "+6.25",
      isUp: true,
    },
    {
      currency: "EUR",
      flag: "🇪🇺",
      name: "Euro",
      buy: "30.140,30",
      sell: "31.729,26",
      change: "+7.94",
      isUp: true,
    },
    {
      currency: "GBP",
      flag: "🇬🇧",
      name: "Bảng Anh",
      buy: "34.290,69",
      sell: "35.746,27",
      change: "-0.23",
      isUp: false,
    },
    {
      currency: "JPY",
      flag: "🇯🇵",
      name: "Yên Nhật (100)",
      buy: "163,90",
      sell: "174,31",
      change: "-0.27",
      isUp: false,
    },
    {
      currency: "AUD",
      flag: "🇦🇺",
      name: "Đô la Úc",
      buy: "16.490,00",
      sell: "17.320,00",
      change: "+2.50",
      isUp: true,
    },
    {
      currency: "CHF",
      flag: "🇨🇭",
      name: "Franc Thụy Sĩ",
      buy: "29.300,00",
      sell: "30.770,00",
      change: "-1.20",
      isUp: false,
    },
    {
      currency: "CAD",
      flag: "🇨🇦",
      name: "Đô la Canada",
      buy: "18.280,00",
      sell: "19.120,00",
      change: "+3.40",
      isUp: true,
    },
    {
      currency: "SGD",
      flag: "🇸🇬",
      name: "Đô la Singapore",
      buy: "19.380,00",
      sell: "20.240,00",
      change: "+1.80",
      isUp: true,
    },
    {
      currency: "KRW",
      flag: "🇰🇷",
      name: "Won Hàn Quốc (100)",
      buy: "15,50",
      sell: "18,69",
      change: "+0.10",
      isUp: true,
    },
    {
      currency: "CNY",
      flag: "🇨🇳",
      name: "Nhân dân tệ",
      buy: "3.580,00",
      sell: "3.730,00",
      change: "+0.05",
      isUp: true,
    },
    {
      currency: "THB",
      flag: "🇹🇭",
      name: "Bạht Thái Lan (100)",
      buy: "75,20",
      sell: "79,80",
      change: "-0.30",
      isUp: false,
    },
  ]

  return (
    <div className="min-h-screen bg-background text-foreground">
      <PageHero
        title="Tỷ Giá Ngoại Tệ Hôm Nay"
        subtitle="Theo dõi tỷ giá ngoại tệ phổ biến (USD, EUR, GBP, JPY...) theo từng ngân hàng."
        breadcrumbs={[{ label: "Trang chủ", href: "/" }, { label: "Ngoại tệ" }]}
        meta="Cập nhật: 16/12/2025"
      />

      <main className="container mx-auto px-4 py-10 md:py-14">
        <Card className="p-4 md:p-6 mb-6 shadow-lg">
          <div className="mb-6">
            <Tabs defaultValue="vietcombank" className="mb-4">
              <TabsList>
                <TabsTrigger value="vietcombank">Vietcombank</TabsTrigger>
                <TabsTrigger value="bidv">BIDV</TabsTrigger>
                <TabsTrigger value="vietinbank">VietinBank</TabsTrigger>
                <TabsTrigger value="techcombank">Techcombank</TabsTrigger>
              </TabsList>
            </Tabs>

            <p className="text-sm text-muted-foreground leading-relaxed mb-4">
              Xem bảng tỷ giá ngoại tệ của ngân hàng Vietcombank. Dữ liệu được cập nhật liên tục trong ngày.
            </p>
          </div>

          <div className="overflow-x-auto rounded-lg border border-border">
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/30">
                  <TableHead className="min-w-[100px] font-semibold">Ngoại tệ</TableHead>
                  <TableHead className="min-w-[140px] font-semibold">Tên</TableHead>
                  <TableHead className="text-right min-w-[110px] font-semibold">Mua vào</TableHead>
                  <TableHead className="text-right min-w-[110px] font-semibold">Bán ra</TableHead>
                  <TableHead className="text-right min-w-[100px] font-semibold">Chênh lệch</TableHead>
                  <TableHead className="text-right min-w-[100px] font-semibold">Thay đổi</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {exchangeRates.map((rate, index) => (
                  <TableRow key={index} className="hover:bg-gray-50">
                    <TableCell className="font-semibold">
                      <div className="flex items-center gap-2">
                        <span className="text-xl">{rate.flag}</span>
                        <span className="text-primary">{rate.currency}</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-sm">{rate.name}</TableCell>
                    <TableCell className="text-right">
                      <span className="font-mono font-semibold text-sm">{rate.buy}</span>
                    </TableCell>
                    <TableCell className="text-right">
                      <span className="font-mono font-semibold text-green-600 text-sm">{rate.sell}</span>
                    </TableCell>
                    <TableCell className="text-right text-sm">
                      {(
                        Number.parseFloat(rate.sell.replace(/,/g, "")) - Number.parseFloat(rate.buy.replace(/,/g, ""))
                      ).toFixed(2)}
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
          <h2 className="text-xl md:text-2xl font-bold mb-4">Thông tin về tỷ giá ngoại tệ</h2>

          <div className="space-y-4 text-sm md:text-base leading-relaxed text-gray-700">
            <p>
              Tỷ giá ngoại tệ được cập nhật liên tục từ các ngân hàng thương mại lớn tại Việt Nam như Vietcombank, BIDV,
              VietinBank, Techcombank, ACB...
            </p>

            <h3 className="text-lg font-semibold mt-6">Giải thích các thuật ngữ</h3>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>
                <strong className="text-green-600">Giá mua vào:</strong> Là giá ngân hàng mua ngoại tệ từ khách hàng.
                Khi bạn bán ngoại tệ cho ngân hàng, bạn nhận giá này.
              </li>
              <li>
                <strong>Giá bán ra:</strong> Là giá ngân hàng bán ngoại tệ cho khách hàng. Khi bạn mua ngoại tệ từ ngân
                hàng, bạn trả giá này.
              </li>
              <li>
                <strong>Chênh lệch (Spread):</strong> Là khoảng cách giữa giá mua vào và bán ra, đại diện cho lợi nhuận
                của ngân hàng.
              </li>
            </ul>

            <div className="bg-indigo-50 border-l-4 border-indigo-500 p-4 mt-6 rounded">
              <p className="font-semibold text-indigo-800">💡 Mẹo tiết kiệm chi phí:</p>
              <p className="text-sm text-indigo-700 mt-2">
                So sánh tỷ giá giữa các ngân hàng trước khi giao dịch. Chênh lệch nhỏ có nghĩa là tỷ giá tốt hơn cho
                bạn. Tỷ giá chuyển khoản thường có lợi hơn giao dịch tiền mặt.
              </p>
            </div>
          </div>

          <div className="mt-8 flex justify-center">
            <Button variant="outline" className="text-indigo-600 border-indigo-300 hover:bg-indigo-50 bg-transparent">
              Đọc tiếp →
            </Button>
          </div>
        </Card>
      </main>
    </div>
  )
}
