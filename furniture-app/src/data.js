// import icons
import {
  IoLogoYoutube,
  IoLogoFacebook,
  IoLogoGithub,
  IoLogoInstagram,
  IoMdAddCircle,
  IoIosCheckmarkCircle,
  IoIosArrowRoundForward,
  IoIosArrowRoundBack,
} from 'react-icons/io';

// import images
import Features1Img from './assets/img/features-1.png';
import Features2Img from './assets/img/features-2.png';
import ChairImg from './assets/img/chair.png';
import BedImg from './assets/img/bed.png';
import CupboardImg from './assets/img/cupboard.png';
import LightingImg from './assets/img/lighting.png';
import Product1Img from './assets/img/products/product-1.png';
import Product2Img from './assets/img/products/product-2.png';
import Product3Img from './assets/img/products/product-3.png';
import Product4Img from './assets/img/products/product-4.png';
import Product5Img from './assets/img/products/product-5.png';
import Product6Img from './assets/img/products/product-6.png';
import Product7Img from './assets/img/products/product-7.png';
import Product8Img from './assets/img/products/product-8.png';
import Product9Img from './assets/img/products/product-9.png';
import Product10Img from './assets/img/products/product-10.png';
import TestimonialImg from './assets/img/testimonial.png';
import Avatar1Img from './assets/img/avatar-1.png';
import Avatar2Img from './assets/img/avatar-2.png';
import Avatar3Img from './assets/img/avatar-3.png';
// اگر Avatar4Img استفاده نمی‌شود می‌توان حذف کرد
// import Avatar4Img from './assets/img/avatar-4.png';

// تابع تبدیل اعداد به فارسی
function toPersianNumber(number) {
  const persianDigits = ['۰','۱','۲','۳','۴','۵','۶','۷','۸','۹'];
  return number.toString().replace(/\d/g, (digit) => persianDigits[digit]);
}

export const navigation = [
  { name: 'خانه', href: 'home' },
  { name: 'درباره ما', href: 'about' },
  { name: 'ویژگی‌ها', href: 'features' },
  { name: 'تماس', href: 'contact' },
];

export const hero = {
  title: 'خانه‌ای خلاق با مبلمان ساده',
  subtitle: 'جلسه ضبط شد؛ موقعیت و بررسی کامل انجام شد؛ برنامه و مسئول اصلی تعیین خواهند شد',
  buttonText: 'الان بخرید',
};

export const stats = [
  { value: toPersianNumber(7), text: 'سال تجربه' },
  { value: toPersianNumber(2), text: 'دفاتر فعال در کشور' },
  { value: toPersianNumber(10000) + '+', text: 'مبلمان فروخته شده' },
  { value: toPersianNumber(260) + '+', text: 'انواع مبلمان' },
];

export const features = {
  image: <Features1Img />,
  title: 'ما خانه شما را زیباتر می‌کنیم',
  subtitle: 'Furniture Power نرم‌افزاری برای مدیریت چندمنظوره کسب‌وکار است',
  buttonText: 'مشاهده کنید',
  items: [
    {
      icon: <IoIosCheckmarkCircle />,
      title: 'خدمات ارزیابی',
      subtitle: 'گاهی ویژگی‌ها نیاز به توضیح کوتاه دارند. این توضیح می‌تواند کامل و دقیق باشد',
    },
    {
      icon: <IoIosCheckmarkCircle />,
      title: 'توسعه مدل‌های مبلمان',
      subtitle: 'گاهی ویژگی‌ها نیاز به توضیح کوتاه دارند. این توضیح می‌تواند کامل و دقیق باشد',
    },
  ],
  feature2: {
    image: <Features2Img />,
    title: 'بهترین تولیدکننده مبلمان با انتخاب شما',
    subtitle: 'Furniture Power نرم‌افزاری برای مدیریت چندمنظوره کسب‌وکار است، به ویژه برای کسانی که چند کسب‌وکار دارند.',
  },
};

