import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { BarChart, Users, HelpCircle, FileText, PlusCircle, Trash2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

export default function DashboardPage() {
  const stats = [
    { title: 'تعداد کاربران', value: '1,254', icon: Users, color: 'text-blue-500' },
    { title: 'تعداد سوالات', value: '50', icon: HelpCircle, color: 'text-green-500' },
    { title: 'جملات ساخته شده', value: '8,432', icon: FileText, color: 'text-purple-500' },
    { title: 'بازدید امروز', value: '350', icon: BarChart, color: 'text-orange-500' },
  ];

  const recentSentences = [
    { id: 1, text: 'یک فضانورد گیج در یک مهمانی چای زیر آب با یک ربات شاعر به طرز مشکوکی یک مسابقه رقص برگزار کردند.', createdAt: '۲ ساعت پیش' },
    { id: 2, text: 'یک گربه پشمالو روی ماه با گروهی از بیگانگان آوازخوان با وقار یک مهمانی دیسکو برگزار کردند.', createdAt: '۵ ساعت پیش' },
    { id: 3, text: 'یک فلامینگوی شیک در یک کتابخانه با یک کارآگاه در حال حل یک پرونده با سوء ظن کتاب گمشده را پیدا کردند.', createdAt: 'دیروز' },
    { id: 4, text: 'یک دزد دریایی فراموشکار در سیرک با یک شعبده باز ماهر با هیجان کلید گنج را قورت داد.', createdAt: '۲ روز پیش' },
  ];
  
  const questions = [
    { id: 1, text: "چه کسی؟" },
    { id: 2, text: "کجا؟" },
    { id: 3, text: "با چه کسی؟" },
    { id: 4, text: "چگونه؟" },
    { id: 5, text: "چه اتفاقی افتاد؟" },
  ];


  return (
    <div className="grid gap-6">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
              <stat.icon className={`h-5 w-5 ${stat.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>مدیریت سوالات</CardTitle>
            <CardDescription>سوالات بازی را اضافه یا حذف کنید.</CardDescription>
          </CardHeader>
          <CardContent>
            <form className="flex gap-2 mb-4">
                <Input placeholder="سوال جدید را اینجا بنویسید..."/>
                <Button type="submit" size="icon">
                    <PlusCircle className="h-4 w-4" />
                </Button>
            </form>
            <div className="space-y-2">
              {questions.map(q => (
                  <div key={q.id} className="flex items-center justify-between p-2 bg-muted rounded-md">
                      <p>{q.text}</p>
                      <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive">
                          <Trash2 className="h-4 w-4"/>
                      </Button>
                  </div>
              ))}
            </div>
          </CardContent>
        </Card>
        <Card>
            <CardHeader>
                <CardTitle>آخرین کاربران</CardTitle>
                <CardDescription>لیست کاربرانی که اخیرا ثبت‌نام کرده‌اند.</CardDescription>
            </CardHeader>
            <CardContent>
                 <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>نام</TableHead>
                            <TableHead>ایمیل</TableHead>
                            <TableHead>وضعیت</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        <TableRow>
                            <TableCell>علی رضایی</TableCell>
                            <TableCell>ali@example.com</TableCell>
                            <TableCell><Badge>فعال</Badge></TableCell>
                        </TableRow>
                        <TableRow>
                            <TableCell>مریم احمدی</TableCell>
                            <TableCell>maryam@example.com</TableCell>
                            <TableCell><Badge variant="secondary">غیرفعال</Badge></TableCell>
                        </TableRow>
                         <TableRow>
                            <TableCell>امیر محمدی</TableCell>
                            <TableCell>amir@example.com</TableCell>
                            <TableCell><Badge>فعال</Badge></TableCell>
                        </TableRow>
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>آخرین جملات ساخته شده</CardTitle>
          <CardDescription>نگاهی به آخرین شاهکارهای خلق شده بیندازید!</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>جمله</TableHead>
                <TableHead className="w-[150px] text-center">زمان ساخت</TableHead>
                <TableHead className="w-[100px] text-center">عملیات</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {recentSentences.map((sentence) => (
                <TableRow key={sentence.id}>
                  <TableCell className="font-medium">{sentence.text}</TableCell>
                  <TableCell className="text-center text-muted-foreground">{sentence.createdAt}</TableCell>
                   <TableCell className="text-center">
                      <Button variant="outline" size="sm">
                          مشاهده
                      </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
