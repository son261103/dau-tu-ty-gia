import { Card, CardContent } from "@/components/ui/card"
import { TrendingUp, TrendingDown } from "lucide-react"

interface CryptoPriceCardProps {
  name: string
  symbol: string
  price: string
  change24h: string
  changePercent: string
  isUp: boolean
}

export function CryptoPriceCard({ name, symbol, price, change24h, changePercent, isUp }: CryptoPriceCardProps) {
  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardContent className="p-4">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm font-semibold">{symbol}</p>
            <p className="text-xs text-muted-foreground">{name}</p>
          </div>
          <div className={`flex items-center gap-1 text-xs ${isUp ? "text-green-up" : "text-red-down"}`}>
            {isUp ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
            <span className="font-medium">{changePercent}</span>
          </div>
        </div>
        <div className="mt-3">
          <p className="text-lg font-bold">${price}</p>
          <p className={`text-xs font-medium ${isUp ? "text-green-up" : "text-red-down"}`}>{change24h}</p>
        </div>
      </CardContent>
    </Card>
  )
}
