import { useState } from "react";
import Navigation from "@/components/Navigation";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useLanguage } from "@/contexts/LanguageContext";
import { mockBookings } from "@/data/mockClasses";
import { format } from "date-fns";
import { Search, Download, Filter } from "lucide-react";
import { PaymentStatus } from "@/types/booking";

const AdminBookings = () => {
  const { t } = useLanguage();
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [bookings] = useState(mockBookings);

  const filteredBookings = bookings.filter((booking) => {
    const matchesSearch = 
      booking.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      booking.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      booking.className.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === "all" || booking.paymentStatus === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  const getStatusBadge = (status: PaymentStatus) => {
    const variants = {
      paid: "default",
      pending: "secondary",
      failed: "destructive",
    } as const;

    const labels = {
      paid: t("已支付", "Paid"),
      pending: t("待支付", "Pending"),
      failed: t("失败", "Failed"),
    };

    return <Badge variant={variants[status]}>{labels[status]}</Badge>;
  };

  const handleExport = () => {
    // TODO: Implement CSV export functionality
    console.log("Exporting bookings...", filteredBookings);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="container px-4 mx-auto py-12 md:py-20">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold mb-2">
              {t('预约管理', 'Booking Management')}
            </h1>
            <p className="text-muted-foreground">
              {t('查看和管理所有课程预约', 'View and manage all course bookings')}
            </p>
          </div>

          {/* Stats */}
          <div className="grid gap-4 md:grid-cols-4 mb-8">
            <Card className="p-4">
              <p className="text-sm text-muted-foreground mb-1">{t('总预约', 'Total Bookings')}</p>
              <p className="text-2xl font-bold">{bookings.length}</p>
            </Card>
            <Card className="p-4">
              <p className="text-sm text-muted-foreground mb-1">{t('已支付', 'Paid')}</p>
              <p className="text-2xl font-bold text-primary">
                {bookings.filter((b) => b.paymentStatus === 'paid').length}
              </p>
            </Card>
            <Card className="p-4">
              <p className="text-sm text-muted-foreground mb-1">{t('待支付', 'Pending')}</p>
              <p className="text-2xl font-bold text-secondary">
                {bookings.filter((b) => b.paymentStatus === 'pending').length}
              </p>
            </Card>
            <Card className="p-4">
              <p className="text-sm text-muted-foreground mb-1">{t('总收入', 'Total Revenue')}</p>
              <p className="text-2xl font-bold text-accent">
                RM {bookings.filter((b) => b.paymentStatus === 'paid').length * 599}
              </p>
            </Card>
          </div>

          {/* Filters */}
          <Card className="p-6 mb-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder={t('搜索姓名、邮箱或课程...', 'Search by name, email or class...')}
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-full md:w-[200px]">
                  <Filter className="w-4 h-4 mr-2" />
                  <SelectValue placeholder={t('筛选状态', 'Filter Status')} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">{t('全部状态', 'All Status')}</SelectItem>
                  <SelectItem value="paid">{t('已支付', 'Paid')}</SelectItem>
                  <SelectItem value="pending">{t('待支付', 'Pending')}</SelectItem>
                  <SelectItem value="failed">{t('失败', 'Failed')}</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline" onClick={handleExport}>
                <Download className="w-4 h-4 mr-2" />
                {t('导出', 'Export')}
              </Button>
            </div>
          </Card>

          {/* Table */}
          <Card>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>{t('姓名', 'Name')}</TableHead>
                  <TableHead>{t('联系方式', 'Contact')}</TableHead>
                  <TableHead>{t('课程', 'Class')}</TableHead>
                  <TableHead>{t('上课时间', 'Class Time')}</TableHead>
                  <TableHead>{t('预约时间', 'Booked At')}</TableHead>
                  <TableHead>{t('状态', 'Status')}</TableHead>
                  <TableHead className="text-right">{t('操作', 'Actions')}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredBookings.length > 0 ? (
                  filteredBookings.map((booking) => (
                    <TableRow key={booking.id}>
                      <TableCell className="font-medium">{booking.name}</TableCell>
                      <TableCell>
                        <div className="text-sm">
                          <div>{booking.email}</div>
                          <div className="text-muted-foreground">{booking.phone}</div>
                        </div>
                      </TableCell>
                      <TableCell>{booking.className}</TableCell>
                      <TableCell className="text-sm">
                        {format(booking.classDateTime, 'MMM dd, HH:mm')}
                      </TableCell>
                      <TableCell className="text-sm">
                        {format(booking.createdAt, 'MMM dd, yyyy')}
                      </TableCell>
                      <TableCell>{getStatusBadge(booking.paymentStatus)}</TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="sm">
                          {t('查看详情', 'View')}
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={7} className="text-center py-8 text-muted-foreground">
                      {t('没有找到预约记录', 'No bookings found')}
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default AdminBookings;
