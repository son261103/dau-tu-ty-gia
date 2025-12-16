import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import Link from "next/link"
import { PageHero } from "@/components/page-hero"

export default function CryptoPage() {
  const cryptoPrices = [
    {
      name: "Bitcoin",
      symbol: "BTC",
      icon: "₿",
      price: "4,306.65",
      change24h: "+$56.59",
      changePercent: "+0.15%",
      isUp: true,
      marketCap: "$85.2B",
      volume: "$32.5B",
    },
    {
      name: "Ethereum",
      symbol: "ETH",
      icon: "Ξ",
      price: "2,234.12",
      change24h: "-$23.45",
      changePercent: "-0.40%",
      isUp: false,
      marketCap: "$268.4B",
      volume: "$15.2B",
    },
    {
      name: "Binance Coin",
      symbol: "BNB",
      icon: "BNB",
      price: "312.45",
      change24h: "-$5.67",
      changePercent: "-0.43%",
      isUp: false,
      marketCap: "$47.3B",
      volume: "$1.8B",
    },
    {
      name: "Cardano",
      symbol: "ADA",
      icon: "ADA",
      price: "0.52",
      change24h: "+$0.02",
      changePercent: "+0.25%",
      isUp: true,
      marketCap: "$18.2B",
      volume: "$420M",
    },
    {
      name: "Solana",
      symbol: "SOL",
      icon: "SOL",
      price: "98.75",
      change24h: "+$2.45",
      changePercent: "+0.35%",
      isUp: true,
      marketCap: "$42.1B",
      volume: "$2.3B",
    },
    {
      name: "Ripple",
      symbol: "XRP",
      icon: "XRP",
      price: "0.48",
      change24h: "-$0.01",
      changePercent: "-0.18%",
      isUp: false,
      marketCap: "$24.8B",
      volume: "$1.2B",
    },
    {
      name: "Polkadot",
      symbol: "DOT",
      icon: "DOT",
      price: "7.23",
      change24h: "+$0.15",
      changePercent: "+0.42%",
      isUp: true,
      marketCap: "$9.2B",
      volume: "$380M",
    },
    {
      name: "Dogecoin",
      symbol: "DOGE",
      icon: "Ð",
      price: "0.085",
      change24h: "+$0.003",
      changePercent: "+0.28%",
      isUp: true,
      marketCap: "$12.1B",
      volume: "$650M",
    },
    {
      name: "Tron",
      symbol: "TRX",
      icon: "TRX",
      price: "0.095",
      change24h: "-$0.002",
      changePercent: "-0.15%",
      isUp: false,
      marketCap: "$8.5B",
      volume: "$420M",
    },
    {
      name: "Litecoin",
      symbol: "LTC",
      icon: "Ł",
      price: "72.34",
      change24h: "+$1.23",
      changePercent: "+0.38%",
      isUp: true,
      marketCap: "$5.4B",
      volume: "$580M",
    },
    {
      name: "Chainlink",
      symbol: "LINK",
      icon: "LINK",
      price: "14.56",
      change24h: "-$0.34",
      changePercent: "-0.22%",
      isUp: false,
      marketCap: "$8.9B",
      volume: "$720M",
    },
    {
      name: "Stellar",
      symbol: "XLM",
      icon: "XLM",
      price: "0.125",
      change24h: "+$0.005",
      changePercent: "+0.45%",
      isUp: true,
      marketCap: "$3.6B",
      volume: "$280M",
    },
  ]

  return (
    <div className="min-h-screen bg-background text-foreground">
      <PageHero
        title="Giá Tiền Ảo Hôm Nay"
        subtitle="Cập nhật giá Bitcoin, Ethereum và các coin top. Theo dõi biến động 24h, vốn hóa và khối lượng."
        breadcrumbs={[{ label: "Trang chủ", href: "/" }, { label: "Tiền ảo" }]}
        meta="Cập nhật: 16/12/2025"
      />

      <main className="container mx-auto px-4 py-10 md:py-14">
        <div className="mb-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {cryptoPrices.slice(0, 4).map((crypto, index) => (
            <div key={index} className="rounded-2xl border border-border bg-card p-6 shadow-sm hover:shadow-md transition-shadow">
               <div className="flex items-start justify-between mb-4">
                 <div className="flex items-center gap-3">
                   <div className="flex h-10 w-10 items-center justify-center rounded-full bg-muted/40 text-base font-bold text-foreground">
                      {crypto.icon}
                   </div>
                   <div>
                     <p className="font-bold">{crypto.symbol}</p>
                     <p className="text-xs text-muted-foreground">{crypto.name}</p>
                   </div>
                 </div>
                 <span className={`text-xs font-medium px-2 py-1 rounded-full ${crypto.isUp ? "bg-primary/10 text-primary" : "bg-muted/40 text-muted-foreground"}`}>
                    {crypto.changePercent}
                 </span>
               </div>
               <div>
                 <p className="text-2xl font-bold">${crypto.price}</p>
                 <p className={`text-sm font-medium mt-1 ${crypto.isUp ? "text-green-up" : "text-red-down"}`}>
                    {crypto.change24h}
                 </p>
               </div>
            </div>
          ))}
        </div>

        <div className="grid gap-8 lg:grid-cols-4">
           <div className="lg:col-span-3">
              <div className="rounded-2xl border border-gray-100 bg-white shadow-sm overflow-hidden">
                <div className="border-b border-gray-100 px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-gray-50/50">
                    <h2 className="font-bold text-gray-900">Thị trường tiền điện tử</h2>
                    <Tabs defaultValue="all" className="w-full sm:w-auto">
                      <TabsList className="grid w-full grid-cols-4 sm:w-auto">
                        <TabsTrigger value="all">Tất cả</TabsTrigger>
                        <TabsTrigger value="defi">DeFi</TabsTrigger>
                        <TabsTrigger value="nft">NFT</TabsTrigger>
                        <TabsTrigger value="metaverse">Metaverse</TabsTrigger>
                      </TabsList>
                    </Tabs>
                </div>

                <div className="overflow-x-auto">
                    <Table>
                    <TableHeader>
                        <TableRow className="bg-white hover:bg-white border-gray-100">
                        <TableHead className="w-[60px] font-semibold text-gray-500">#</TableHead>
                        <TableHead className="min-w-[140px] font-semibold text-gray-900">Tên</TableHead>
                        <TableHead className="text-right min-w-[110px] font-semibold text-gray-600">Giá (USD)</TableHead>
                        <TableHead className="text-right min-w-[110px] font-semibold text-gray-600">24h</TableHead>
                        <TableHead className="text-right min-w-[110px] font-semibold text-gray-600">Vốn hóa</TableHead>
                        <TableHead className="text-right min-w-[110px] font-semibold text-gray-600">Khối lượng 24h</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {cryptoPrices.map((crypto, index) => (
                        <TableRow key={index} className="hover:bg-gray-50/50 border-gray-100 transition-colors">
                            <TableCell className="font-medium text-muted-foreground">{index + 1}</TableCell>
                            <TableCell>
                            <div className="flex items-center gap-3">
                                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-100 text-xs font-bold text-gray-700">
                                {crypto.icon}
                                </div>
                                <div>
                                <p className="font-semibold text-sm text-gray-900">{crypto.name}</p>
                                <p className="text-xs text-muted-foreground">{crypto.symbol}</p>
                                </div>
                            </div>
                            </TableCell>
                            <TableCell className="text-right">
                            <span className="font-mono font-semibold text-sm text-gray-900">${crypto.price}</span>
                            </TableCell>
                            <TableCell className="text-right">
                            <div className="flex flex-col items-end">
                                <span
                                className={`font-mono text-sm font-medium ${crypto.isUp ? "text-green-600" : "text-red-600"}`}
                                >
                                {crypto.change24h}
                                </span>
                                <span className={`text-xs ${crypto.isUp ? "text-green-600" : "text-red-600"}`}>
                                {crypto.changePercent}
                                </span>
                            </div>
                            </TableCell>
                            <TableCell className="text-right font-mono text-sm text-gray-600">
                            {crypto.marketCap}
                            </TableCell>
                            <TableCell className="text-right font-mono text-sm text-gray-600">
                            {crypto.volume}
                            </TableCell>
                        </TableRow>
                        ))}
                    </TableBody>
                    </Table>
                </div>
              </div>
           </div>

           <div className="lg:col-span-1 space-y-6">
             <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
                 <h3 className="font-bold text-gray-900 mb-4">Thông tin cơ bản</h3>
                 <div className="space-y-4 text-sm text-gray-600">
                    <p>
                        <strong>Tiền điện tử</strong> là tài sản kỹ thuật số được thiết kế để làm phương tiện trao đổi sử dụng mật mã học để đảm bảo các giao dịch.
                    </p>
                    <hr className="border-gray-100" />
                    <p className="text-xs text-muted-foreground">
                        Thị trường tiền điện tử hoạt động 24/7 và có tính biến động cao. Nhà đầu tư cần cân nhắc kỹ trước khi tham gia.
                    </p>
                 </div>
             </div>
             
             <div className="rounded-2xl border border-red-100 bg-red-50/50 p-6">
                <h3 className="font-bold text-red-900 mb-2">Cảnh báo rủi ro</h3>
                <ul className="space-y-2 text-sm text-red-800">
                    <li className="flex gap-2">⚠️ Biến động giá cực mạnh</li>
                    <li className="flex gap-2">⚠️ Rủi ro bảo mật ví</li>
                    <li className="flex gap-2">⚠️ Chưa được pháp luật bảo vệ đầy đủ</li>
                </ul>
             </div>
           </div>
        </div>
      </main>
    </div>
  )
}
