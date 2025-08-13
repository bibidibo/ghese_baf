import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { UserPlus } from 'lucide-react';

export default function RegisterPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-blue-200 to-purple-100 p-4">
      <Card className="w-full max-w-md mx-auto shadow-2xl animate-in fade-in zoom-in-95 duration-500">
        <CardHeader className="text-center">
          <UserPlus className="mx-auto h-12 w-12 text-primary mb-4" />
          <CardTitle className="text-3xl font-bold">ایجاد حساب کاربری</CardTitle>
          <CardDescription>برای مدیریت بازی یک حساب جدید بسازید.</CardDescription>
        </CardHeader>
        <CardContent>
          <form className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">نام</Label>
              <Input id="name" type="text" placeholder="نام شما" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">ایمیل</Label>
              <Input id="email" type="email" placeholder="manager@example.com" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">گذرواژه</Label>
              <Input id="password" type="password" required />
            </div>
            <Button type="submit" className="w-full !mt-6" size="lg">
              ثبت نام
            </Button>
          </form>
          <div className="mt-4 text-center text-sm">
            قبلا ثبت‌نام کرده‌اید؟{' '}
            <Link href="/login" className="underline text-primary">
              وارد شوید
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
