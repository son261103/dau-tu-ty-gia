"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Menu, Search, ChevronDown, Building2, Home, MapPin, Droplets, Wheat, Coins, TrendingUp, Building, Fuel, Package, BarChart3 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

export function SiteHeader() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null)

  return (
    <header className="z-50 w-full bg-background shadow-sm">
      {/* Top Search Bar */}
      <div className="bg-background">
        <div className="container mx-auto px-4">
          <div className="flex h-16 items-center justify-between gap-4">
            <Link href="/" className="flex items-center gap-2">
              <div className="bg-primary/10 p-1.5 rounded-lg">
                <TrendingUp className="h-6 w-6 text-primary" />
              </div>
              <span className="text-xl font-bold text-foreground tracking-tight">
                TaiSanDauTu<span className="text-primary">.com</span>
              </span>
            </Link>
            <div className="hidden md:flex flex-1 max-w-xl mx-8">
              <div className="relative w-full">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="Tìm kiếm giá vàng, tỷ giá, lãi suất..."
                  className="w-full pl-10 pr-4 h-10 bg-muted/40 border-transparent focus:bg-background focus:border-primary/20 transition-all rounded-full"
                />
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="icon" className="md:hidden">
                <Search className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="bg-background border-b border-border">
        <div className="container mx-auto px-4">
          <div className="flex h-12 items-center justify-between">
            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1">
              {/* Giá vàng */}
              <div
                className="relative group"
                onMouseEnter={() => setActiveDropdown("gia-vang")}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <button className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-muted-foreground hover:text-primary hover:bg-primary/10 rounded-md transition-colors">
                  Giá vàng
                  <ChevronDown className="h-3.5 w-3.5" />
                </button>
                {activeDropdown === "gia-vang" && (
                  <div className="absolute left-0 top-full pt-2">
                    <div className="w-[560px] rounded-lg bg-background shadow-xl border border-border overflow-hidden">
                      <div className="grid grid-cols-2 gap-px bg-border">
                        <div className="bg-background p-4 space-y-1">
                          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2">Trong nước</p>
                          <Link
                            href="/gia-vang"
                            className="flex items-center gap-3 px-3 py-2 text-sm text-muted-foreground hover:bg-primary/10 hover:text-primary rounded-md transition-colors font-medium"
                          >
                            <TrendingUp className="h-4 w-4 text-primary" />
                            Giá vàng trong nước
                          </Link>
                          <Link
                            href="/gia-vang/sjc"
                            className="flex items-center gap-3 px-3 py-2 text-sm text-muted-foreground hover:bg-primary/10 hover:text-primary rounded-md transition-colors"
                          >
                            Giá vàng SJC
                          </Link>
                          <Link
                            href="/gia-vang/doji"
                            className="flex items-center gap-3 px-3 py-2 text-sm text-muted-foreground hover:bg-primary/10 hover:text-primary rounded-md transition-colors"
                          >
                            Giá vàng DOJI
                          </Link>
                          <Link
                            href="/gia-vang/pnj"
                            className="flex items-center gap-3 px-3 py-2 text-sm text-muted-foreground hover:bg-primary/10 hover:text-primary rounded-md transition-colors"
                          >
                            Giá vàng PNJ
                          </Link>
                        </div>
                        <div className="bg-background p-4 space-y-1">
                          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2">Thế giới</p>
                          <Link
                            href="/gia-vang/the-gioi"
                            className="block px-3 py-2 text-sm text-muted-foreground hover:bg-primary/10 hover:text-primary rounded-md transition-colors"
                          >
                            Giá vàng thế giới
                          </Link>
                          <Link
                            href="/gia-vang/bieu-do"
                            className="block px-3 py-2 text-sm text-muted-foreground hover:bg-primary/10 hover:text-primary rounded-md transition-colors"
                          >
                            Biểu đồ giá vàng
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Tỷ giá ngân hàng */}
              <div
                className="relative group"
                onMouseEnter={() => setActiveDropdown("ty-gia")}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <button className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-gray-700 hover:text-primary hover:bg-amber-50 rounded-md transition-colors">
                  Tỷ giá NH
                  <ChevronDown className="h-3.5 w-3.5" />
                </button>
                {activeDropdown === "ty-gia" && (
                  <div className="absolute left-0 top-full pt-2">
                    <div className="w-[1050px] rounded-xl bg-white shadow-2xl border overflow-hidden">
                      <div className="p-6">
                        <p className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-4">
                          Ngân hàng phổ biến
                        </p>
                        <div className="grid grid-cols-4 gap-4 mb-6">
                          <Link
                            href="/ty-gia/vietcombank"
                            className="flex items-center gap-3 px-3 py-3 text-sm text-gray-800 hover:bg-amber-50 hover:text-primary rounded-xl transition-all font-semibold border border-gray-100 hover:border-amber-200 shadow-sm hover:shadow-md"
                          >
                            <Image src="https://api.vietqr.io/img/VCB.png" alt="Vietcombank" width={80} height={40} className="rounded object-contain h-8 w-auto" />
                            Vietcombank
                          </Link>
                          <Link
                            href="/ty-gia/acb"
                            className="flex items-center gap-3 px-3 py-3 text-sm text-gray-800 hover:bg-amber-50 hover:text-primary rounded-xl transition-all font-semibold border border-gray-100 hover:border-amber-200 shadow-sm hover:shadow-md"
                          >
                            <Image src="https://api.vietqr.io/img/ACB.png" alt="ACB" width={80} height={40} className="rounded object-contain h-8 w-auto" />
                            ACB
                          </Link>
                          <Link
                            href="/ty-gia/bidv"
                            className="flex items-center gap-3 px-3 py-3 text-sm text-gray-800 hover:bg-amber-50 hover:text-primary rounded-xl transition-all font-semibold border border-gray-100 hover:border-amber-200 shadow-sm hover:shadow-md"
                          >
                            <Image src="https://api.vietqr.io/img/BIDV.png" alt="BIDV" width={80} height={40} className="rounded object-contain h-8 w-auto" />
                            BIDV
                          </Link>
                          <Link
                            href="/ty-gia/techcombank"
                            className="flex items-center gap-3 px-3 py-3 text-sm text-gray-800 hover:bg-amber-50 hover:text-primary rounded-xl transition-all font-semibold border border-gray-100 hover:border-amber-200 shadow-sm hover:shadow-md"
                          >
                            <Image src="https://api.vietqr.io/img/TCB.png" alt="Techcombank" width={80} height={40} className="rounded object-contain h-8 w-auto" />
                            Techcombank
                          </Link>
                        </div>
                        <div className="pt-6 border-t grid grid-cols-4 gap-x-4 gap-y-3">
                          <Link
                            href="/ty-gia/abbank"
                            className="flex items-center gap-3 px-3 py-2 text-sm text-gray-700 hover:bg-amber-50 hover:text-primary rounded-lg transition-colors font-medium"
                          >
                            <Image src="https://api.vietqr.io/img/ABB.png" alt="ABBank" width={60} height={30} className="rounded object-contain h-7 w-auto" />
                            ABBank
                          </Link>
                          <Link
                            href="/ty-gia/agribank"
                            className="flex items-center gap-3 px-3 py-2 text-sm text-gray-700 hover:bg-amber-50 hover:text-primary rounded-lg transition-colors font-medium"
                          >
                            <Image src="https://api.vietqr.io/img/VBA.png" alt="Agribank" width={60} height={30} className="rounded object-contain h-7 w-auto" />
                            Agribank
                          </Link>
                          <Link
                            href="/ty-gia/ban-viet"
                            className="flex items-center gap-3 px-3 py-2 text-sm text-gray-700 hover:bg-amber-50 hover:text-primary rounded-lg transition-colors font-medium"
                          >
                            <Image src="https://api.vietqr.io/img/VCCB.png" alt="Bản Việt" width={60} height={30} className="rounded object-contain h-7 w-auto" />
                            Bản Việt
                          </Link>
                          <Link
                            href="/ty-gia/bao-viet-bank"
                            className="flex items-center gap-3 px-3 py-2 text-sm text-gray-700 hover:bg-amber-50 hover:text-primary rounded-lg transition-colors font-medium"
                          >
                            <Image src="https://api.vietqr.io/img/BVB.png" alt="Bảo Việt" width={60} height={30} className="rounded object-contain h-7 w-auto" />
                            Bảo Việt
                          </Link>
                          <Link
                            href="/ty-gia/eximbank"
                            className="flex items-center gap-3 px-3 py-2 text-sm text-gray-700 hover:bg-amber-50 hover:text-primary rounded-lg transition-colors font-medium"
                          >
                            <Image src="https://api.vietqr.io/img/EIB.png" alt="Eximbank" width={60} height={30} className="rounded object-contain h-7 w-auto" />
                            Eximbank
                          </Link>
                          <Link
                            href="/ty-gia/gpbank"
                            className="flex items-center gap-3 px-3 py-2 text-sm text-gray-700 hover:bg-amber-50 hover:text-primary rounded-lg transition-colors font-medium"
                          >
                            <Image src="https://api.vietqr.io/img/GPB.png" alt="GPBank" width={60} height={30} className="rounded object-contain h-7 w-auto" />
                            GPBank
                          </Link>
                          <Link
                            href="/ty-gia/hdbank"
                            className="flex items-center gap-3 px-3 py-2 text-sm text-gray-700 hover:bg-amber-50 hover:text-primary rounded-lg transition-colors font-medium"
                          >
                            <Image src="https://api.vietqr.io/img/HDB.png" alt="HDBank" width={60} height={30} className="rounded object-contain h-7 w-auto" />
                            HDBank
                          </Link>
                          <Link
                            href="/ty-gia/hong-leong"
                            className="flex items-center gap-3 px-3 py-2 text-sm text-gray-700 hover:bg-amber-50 hover:text-primary rounded-lg transition-colors font-medium"
                          >
                            <Image src="https://api.vietqr.io/img/HLBVN.png" alt="Hong Leong" width={60} height={30} className="rounded object-contain h-7 w-auto" />
                            Hong Leong
                          </Link>
                          <Link
                            href="/ty-gia/mb"
                            className="flex items-center gap-3 px-3 py-2 text-sm text-gray-700 hover:bg-amber-50 hover:text-primary rounded-lg transition-colors font-medium"
                          >
                            <Image src="https://api.vietqr.io/img/MB.png" alt="MB" width={60} height={30} className="rounded object-contain h-7 w-auto" />
                            MB
                          </Link>
                          <Link
                            href="/ty-gia/msb"
                            className="flex items-center gap-3 px-3 py-2 text-sm text-gray-700 hover:bg-amber-50 hover:text-primary rounded-lg transition-colors font-medium"
                          >
                            <Image src="https://api.vietqr.io/img/MSB.png" alt="MSB" width={60} height={30} className="rounded object-contain h-7 w-auto" />
                            MSB
                          </Link>
                          <Link
                            href="/ty-gia/ncb"
                            className="flex items-center gap-3 px-3 py-2 text-sm text-gray-700 hover:bg-amber-50 hover:text-primary rounded-lg transition-colors font-medium"
                          >
                            <Image src="https://api.vietqr.io/img/NCB.png" alt="NCB" width={60} height={30} className="rounded object-contain h-7 w-auto" />
                            NCB
                          </Link>
                          <Link
                            href="/ty-gia/ocb"
                            className="flex items-center gap-3 px-3 py-2 text-sm text-gray-700 hover:bg-amber-50 hover:text-primary rounded-lg transition-colors font-medium"
                          >
                            <Image src="https://api.vietqr.io/img/OCB.png" alt="OCB" width={60} height={30} className="rounded object-contain h-7 w-auto" />
                            OCB
                          </Link>
                          <Link
                            href="/ty-gia/oceanbank"
                            className="flex items-center gap-3 px-3 py-2 text-sm text-gray-700 hover:bg-amber-50 hover:text-primary rounded-lg transition-colors font-medium"
                          >
                            <Image src="https://api.vietqr.io/img/OCEANBANK.png" alt="OceanBank" width={60} height={30} className="rounded object-contain h-7 w-auto" />
                            OceanBank
                          </Link>
                          <Link
                            href="/ty-gia/pgbank"
                            className="flex items-center gap-3 px-3 py-2 text-sm text-gray-700 hover:bg-amber-50 hover:text-primary rounded-lg transition-colors font-medium"
                          >
                            <Image src="https://api.vietqr.io/img/PGB.png" alt="PGBank" width={60} height={30} className="rounded object-contain h-7 w-auto" />
                            PGBank
                          </Link>
                          <Link
                            href="/ty-gia/scb"
                            className="flex items-center gap-3 px-3 py-2 text-sm text-gray-700 hover:bg-amber-50 hover:text-primary rounded-lg transition-colors font-medium"
                          >
                            <Image src="https://api.vietqr.io/img/SCB.png" alt="SCB" width={60} height={30} className="rounded object-contain h-7 w-auto" />
                            SCB
                          </Link>
                          <Link
                            href="/ty-gia/seabank"
                            className="flex items-center gap-3 px-3 py-2 text-sm text-gray-700 hover:bg-amber-50 hover:text-primary rounded-lg transition-colors font-medium"
                          >
                            <Image src="https://api.vietqr.io/img/SEAB.png" alt="SeABank" width={60} height={30} className="rounded object-contain h-7 w-auto" />
                            SeABank
                          </Link>
                          <Link
                            href="/ty-gia/shb"
                            className="flex items-center gap-3 px-3 py-2 text-sm text-gray-700 hover:bg-amber-50 hover:text-primary rounded-lg transition-colors font-medium"
                          >
                            <Image src="https://api.vietqr.io/img/SHB.png" alt="SHB" width={60} height={30} className="rounded object-contain h-7 w-auto" />
                            SHB
                          </Link>
                          <Link
                            href="/ty-gia/tpbank"
                            className="flex items-center gap-3 px-3 py-2 text-sm text-gray-700 hover:bg-amber-50 hover:text-primary rounded-lg transition-colors font-medium"
                          >
                            <Image src="https://api.vietqr.io/img/TPB.png" alt="TPBank" width={60} height={30} className="rounded object-contain h-7 w-auto" />
                            TPBank
                          </Link>
                          <Link
                            href="/ty-gia/vietinbank"
                            className="flex items-center gap-3 px-3 py-2 text-sm text-gray-700 hover:bg-amber-50 hover:text-primary rounded-lg transition-colors font-medium"
                          >
                            <Image src="https://api.vietqr.io/img/ICB.png" alt="VietinBank" width={60} height={30} className="rounded object-contain h-7 w-auto" />
                            VietinBank
                          </Link>
                          <Link
                            href="/ty-gia/vpbank"
                            className="flex items-center gap-3 px-3 py-2 text-sm text-gray-700 hover:bg-amber-50 hover:text-primary rounded-lg transition-colors font-medium"
                          >
                            <Image src="https://api.vietqr.io/img/VPB.png" alt="VPBank" width={60} height={30} className="rounded object-contain h-7 w-auto" />
                            VPBank
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Ngoại tệ */}
              <div
                className="relative group"
                onMouseEnter={() => setActiveDropdown("ngoai-te")}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <button className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-gray-700 hover:text-primary hover:bg-amber-50 rounded-md transition-colors">
                  Ngoại tệ
                  <ChevronDown className="h-3.5 w-3.5" />
                </button>
                {activeDropdown === "ngoai-te" && (
                  <div className="absolute left-0 top-full pt-2">
                    <div className="w-[500px] rounded-lg bg-white shadow-xl border overflow-hidden">
                      <div className="grid grid-cols-2 gap-px bg-gray-100">
                        <div className="bg-white p-4 space-y-1">
                          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Phổ biến</p>
                          <Link
                            href="/ngoai-te"
                            className="flex items-center gap-3 px-3 py-2 text-sm text-gray-700 hover:bg-amber-50 hover:text-primary rounded-md transition-colors font-medium"
                          >
                            <TrendingUp className="h-4 w-4 text-green-500" />
                            Tổng hợp tỷ giá
                          </Link>
                          <Link
                            href="/ngoai-te/usd"
                            className="flex items-center gap-3 px-3 py-2 text-sm text-gray-700 hover:bg-amber-50 hover:text-primary rounded-md transition-colors"
                          >
                            <Image src="https://flagcdn.com/w40/us.png" alt="USD" width={24} height={16} className="object-cover h-4 w-6 rounded-sm shadow-sm" />
                            USD - Đô la Mỹ
                          </Link>
                          <Link
                            href="/ngoai-te/eur"
                            className="flex items-center gap-3 px-3 py-2 text-sm text-gray-700 hover:bg-amber-50 hover:text-primary rounded-md transition-colors"
                          >
                            <Image src="https://flagcdn.com/w40/eu.png" alt="EUR" width={24} height={16} className="object-cover h-4 w-6 rounded-sm shadow-sm" />
                            EUR - Euro
                          </Link>
                          <Link
                            href="/ngoai-te/gbp"
                            className="flex items-center gap-3 px-3 py-2 text-sm text-gray-700 hover:bg-amber-50 hover:text-primary rounded-md transition-colors"
                          >
                            <Image src="https://flagcdn.com/w40/gb.png" alt="GBP" width={24} height={16} className="object-cover h-4 w-6 rounded-sm shadow-sm" />
                            GBP - Bảng Anh
                          </Link>
                        </div>
                        <div className="bg-white p-4 space-y-1">
                          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Châu Á</p>
                          <Link
                            href="/ngoai-te/jpy"
                            className="flex items-center gap-3 px-3 py-2 text-sm text-gray-700 hover:bg-amber-50 hover:text-primary rounded-md transition-colors"
                          >
                            <Image src="https://flagcdn.com/w40/jp.png" alt="JPY" width={24} height={16} className="object-cover h-4 w-6 rounded-sm shadow-sm" />
                            JPY - Yên Nhật
                          </Link>
                          <Link
                            href="/ngoai-te/cny"
                            className="flex items-center gap-3 px-3 py-2 text-sm text-gray-700 hover:bg-amber-50 hover:text-primary rounded-md transition-colors"
                          >
                            <Image src="https://flagcdn.com/w40/cn.png" alt="CNY" width={24} height={16} className="object-cover h-4 w-6 rounded-sm shadow-sm" />
                            CNY - Nhân dân tệ
                          </Link>
                          <Link
                            href="/ngoai-te/krw"
                            className="flex items-center gap-3 px-3 py-2 text-sm text-gray-700 hover:bg-amber-50 hover:text-primary rounded-md transition-colors"
                          >
                            <Image src="https://flagcdn.com/w40/kr.png" alt="KRW" width={24} height={16} className="object-cover h-4 w-6 rounded-sm shadow-sm" />
                            KRW - Won Hàn Quốc
                          </Link>
                          <Link
                            href="/ngoai-te/thb"
                            className="flex items-center gap-3 px-3 py-2 text-sm text-gray-700 hover:bg-amber-50 hover:text-primary rounded-md transition-colors"
                          >
                            <Image src="https://flagcdn.com/w40/th.png" alt="THB" width={24} height={16} className="object-cover h-4 w-6 rounded-sm shadow-sm" />
                            THB - Baht Thái
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Lãi suất */}
              <div
                className="relative group"
                onMouseEnter={() => setActiveDropdown("lai-suat")}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <button className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-gray-700 hover:text-primary hover:bg-amber-50 rounded-md transition-colors">
                  Lãi suất
                  <ChevronDown className="h-3.5 w-3.5" />
                </button>
                {activeDropdown === "lai-suat" && (
                  <div className="absolute left-0 top-full pt-2">
                    <div className="w-[500px] rounded-lg bg-white shadow-xl border overflow-hidden">
                      <div className="grid grid-cols-2 gap-px bg-gray-100">
                        <div className="bg-white p-4 space-y-1">
                          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
                            Lãi suất tiết kiệm
                          </p>
                          <Link
                            href="/lai-suat"
                            className="flex items-center gap-3 px-3 py-2 text-sm text-gray-700 hover:bg-amber-50 hover:text-primary rounded-md transition-colors font-medium"
                          >
                            <BarChart3 className="h-4 w-4 text-blue-500" />
                            So sánh lãi suất
                          </Link>
                          <Link
                            href="/lai-suat/vietcombank"
                            className="flex items-center gap-3 px-3 py-2 text-sm text-gray-700 hover:bg-amber-50 hover:text-primary rounded-md transition-colors"
                          >
                            <Image src="https://api.vietqr.io/img/VCB.png" alt="VCB" width={30} height={15} className="object-contain h-5 w-auto" />
                            Lãi suất Vietcombank
                          </Link>
                          <Link
                            href="/lai-suat/acb"
                            className="flex items-center gap-3 px-3 py-2 text-sm text-gray-700 hover:bg-amber-50 hover:text-primary rounded-md transition-colors"
                          >
                            <Image src="https://api.vietqr.io/img/ACB.png" alt="ACB" width={30} height={15} className="object-contain h-5 w-auto" />
                            Lãi suất ACB
                          </Link>
                          <Link
                            href="/lai-suat/bidv"
                            className="flex items-center gap-3 px-3 py-2 text-sm text-gray-700 hover:bg-amber-50 hover:text-primary rounded-md transition-colors"
                          >
                            <Image src="https://api.vietqr.io/img/BIDV.png" alt="BIDV" width={30} height={15} className="object-contain h-5 w-auto" />
                            Lãi suất BIDV
                          </Link>
                        </div>
                        <div className="bg-white p-4 space-y-1">
                          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Công cụ</p>
                          <Link
                            href="/cong-cu/tinh-lai-vay"
                            className="block px-3 py-2 text-sm text-gray-700 hover:bg-amber-50 hover:text-primary rounded-md transition-colors"
                          >
                            Tính lãi vay
                          </Link>
                          <Link
                            href="/cong-cu/tinh-lai-suat"
                            className="block px-3 py-2 text-sm text-gray-700 hover:bg-amber-50 hover:text-primary rounded-md transition-colors"
                          >
                            Tính lãi tiết kiệm
                          </Link>
                          <Link
                            href="/cong-cu/so-sanh-lai-suat"
                            className="block px-3 py-2 text-sm text-gray-700 hover:bg-amber-50 hover:text-primary rounded-md transition-colors"
                          >
                            So sánh lãi suất
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Tiền ảo */}
              <div
                className="relative group"
                onMouseEnter={() => setActiveDropdown("tien-ao")}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <button className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-gray-700 hover:text-primary hover:bg-amber-50 rounded-md transition-colors">
                  Tiền ảo
                  <ChevronDown className="h-3.5 w-3.5" />
                </button>
                {activeDropdown === "tien-ao" && (
                  <div className="absolute left-0 top-full pt-2">
                    <div className="w-[500px] rounded-lg bg-white shadow-xl border overflow-hidden">
                      <div className="grid grid-cols-2 gap-px bg-gray-100">
                        <div className="bg-white p-4 space-y-1">
                          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Top Coins</p>
                          <Link
                            href="/tien-ao"
                            className="flex items-center gap-3 px-3 py-2 text-sm text-gray-700 hover:bg-amber-50 hover:text-primary rounded-md transition-colors font-medium"
                          >
                            <Coins className="h-4 w-4 text-purple-500" />
                            Tổng hợp giá crypto
                          </Link>
                          <Link
                            href="/tien-ao/bitcoin"
                            className="flex items-center gap-3 px-3 py-2 text-sm text-gray-700 hover:bg-amber-50 hover:text-primary rounded-md transition-colors"
                          >
                            <Image src="https://cryptologos.cc/logos/bitcoin-btc-logo.png" alt="BTC" width={20} height={20} className="object-contain h-5 w-5" />
                            Bitcoin (BTC)
                          </Link>
                          <Link
                            href="/tien-ao/ethereum"
                            className="flex items-center gap-3 px-3 py-2 text-sm text-gray-700 hover:bg-amber-50 hover:text-primary rounded-md transition-colors"
                          >
                            <Image src="https://cryptologos.cc/logos/ethereum-eth-logo.png" alt="ETH" width={20} height={20} className="object-contain h-5 w-5" />
                            Ethereum (ETH)
                          </Link>
                          <Link
                            href="/tien-ao/usdt"
                            className="flex items-center gap-3 px-3 py-2 text-sm text-gray-700 hover:bg-amber-50 hover:text-primary rounded-md transition-colors"
                          >
                            <Image src="https://cryptologos.cc/logos/tether-usdt-logo.png" alt="USDT" width={20} height={20} className="object-contain h-5 w-5" />
                            Tether (USDT)
                          </Link>
                        </div>
                        <div className="bg-white p-4 space-y-1">
                          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Phổ biến</p>
                          <Link
                            href="/tien-ao/bnb"
                            className="flex items-center gap-3 px-3 py-2 text-sm text-gray-700 hover:bg-amber-50 hover:text-primary rounded-md transition-colors"
                          >
                            <Image src="https://cryptologos.cc/logos/bnb-bnb-logo.png" alt="BNB" width={20} height={20} className="object-contain h-5 w-5" />
                            BNB
                          </Link>
                          <Link
                            href="/tien-ao/xrp"
                            className="flex items-center gap-3 px-3 py-2 text-sm text-gray-700 hover:bg-amber-50 hover:text-primary rounded-md transition-colors"
                          >
                            <Image src="https://cryptologos.cc/logos/xrp-xrp-logo.png" alt="XRP" width={20} height={20} className="object-contain h-5 w-5" />
                            XRP (Ripple)
                          </Link>
                          <Link
                            href="/tien-ao/solana"
                            className="flex items-center gap-3 px-3 py-2 text-sm text-gray-700 hover:bg-amber-50 hover:text-primary rounded-md transition-colors"
                          >
                            <Image src="https://cryptologos.cc/logos/solana-sol-logo.png" alt="SOL" width={20} height={20} className="object-contain h-5 w-5" />
                            Solana (SOL)
                          </Link>
                          <Link
                            href="/tien-ao/dogecoin"
                            className="flex items-center gap-3 px-3 py-2 text-sm text-gray-700 hover:bg-amber-50 hover:text-primary rounded-md transition-colors"
                          >
                            <Image src="https://cryptologos.cc/logos/dogecoin-doge-logo.png" alt="DOGE" width={20} height={20} className="object-contain h-5 w-5" />
                            Dogecoin (DOGE)
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Bất động sản */}
              <div
                className="relative group"
                onMouseEnter={() => setActiveDropdown("bat-dong-san")}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <button className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-gray-700 hover:text-primary hover:bg-amber-50 rounded-md transition-colors">
                  Bất động sản
                  <ChevronDown className="h-3.5 w-3.5" />
                </button>
                {activeDropdown === "bat-dong-san" && (
                  <div className="absolute left-0 top-full pt-2">
                    <div className="w-[500px] rounded-lg bg-white shadow-xl border overflow-hidden">
                      <div className="grid grid-cols-2 gap-px bg-gray-100">
                        <div className="bg-white p-4 space-y-1">
                          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Loại hình</p>
                          <Link
                            href="/bat-dong-san/tong-quan"
                            className="flex items-center gap-3 px-3 py-2 text-sm text-gray-700 hover:bg-amber-50 hover:text-primary rounded-md transition-colors font-medium"
                          >
                            <BarChart3 className="h-4 w-4 text-blue-500" />
                            Tổng quan thị trường
                          </Link>
                          <Link
                            href="/bat-dong-san/biet-thu"
                            className="flex items-center gap-3 px-3 py-2 text-sm text-gray-700 hover:bg-amber-50 hover:text-primary rounded-md transition-colors"
                          >
                            <Home className="h-4 w-4 text-indigo-500" />
                            Biệt thự
                          </Link>
                          <Link
                            href="/bat-dong-san/can-ho-chung-cu"
                            className="flex items-center gap-3 px-3 py-2 text-sm text-gray-700 hover:bg-amber-50 hover:text-primary rounded-md transition-colors"
                          >
                            <Building className="h-4 w-4 text-orange-500" />
                            Căn hộ chung cư
                          </Link>
                          <Link
                            href="/bat-dong-san/nha-pho"
                            className="flex items-center gap-3 px-3 py-2 text-sm text-gray-700 hover:bg-amber-50 hover:text-primary rounded-md transition-colors"
                          >
                            <Building2 className="h-4 w-4 text-emerald-500" />
                            Nhà mặt phố
                          </Link>
                        </div>
                        <div className="bg-white p-4 space-y-1">
                          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Khu vực</p>
                          <Link
                            href="/bat-dong-san/ha-noi"
                            className="flex items-center gap-3 px-3 py-2 text-sm text-gray-700 hover:bg-amber-50 hover:text-primary rounded-md transition-colors"
                          >
                            <MapPin className="h-4 w-4 text-red-500" />
                            Hà Nội
                          </Link>
                          <Link
                            href="/bat-dong-san/ho-chi-minh"
                            className="flex items-center gap-3 px-3 py-2 text-sm text-gray-700 hover:bg-amber-50 hover:text-primary rounded-md transition-colors"
                          >
                            <MapPin className="h-4 w-4 text-red-500" />
                            TP. Hồ Chí Minh
                          </Link>
                          <Link
                            href="/bat-dong-san/da-nang"
                            className="flex items-center gap-3 px-3 py-2 text-sm text-gray-700 hover:bg-amber-50 hover:text-primary rounded-md transition-colors"
                          >
                            <MapPin className="h-4 w-4 text-red-500" />
                            Đà Nẵng
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Hàng hóa */}
              <div
                className="relative group"
                onMouseEnter={() => setActiveDropdown("hang-hoa")}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <button className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-gray-700 hover:text-primary hover:bg-amber-50 rounded-md transition-colors">
                  Hàng hóa
                  <ChevronDown className="h-3.5 w-3.5" />
                </button>
                {activeDropdown === "hang-hoa" && (
                  <div className="absolute left-0 top-full pt-2">
                    <div className="w-[400px] rounded-lg bg-white shadow-xl border overflow-hidden">
                      <div className="p-4 space-y-1">
                        <Link
                          href="/hang-hoa"
                          className="flex items-center gap-3 px-3 py-2 text-sm text-gray-700 hover:bg-amber-50 hover:text-primary rounded-md transition-colors font-medium"
                        >
                          <Package className="h-4 w-4 text-blue-500" />
                          Tổng hợp hàng hóa
                        </Link>
                        <Link
                          href="/hang-hoa/xang-dau"
                          className="flex items-center gap-3 px-3 py-2 text-sm text-gray-700 hover:bg-amber-50 hover:text-primary rounded-md transition-colors"
                        >
                          <Fuel className="h-4 w-4 text-amber-500" />
                          Giá xăng dầu
                        </Link>
                        <Link
                          href="/hang-hoa/dau-tho"
                          className="flex items-center gap-3 px-3 py-2 text-sm text-gray-700 hover:bg-amber-50 hover:text-primary rounded-md transition-colors"
                        >
                          <Droplets className="h-4 w-4 text-gray-700" />
                          Dầu thô
                        </Link>
                        <Link
                          href="/hang-hoa/nong-san"
                          className="flex items-center gap-3 px-3 py-2 text-sm text-gray-700 hover:bg-amber-50 hover:text-primary rounded-md transition-colors"
                        >
                          <Wheat className="h-4 w-4 text-yellow-500" />
                          Nông sản
                        </Link>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Tin tức - No dropdown */}
              <Link
                href="/tin-tuc"
                className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-gray-700 hover:text-primary hover:bg-amber-50 rounded-md transition-colors"
              >
                Tin tức
              </Link>
            </nav>

            {/* Mobile Menu Button */}
            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild className="lg:hidden">
                <Button variant="ghost" size="icon">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-[300px] overflow-y-auto">
                <SheetHeader>
                  <SheetTitle>Menu</SheetTitle>
                </SheetHeader>
                <div className="mt-6">
                  <Accordion type="single" collapsible className="w-full">
                    <AccordionItem value="gia-vang">
                      <AccordionTrigger>Giá vàng</AccordionTrigger>
                      <AccordionContent>
                        <div className="space-y-2 pl-4">
                          <Link href="/gia-vang" className="block py-2 text-sm hover:text-primary">
                            Giá vàng trong nước
                          </Link>
                          <Link href="/gia-vang/sjc" className="block py-2 text-sm hover:text-primary">
                            Giá vàng SJC
                          </Link>
                          <Link href="/gia-vang/doji" className="block py-2 text-sm hover:text-primary">
                            Giá vàng DOJI
                          </Link>
                          <Link href="/gia-vang/pnj" className="block py-2 text-sm hover:text-primary">
                            Giá vàng PNJ
                          </Link>
                        </div>
                      </AccordionContent>
                    </AccordionItem>

                    <AccordionItem value="ty-gia">
                      <AccordionTrigger>Tỷ giá ngân hàng</AccordionTrigger>
                      <AccordionContent>
                        <div className="space-y-2 pl-4">
                          <Link href="/ty-gia/vietcombank" className="block py-2 text-sm hover:text-primary">
                            Vietcombank
                          </Link>
                          <Link href="/ty-gia/acb" className="block py-2 text-sm hover:text-primary">
                            ACB
                          </Link>
                          <Link href="/ty-gia/bidv" className="block py-2 text-sm hover:text-primary">
                            BIDV
                          </Link>
                          <Link href="/ty-gia/techcombank" className="block py-2 text-sm hover:text-primary">
                            Techcombank
                          </Link>
                        </div>
                      </AccordionContent>
                    </AccordionItem>

                    <AccordionItem value="ngoai-te">
                      <AccordionTrigger>Ngoại tệ</AccordionTrigger>
                      <AccordionContent>
                        <div className="space-y-2 pl-4">
                          <Link href="/ngoai-te" className="block py-2 text-sm hover:text-primary">
                            Tổng hợp tỷ giá
                          </Link>
                          <Link href="/ngoai-te/usd" className="block py-2 text-sm hover:text-primary">
                            USD - Đô la Mỹ
                          </Link>
                          <Link href="/ngoai-te/eur" className="block py-2 text-sm hover:text-primary">
                            EUR - Euro
                          </Link>
                          <Link href="/ngoai-te/gbp" className="block py-2 text-sm hover:text-primary">
                            GBP - Bảng Anh
                          </Link>
                          <Link href="/ngoai-te/jpy" className="block py-2 text-sm hover:text-primary">
                            JPY - Yên Nhật
                          </Link>
                          <Link href="/ngoai-te/cny" className="block py-2 text-sm hover:text-primary">
                            CNY - Nhân dân tệ
                          </Link>
                          <Link href="/ngoai-te/krw" className="block py-2 text-sm hover:text-primary">
                            KRW - Won Hàn Quốc
                          </Link>
                          <Link href="/ngoai-te/thb" className="block py-2 text-sm hover:text-primary">
                            THB - Baht Thái
                          </Link>
                        </div>
                      </AccordionContent>
                    </AccordionItem>

                    <AccordionItem value="lai-suat">
                      <AccordionTrigger>Lãi suất</AccordionTrigger>
                      <AccordionContent>
                        <div className="space-y-2 pl-4">
                          <Link href="/lai-suat" className="block py-2 text-sm hover:text-primary">
                            So sánh lãi suất
                          </Link>
                          <Link href="/lai-suat/vietcombank" className="block py-2 text-sm hover:text-primary">
                            Lãi suất Vietcombank
                          </Link>
                          <Link href="/lai-suat/acb" className="block py-2 text-sm hover:text-primary">
                            Lãi suất ACB
                          </Link>
                          <Link href="/lai-suat/techcombank" className="block py-2 text-sm hover:text-primary">
                            Lãi suất Techcombank
                          </Link>
                          <Link href="/lai-suat/vay-tieu-dung" className="block py-2 text-sm hover:text-primary">
                            Vay tiêu dùng
                          </Link>
                          <Link href="/lai-suat/vay-mua-nha" className="block py-2 text-sm hover:text-primary">
                            Vay mua nhà
                          </Link>
                          <Link href="/lai-suat/vay-mua-xe" className="block py-2 text-sm hover:text-primary">
                            Vay mua xe
                          </Link>
                        </div>
                      </AccordionContent>
                    </AccordionItem>

                    <AccordionItem value="tien-ao">
                      <AccordionTrigger>Tiền ảo</AccordionTrigger>
                      <AccordionContent>
                        <div className="space-y-2 pl-4">
                          <Link href="/tien-ao" className="block py-2 text-sm hover:text-primary">
                            Xem tất cả
                          </Link>
                          <Link href="/tien-ao/bitcoin" className="block py-2 text-sm hover:text-primary">
                            Bitcoin (BTC)
                          </Link>
                          <Link href="/tien-ao/ethereum" className="block py-2 text-sm hover:text-primary">
                            Ethereum (ETH)
                          </Link>
                          <Link href="/tien-ao/usdt" className="block py-2 text-sm hover:text-primary">
                            Tether (USDT)
                          </Link>
                          <Link href="/tien-ao/bnb" className="block py-2 text-sm hover:text-primary">
                            BNB
                          </Link>
                          <Link href="/tien-ao/xrp" className="block py-2 text-sm hover:text-primary">
                            Ripple (XRP)
                          </Link>
                          <Link href="/tien-ao/cardano" className="block py-2 text-sm hover:text-primary">
                            Cardano (ADA)
                          </Link>
                          <Link href="/tien-ao/solana" className="block py-2 text-sm hover:text-primary">
                            Solana (SOL)
                          </Link>
                        </div>
                      </AccordionContent>
                    </AccordionItem>

                    <Link href="/bat-dong-san/tong-quan" className="block py-4 border-b hover:text-primary">
                      Bất động sản
                    </Link>

                    <Link href="/hang-hoa" className="block py-4 border-b hover:text-primary">
                      Hàng hóa
                    </Link>

                    <Link href="/tin-tuc" className="block py-4 border-b hover:text-primary">
                      Tin tức
                    </Link>
                  </Accordion>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  )
}
