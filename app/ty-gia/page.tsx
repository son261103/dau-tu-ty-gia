import Link from "next/link"
import Image from "next/image"
import { PageHero } from "@/components/page-hero"

export default function TyGiaPage() {
  const banks = [
    { name: "Vietcombank", code: "VCB", logo: "https://api.vietqr.io/img/VCB.png", slug: "vietcombank" },
    { name: "VietinBank", code: "ICB", logo: "https://api.vietqr.io/img/ICB.png", slug: "vietinbank" },
    { name: "BIDV", code: "BIDV", logo: "https://api.vietqr.io/img/BIDV.png", slug: "bidv" },
    { name: "Agribank", code: "VBA", logo: "https://api.vietqr.io/img/VBA.png", slug: "agribank" },
    { name: "Techcombank", code: "TCB", logo: "https://api.vietqr.io/img/TCB.png", slug: "techcombank" },
    { name: "ACB", code: "ACB", logo: "https://api.vietqr.io/img/ACB.png", slug: "acb" },
    { name: "MB Bank", code: "MB", logo: "https://api.vietqr.io/img/MB.png", slug: "mb" },
    { name: "VPBank", code: "VPB", logo: "https://api.vietqr.io/img/VPB.png", slug: "vpbank" },
    { name: "Sacombank", code: "STB", logo: "https://api.vietqr.io/img/STB.png", slug: "sacombank" },
    { name: "SHB", code: "SHB", logo: "https://api.vietqr.io/img/SHB.png", slug: "shb" },
    { name: "HDBank", code: "HDB", logo: "https://api.vietqr.io/img/HDB.png", slug: "hdbank" },
    { name: "VIB", code: "VIB", logo: "https://api.vietqr.io/img/VIB.png", slug: "vib" },
    { name: "TPBank", code: "TPB", logo: "https://api.vietqr.io/img/TPB.png", slug: "tpbank" },
    { name: "Eximbank", code: "EIB", logo: "https://api.vietqr.io/img/EIB.png", slug: "eximbank" },
    { name: "SeABank", code: "SEAB", logo: "https://api.vietqr.io/img/SEAB.png", slug: "seabank" },
    { name: "MSB", code: "MSB", logo: "https://api.vietqr.io/img/MSB.png", slug: "msb" },
    { name: "OCB", code: "OCB", logo: "https://api.vietqr.io/img/OCB.png", slug: "ocb" },
    { name: "ABBank", code: "ABB", logo: "https://api.vietqr.io/img/ABB.png", slug: "abbank" },
    { name: "Nam A Bank", code: "NAB", logo: "https://api.vietqr.io/img/NAB.png", slug: "nam-a-bank" },
    { name: "VietBank", code: "VBB", logo: "https://api.vietqr.io/img/VBB.png", slug: "vietbank" },
    { name: "GPBank", code: "GPB", logo: "https://api.vietqr.io/img/GPB.png", slug: "gpbank" },
    { name: "Hong Leong", code: "HLBVN", logo: "https://api.vietqr.io/img/HLBVN.png", slug: "hong-leong" },
    { name: "NCB", code: "NCB", logo: "https://api.vietqr.io/img/NCB.png", slug: "ncb" },
    { name: "OceanBank", code: "OCEANBANK", logo: "https://api.vietqr.io/img/OCEANBANK.png", slug: "oceanbank" },
    { name: "PGBank", code: "PGB", logo: "https://api.vietqr.io/img/PGB.png", slug: "pgbank" },
    { name: "SCB", code: "SCB", logo: "https://api.vietqr.io/img/SCB.png", slug: "scb" },
    { name: "Bao Viet Bank", code: "BVB", logo: "https://api.vietqr.io/img/BVB.png", slug: "bao-viet-bank" },
    { name: "Ban Viet Bank", code: "VCCB", logo: "https://api.vietqr.io/img/VCCB.png", slug: "ban-viet" },
  ]

  return (
    <div className="min-h-screen bg-background text-foreground">
      <PageHero
        title="Tỷ Giá Ngoại Tệ Các Ngân Hàng"
        subtitle="Cập nhật tỷ giá mới nhất từ các ngân hàng lớn tại Việt Nam. So sánh giá mua/bán USD, EUR, JPY và nhiều ngoại tệ khác."
        breadcrumbs={[{ label: "Trang chủ", href: "/" }, { label: "Tỷ giá ngân hàng" }]}
        meta="Cập nhật: 16/12/2025"
      />

      <main className="container mx-auto px-4 py-10 md:py-14">
        <div className="mb-12">
          <h2 className="text-xl font-bold mb-6 tracking-tight">Chọn ngân hàng tra cứu</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {banks.map((bank) => (
              <Link
                key={bank.code}
                href={`/ty-gia/${bank.slug}`}
                className="group flex flex-col items-center justify-center p-6 rounded-2xl border border-border bg-card hover:border-primary/30 hover:shadow-lg transition-all duration-300"
              >
                <div className="relative w-12 h-12 mb-4 flex items-center justify-center bg-muted/40 rounded-xl group-hover:bg-background group-hover:scale-110 transition-all duration-300">
                  <Image 
                    src={bank.logo} 
                    alt={bank.name}
                    width={100}
                    height={50}
                    className="object-contain h-6 w-auto mix-blend-multiply"
                  />
                </div>
                <span className="text-sm font-semibold text-center transition-colors group-hover:text-primary">
                  {bank.name}
                </span>
                <span className="text-xs text-muted-foreground mt-1 font-medium bg-muted/40 px-2 py-0.5 rounded-full group-hover:bg-primary/10 group-hover:text-primary transition-colors">
                  {bank.code}
                </span>
              </Link>
            ))}
          </div>
        </div>

        <div className="rounded-2xl bg-muted/30 p-6 md:p-8 border border-border">
          <h2 className="text-lg font-bold mb-4">Thông tin tỷ giá ngoại tệ</h2>
          <div className="prose prose-sm max-w-none text-muted-foreground">
            <p className="mb-2">
              Tỷ giá được cập nhật liên tục từ website của các ngân hàng. Dữ liệu bao gồm giá mua tiền mặt, mua chuyển khoản và bán ra của các loại ngoại tệ phổ biến như USD, EUR, GBP, JPY...
            </p>
            <p>
              Vui lòng chọn ngân hàng cụ thể để xem bảng tỷ giá chi tiết. Lưu ý rằng tỷ giá tại quầy giao dịch có thể chênh lệch nhẹ so với tỷ giá niêm yết trên website tùy thuộc vào từng chi nhánh.
            </p>
          </div>
        </div>
      </main>
    </div>
  )
}
