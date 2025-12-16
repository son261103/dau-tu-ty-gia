import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

interface ExchangeRate {
  currency: string
  code: string
  buy: string
  sell: string
  change: string
  changePercent: string
  isUp: boolean
}

interface ExchangeRateTableProps {
  title: string
  rates: ExchangeRate[]
}

export function ExchangeRateTable({ title, rates }: ExchangeRateTableProps) {
  return (
    <div className="rounded-lg border bg-card overflow-hidden">
      <div className="border-b bg-muted/50 px-4 md:px-6 py-3">
        <h2 className="text-base md:text-lg font-semibold">{title}</h2>
      </div>
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="min-w-[120px]">Ngoại tệ</TableHead>
              <TableHead className="text-right min-w-[100px]">Mua vào</TableHead>
              <TableHead className="text-right min-w-[100px]">Bán ra</TableHead>
              <TableHead className="text-right min-w-[100px]">Thay đổi</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {rates.map((rate, index) => (
              <TableRow key={index}>
                <TableCell className="font-medium">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-sm md:text-base">{rate.code}</span>
                    <span className="text-xs md:text-sm text-muted-foreground hidden sm:inline">{rate.currency}</span>
                  </div>
                </TableCell>
                <TableCell className="text-right font-mono text-sm md:text-base">{rate.buy}</TableCell>
                <TableCell className="text-right font-mono text-sm md:text-base">{rate.sell}</TableCell>
                <TableCell className="text-right">
                  <div className="flex flex-col items-end">
                    <span
                      className={`font-mono text-xs md:text-sm font-medium ${rate.isUp ? "text-green-up" : "text-red-down"}`}
                    >
                      {rate.change}
                    </span>
                    <span className={`text-xs ${rate.isUp ? "text-green-up" : "text-red-down"}`}>
                      {rate.changePercent}
                    </span>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