export const newInStore = {
  title: 'جدیدترین محصولات',
  subtitle: 'جدیدترین آیتم‌ها را با قیمت‌های ویژه دریافت کنید',
  link: 'مشاهده همه',
  icon: <IoIosArrowRoundBack />,
  products: [
    { name: 'صندلی', image: <ChairImg /> },
    { name: 'تخت', image: <BedImg /> },
    { name: 'کمد', image: <CupboardImg /> },
    { name: 'نورپردازی', image: <LightingImg /> },
  ],
};

export const products = {
  title: 'همه محصولات',
  subtitle: 'محصولاتی که ارائه می‌کنیم از بهترین‌ها با بالاترین کیفیت جهانی انتخاب شده‌اند',
  pages: [
    {
      productList: [
        { image: <Product1Img />, icon: <IoMdAddCircle />, name: 'چراغ سقفی', price: toPersianNumber(75), oldPrice: toPersianNumber(82) },
        { image: <Product2Img />, icon: <IoMdAddCircle />, name: 'صندلی چوبی', price: toPersianNumber(50), oldPrice: toPersianNumber(70) },
        { image: <Product3Img />, icon: <IoMdAddCircle />, name: 'کمد کاغذی', price: toPersianNumber(105), oldPrice: toPersianNumber(120) },
        { image: <Product4Img />, icon: <IoMdAddCircle />, name: 'فنر اول گاندورس', price: toPersianNumber(75), oldPrice: toPersianNumber(82) },
        { image: <Product5Img />, icon: <IoMdAddCircle />, name: 'تروس سری ۹۱۱', price: toPersianNumber(200), oldPrice: toPersianNumber(210) },
        { image: <Product6Img />, icon: <IoMdAddCircle />, name: 'مالتی بیلدرمن', price: toPersianNumber(45), oldPrice: toPersianNumber(50) },
        { image: <Product7Img />, icon: <IoMdAddCircle />, name: 'میز گوشه XORA', price: toPersianNumber(320), oldPrice: toPersianNumber(325) },
        { image: <Product8Img />, icon: <IoMdAddCircle />, name: 'چوب سری بلک فارست', price: toPersianNumber(225), oldPrice: toPersianNumber(240) },
        { image: <Product9Img />, icon: <IoMdAddCircle />, name: 'کمد کاغذی', price: toPersianNumber(105), oldPrice: toPersianNumber(120) },
        { image: <Product10Img />, icon: <IoMdAddCircle />, name: 'فنر اول گاندورس', price: toPersianNumber(75), oldPrice: toPersianNumber(82) },
      ],
    },
  ],
};

export const testimonial = {
  title: 'نظر مشتریان درباره ما',
  image: <TestimonialImg />,
  persons: [
    { avatar: <Avatar1Img />, name: 'جاش اسمیت', occupation: 'مدیر نیویورک تایمز', message: '«آن‌ها لمس حرفه‌ای و دقیقی دارند و محصولی مفید و جذاب ارائه می‌کنند.»' },
    { avatar: <Avatar2Img />, name: 'برندی جانز', occupation: 'مدیر نیویورک تایمز', message: '«آن‌ها لمس حرفه‌ای و دقیقی دارند و محصولی مفید و جذاب ارائه می‌کنند.»' },
    { avatar: <Avatar3Img />, name: 'پائولا پفر', occupation: 'مدیر نیویورک تایمز', message: '«آن‌ها لمس حرفه‌ای و دقیقی دارند و محصولی مفید و جذاب ارائه می‌کنند.»' },
  ],
};

export const newsletter = {
  title: 'تخفیف بیشتر برای سفارش شما',
  subtitle: 'در لیست ایمیل ما عضو شوید',
  placeholder: 'آدرس ایمیل شما',
  buttonText: 'الان خرید کنید',
};

export const footer = {
  social: [
    { icon: <IoLogoYoutube />, href: '#' },
    { icon: <IoLogoInstagram />, href: '#' },
    { icon: <IoLogoGithub />, href: '#' },
    { icon: <IoLogoFacebook />, href: '#' },
  ],
  copyright: 'FurniShop ۲۰۲۲ - کلیه حقوق محفوظ است.',
};
