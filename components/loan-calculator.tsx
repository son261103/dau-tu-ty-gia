"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

export function LoanCalculator() {
  const [loanAmount, setLoanAmount] = useState<number>(500000000)
  const [interestRate, setInterestRate] = useState<number>(8.5)
  const [loanTerm, setLoanTerm] = useState<number>(15)
  const [calculated, setCalculated] = useState(false)
  const [result, setResult] = useState({
    monthlyPayment: 0,
    totalPayment: 0,
    totalInterest: 0,
    schedule: [] as Array<{
      month: number
      payment: number
      principal: number
      interest: number
      balance: number
    }>,
  })

  const calculateLoan = () => {
    const monthlyRate = interestRate / 100 / 12
    const numberOfPayments = loanTerm * 12
    const monthlyPayment =
      (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, numberOfPayments)) /
      (Math.pow(1 + monthlyRate, numberOfPayments) - 1)

    let balance = loanAmount
    const schedule = []

    for (let month = 1; month <= numberOfPayments; month++) {
      const interestPayment = balance * monthlyRate
      const principalPayment = monthlyPayment - interestPayment
      balance -= principalPayment

      schedule.push({
        month,
        payment: monthlyPayment,
        principal: principalPayment,
        interest: interestPayment,
        balance: Math.max(0, balance),
      })
    }

    const totalPayment = monthlyPayment * numberOfPayments
    const totalInterest = totalPayment - loanAmount

    setResult({
      monthlyPayment,
      totalPayment,
      totalInterest,
      schedule,
    })
    setCalculated(true)
  }

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
    }).format(value)
  }

  return (
    <div className="space-y-6">
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">Thông tin khoản vay</h3>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="loanAmount">Số tiền vay (VNĐ)</Label>
            <Input
              id="loanAmount"
              type="number"
              value={loanAmount}
              onChange={(e) => setLoanAmount(Number(e.target.value))}
              placeholder="500,000,000"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="interestRate">Lãi suất (%/năm)</Label>
            <Input
              id="interestRate"
              type="number"
              step="0.1"
              value={interestRate}
              onChange={(e) => setInterestRate(Number(e.target.value))}
              placeholder="8.5"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="loanTerm">Thời hạn vay</Label>
            <Select value={loanTerm.toString()} onValueChange={(v) => setLoanTerm(Number(v))}>
              <SelectTrigger id="loanTerm">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="5">5 năm</SelectItem>
                <SelectItem value="10">10 năm</SelectItem>
                <SelectItem value="15">15 năm</SelectItem>
                <SelectItem value="20">20 năm</SelectItem>
                <SelectItem value="25">25 năm</SelectItem>
                <SelectItem value="30">30 năm</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="flex items-end">
            <Button onClick={calculateLoan} className="w-full bg-amber-600 hover:bg-amber-700">
              Tính toán
            </Button>
          </div>
        </div>
      </Card>

      {calculated && (
        <>
          <Card className="p-6">
            <h3 className="text-lg font-semibold mb-4">Kết quả tính toán</h3>
            <div className="grid gap-4 md:grid-cols-3">
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">Trả hàng tháng</p>
                <p className="text-2xl font-bold text-amber-600">{formatCurrency(result.monthlyPayment)}</p>
              </div>
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">Tổng tiền trả</p>
                <p className="text-2xl font-bold">{formatCurrency(result.totalPayment)}</p>
              </div>
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">Tổng tiền lãi</p>
                <p className="text-2xl font-bold text-red-600">{formatCurrency(result.totalInterest)}</p>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <h3 className="text-lg font-semibold mb-4">Bảng trả nợ hàng tháng (12 tháng đầu)</h3>
            <div className="overflow-x-auto rounded-lg border">
              <Table>
                <TableHeader>
                  <TableRow className="bg-amber-50">
                    <TableHead className="font-semibold">Tháng</TableHead>
                    <TableHead className="text-right font-semibold">Trả hàng tháng</TableHead>
                    <TableHead className="text-right font-semibold">Trả gốc</TableHead>
                    <TableHead className="text-right font-semibold">Trả lãi</TableHead>
                    <TableHead className="text-right font-semibold">Dư nợ còn lại</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {result.schedule.slice(0, 12).map((row) => (
                    <TableRow key={row.month} className="hover:bg-gray-50">
                      <TableCell className="font-medium">{row.month}</TableCell>
                      <TableCell className="text-right font-mono text-sm">{formatCurrency(row.payment)}</TableCell>
                      <TableCell className="text-right font-mono text-sm text-green-600">
                        {formatCurrency(row.principal)}
                      </TableCell>
                      <TableCell className="text-right font-mono text-sm text-red-600">
                        {formatCurrency(row.interest)}
                      </TableCell>
                      <TableCell className="text-right font-mono text-sm font-semibold">
                        {formatCurrency(row.balance)}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </Card>
        </>
      )}
    </div>
  )
}
