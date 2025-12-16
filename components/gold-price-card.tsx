import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { TrendingUp, TrendingDown } from "lucide-react"

interface GoldPriceCardProps {
  title: string
  location: string
  buyPrice: string
  sellPrice: string
  change: string
  changePercent: string
  isUp: boolean
}

export function GoldPriceCard({
  title,
  location,
  buyPrice,
  sellPrice,
  change,
  changePercent,
  isUp,
}: GoldPriceCardProps) {
  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardHeader className="pb-3">
        <CardTitle className="text-sm md:text-base font-semibold">{title}</CardTitle>
        <p className="text-xs text-muted-foreground">{location}</p>
      </CardHeader>
      <CardContent className="space-y-2">
        <div className="flex justify-between text-xs md:text-sm">
          <span className="text-muted-foreground">Mua vào</span>
          <span className="font-semibold text-gold">{buyPrice}</span>
        </div>
        <div className="flex justify-between text-xs md:text-sm">
          <span className="text-muted-foreground">Bán ra</span>
          <span className="font-semibold text-gold">{sellPrice}</span>
        </div>
        <div className="flex items-center justify-between border-t pt-2">
          <div
            className={`flex items-center gap-1 text-xs md:text-sm font-medium ${isUp ? "text-green-up" : "text-red-down"}`}
          >
            {isUp ? (
              <TrendingUp className="h-3 w-3 md:h-4 md:w-4" />
            ) : (
              <TrendingDown className="h-3 w-3 md:h-4 md:w-4" />
            )}
            <span>{change}</span>
          </div>
          <span className={`text-xs md:text-sm font-medium ${isUp ? "text-green-up" : "text-red-down"}`}>
            {changePercent}
          </span>
        </div>
      </CardContent>
    </Card>
  )
}
