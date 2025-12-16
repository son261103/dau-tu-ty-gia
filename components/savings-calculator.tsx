"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Button } from "@/components/ui/button"

export function SavingsCalculator() {
  const [principal, setPrincipal] = useState<number>(100000000)
  const [interestRate, setInterestRate] = useState<number>(5.5)
  const [term, setTerm] = useState<number>(12)
  const [compoundFrequency, setCompoundFrequency] = useState<string>("monthly")
  const [calculated, setCalculated] = useState(false)
  const [result, setResult] = useState({
    totalAmount: 0,
    interestEarned: 0,
    effectiveRate: 0,
  })

  const calculateSavings = () => {
    let n = 12 // monthly by default
    if (compoundFrequency === "quarterly") n = 4
    if (compoundFrequency === "yearly") n = 1

    const r = interestRate / 100
    const t = term / 12
    const totalAmount = principal * Math.pow(1 + r / n, n * t)
    const interestEarned = totalAmount - principal
    const effectiveRate = (Math.pow(1 + r / n, n) - 1) * 100

    setResult({
      totalAmount,
      interestEarned,
      effectiveRate,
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
        <h3 className="text-lg font-semibold mb-4">Thông tin tiết kiệm</h3>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="principal">Số tiền gửi (VNĐ)</Label>
            <Input
              id="principal"
              type="number"
              value={principal}
              onChange={(e) => setPrincipal(Number(e.target.value))}
              placeholder="100,000,000"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="savingsRate">Lãi suất (%/năm)</Label>
            <Input
              id="savingsRate"
              type="number"
              step="0.1"
              value={interestRate}
              onChange={(e) => setInterestRate(Number(e.target.value))}
              placeholder="5.5"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="savingsTerm">Kỳ hạn (tháng)</Label>
            <Select value={term.toString()} onValueChange={(v) => setTerm(Number(v))}>
              <SelectTrigger id="savingsTerm">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="1">1 tháng</SelectItem>
                <SelectItem value="3">3 tháng</SelectItem>
                <SelectItem value="6">6 tháng</SelectItem>
                <SelectItem value="12">12 tháng</SelectItem>
                <SelectItem value="24">24 tháng</SelectItem>
                <SelectItem value="36">36 tháng</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="compound">Tần suất tính lãi</Label>
            <Select value={compoundFrequency} onValueChange={setCompoundFrequency}>
              <SelectTrigger id="compound">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="monthly">Hàng tháng</SelectItem>
                <SelectItem value="quarterly">Hàng quý</SelectItem>
                <SelectItem value="yearly">Hàng năm</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        <Button onClick={calculateSavings} className="w-full mt-4 bg-green-600 hover:bg-green-700">
          Tính toán
        </Button>
      </Card>

      {calculated && (
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">Kết quả tính toán</h3>
          <div className="grid gap-6 md:grid-cols-3">
            <div className="space-y-2 p-4 bg-green-50 rounded-lg">
              <p className="text-sm text-muted-foreground">Tổng tiền nhận được</p>
              <p className="text-2xl font-bold text-green-600">{formatCurrency(result.totalAmount)}</p>
            </div>
            <div className="space-y-2 p-4 bg-blue-50 rounded-lg">
              <p className="text-sm text-muted-foreground">Tiền lãi nhận được</p>
              <p className="text-2xl font-bold text-blue-600">{formatCurrency(result.interestEarned)}</p>
            </div>
            <div className="space-y-2 p-4 bg-amber-50 rounded-lg">
              <p className="text-sm text-muted-foreground">Lãi suất thực tế</p>
              <p className="text-2xl font-bold text-amber-600">{result.effectiveRate.toFixed(2)}%</p>
            </div>
          </div>

          <div className="mt-6 p-4 bg-gray-50 rounded-lg">
            <h4 className="font-semibold mb-2">Phân tích:</h4>
            <ul className="space-y-2 text-sm text-gray-700">
              <li>
                • Số tiền gốc: <span className="font-semibold">{formatCurrency(principal)}</span>
              </li>
              <li>
                • Thời gian gửi: <span className="font-semibold">{term} tháng</span>
              </li>
              <li>
                • Lãi suất danh nghĩa: <span className="font-semibold">{interestRate}% /năm</span>
              </li>
              <li>
                • Lãi suất thực tế sau khi tính lãi kép:{" "}
                <span className="font-semibold">{result.effectiveRate.toFixed(2)}% /năm</span>
              </li>
            </ul>
          </div>
        </Card>
      )}
    </div>
  )
}
