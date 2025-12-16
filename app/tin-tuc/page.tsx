import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { PageHero } from "@/components/page-hero"
import { Calendar, User, Tag } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

export default function NewsPage() {
  const featuredPost = {
    title: "Giá vàng SJC tăng mạnh, vượt mốc 80 triệu đồng/lượng",
    excerpt:
      "Trong phiên giao dịch hôm nay, giá vàng SJC đã tăng mạnh và chạm mốc 80 triệu đồng/lượng, mức cao nhất trong vòng 3 tháng qua...",
    image: "/gold-bars-market.jpg",
    category: "Giá vàng",
    date: "16/12/2025",
    author: "Nguyễn Văn A",
    slug: "gia-vang-sjc-tang-manh",
  }

  const categories = ["Tất cả", "Giá vàng", "Tỷ giá", "Lãi suất", "Tiền ảo", "Bất động sản", "Xăng dầu", "Phân tích"]

  const newsPosts = [
    {
      title: "USD tăng giá trước quyết định của FED về lãi suất",
      excerpt: "Đồng USD đã tăng giá so với VND sau thông tin FED có thể điều chỉnh lãi suất trong cuộc họp sắp tới...",
      image: "/us-dollar-bills.jpg",
      category: "Tỷ giá",
      date: "16/12/2025",
      author: "Trần Thị B",
      slug: "usd-tang-gia-truoc-quyet-dinh-fed",
    },
    {
      title: "Bitcoin vượt mốc 100.000 USD, thị trường crypto sôi động",
      excerpt:
        "Thị trường tiền điện tử chứng kiến sự tăng trưởng mạnh mẽ khi Bitcoin lần đầu tiên vượt mốc 100.000 USD...",
      image: "/bitcoin-cryptocurrency-chart.jpg",
      category: "Tiền ảo",
      date: "15/12/2025",
      author: "Lê Văn C",
      slug: "bitcoin-vuot-moc-100000-usd",
    },
    {
      title: "Lãi suất tiết kiệm ngân hàng có xu hướng giảm trong quý 1/2026",
      excerpt: "Các ngân hàng thương mại đang cân nhắc điều chỉnh giảm lãi suất tiết kiệm để hỗ trợ doanh nghiệp...",
      image: "/bank-interest-rate-chart.jpg",
      category: "Lãi suất",
      date: "15/12/2025",
      author: "Phạm Thị D",
      slug: "lai-suat-tiet-kiem-co-xu-huong-giam",
    },
    {
      title: "Thị trường bất động sản TP.HCM: Giá căn hộ tăng 8% trong quý 4",
      excerpt: "Báo cáo mới nhất cho thấy giá căn hộ tại TP.HCM đã tăng trung bình 8% so với quý trước...",
      image: "/modern-apartment-building-vietnam.jpg",
      category: "Bất động sản",
      date: "14/12/2025",
      author: "Hoàng Văn E",
      slug: "thi-truong-bat-dong-san-tphcm",
    },
    {
      title: "Giá xăng dầu tăng nhẹ do ảnh hưởng từ thị trường dầu thế giới",
      excerpt: "Giá xăng trong nước dự kiến tăng 200-300 đồng/lít trong kỳ điều chỉnh tới...",
      image: "/gas-station-fuel-price.jpg",
      category: "Xăng dầu",
      date: "14/12/2025",
      author: "Nguyễn Thị F",
      slug: "gia-xang-dau-tang-nhe",
    },
    {
      title: "Phân tích: Đầu tư vàng hay USD trong bối cảnh kinh tế 2026?",
      excerpt: "Các chuyên gia tài chính đưa ra nhận định về kênh đầu tư an toàn cho năm 2026...",
      image: "/gold-vs-dollar-investment.jpg",
      category: "Phân tích",
      date: "13/12/2025",
      author: "Vũ Văn G",
      slug: "phan-tich-dau-tu-vang-hay-usd",
    },
  ]

  return (
    <div className="min-h-screen bg-background text-foreground">
      <PageHero
        title="Tin tức Tài chính"
        subtitle="Cập nhật tin tức mới nhất về thị trường tài chính, vàng, tỷ giá, bất động sản"
        breadcrumbs={[{ label: "Trang chủ", href: "/" }, { label: "Tin tức" }]}
        meta="Cập nhật: 16/12/2025"
      />

      <main className="container mx-auto px-4 py-10 md:py-14">

        {/* Featured Post */}
        <Card className="mb-8 overflow-hidden border-primary/20">
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="relative h-[300px] lg:h-auto">
              <Image
                src={featuredPost.image || "/placeholder.svg"}
                alt={featuredPost.title}
                fill
                className="object-cover"
              />
            </div>
            <div className="flex flex-col justify-center p-6 lg:p-8">
              <div className="mb-3 flex items-center gap-3">
                <span className="rounded-full bg-primary px-3 py-1 text-xs font-medium text-primary-foreground">
                  {featuredPost.category}
                </span>
                <span className="flex items-center gap-1 text-xs text-muted-foreground">
                  <Calendar className="h-3 w-3" />
                  {featuredPost.date}
                </span>
              </div>
              <h2 className="mb-4 text-2xl font-bold text-foreground lg:text-3xl">{featuredPost.title}</h2>
              <p className="mb-6 text-muted-foreground">{featuredPost.excerpt}</p>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <User className="h-4 w-4" />
                  {featuredPost.author}
                </div>
                <Link
                  href={`/tin-tuc/${featuredPost.slug}`}
                  className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
                >
                  Đọc thêm
                </Link>
              </div>
            </div>
          </div>
        </Card>

        {/* Category Filter */}
        <div className="mb-8 flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              key={category}
              className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                category === "Tất cả"
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-background text-foreground hover:border-primary hover:text-primary"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* News Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {newsPosts.map((post, index) => (
            <Card key={index} className="overflow-hidden transition-shadow hover:shadow-lg">
              <div className="relative h-48">
                <Image src={post.image || "/placeholder.svg"} alt={post.title} fill className="object-cover" />
              </div>
              <CardHeader>
                <div className="mb-2 flex items-center gap-2">
                  <span className="flex items-center gap-1 rounded-full bg-primary/10 px-2 py-1 text-xs font-medium text-primary">
                    <Tag className="h-3 w-3" />
                    {post.category}
                  </span>
                  <span className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Calendar className="h-3 w-3" />
                    {post.date}
                  </span>
                </div>
                <CardTitle className="line-clamp-2 text-lg">{post.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="mb-4 line-clamp-3 text-sm text-muted-foreground">{post.excerpt}</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <User className="h-3 w-3" />
                    {post.author}
                  </div>
                  <Link href={`/tin-tuc/${post.slug}`} className="text-sm font-medium text-primary hover:underline">
                    Xem chi tiết
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Load More */}
        <div className="mt-8 text-center">
          <button className="rounded-lg border border-primary bg-background px-8 py-3 font-medium text-primary transition-colors hover:bg-primary hover:text-primary-foreground">
            Tải thêm tin tức
          </button>
        </div>
      </main>
    </div>
  )
}
