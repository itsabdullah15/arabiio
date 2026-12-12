// People on the Team page. Photos live in /public/team. Source: the team page on demo.arabiio.com.
export type Person = { name: string; role: string; roleAr: string; years: number; photo: string; linkedin: string; crew: boolean; dept?: "production" | "creative" | "growth" | "operations" };

export const people: Person[] = [
  { name: "Ahamad Shaheen", role: "Founder", roleAr: "المؤسس", years: 22, photo: "/team/ahamad-shaheen.jpg", linkedin: "https://www.linkedin.com/in/ahamedshaheen/", crew: false },
  { name: "Deeksha Nalinakshan", role: "Head of Operations", roleAr: "رئيس العمليات", years: 6, photo: "/team/deeksha-nalinakshan.jpg", linkedin: "https://www.linkedin.com/in/deekshitha-nalinakshan-09801b20a/", crew: false },
  { name: "Rashma Rajendran", role: "Head of Brand Management", roleAr: "رئيس إدارة العلامة", years: 10, photo: "/team/rashma-rajendran.jpg", linkedin: "https://www.linkedin.com/in/rashma-rajendran-403226111/", crew: false },
  { name: "Shaheer Aboobacker", role: "Head of Finance", roleAr: "رئيس المالية", years: 18, photo: "/team/shaheer-aboobacker.jpg", linkedin: "", crew: false },
  { name: "Ashoor Ayaaz", role: "Creative Director", roleAr: "المدير الإبداعي", years: 14, photo: "/team/ashoor-ayaaz.jpg", linkedin: "https://www.linkedin.com/in/ashoor-ayaaz/", crew: false },
  { name: "Frazul Haque", role: "Head of Marketing", roleAr: "رئيس التسويق", years: 5, photo: "/team/frazul-haque.jpg", linkedin: "https://www.linkedin.com/in/frazul-haque-6389ba1ab/", crew: false },
  { name: "Ave Jan", role: "Sr. Account Manager", roleAr: "مدير حسابات أول", years: 2, photo: "/team/ave-jan.jpg", linkedin: "", crew: true, dept: "growth" },
  { name: "Gopika", role: "Account Manager", roleAr: "مدير حسابات", years: 2, photo: "/team/gopika.jpg", linkedin: "", crew: true, dept: "growth" },
  { name: "Anfaz Aslam", role: "DOP", roleAr: "مدير تصوير", years: 6, photo: "/team/anfaz-aslam.jpg", linkedin: "", crew: true, dept: "production" },
  { name: "Raneem Rasheed", role: "DOP", roleAr: "مدير تصوير", years: 4, photo: "/team/raneem-rasheed.jpg", linkedin: "", crew: true, dept: "production" },
  { name: "Anand Menon", role: "Post Production Lead", roleAr: "قائد ما بعد الإنتاج", years: 6, photo: "/team/anand-menon.jpg", linkedin: "", crew: true, dept: "production" },
  { name: "Anju Nabeel", role: "Video Editor", roleAr: "مونتير فيديو", years: 3, photo: "/team/anju-nabeel.jpg", linkedin: "", crew: true, dept: "production" },
  { name: "Partheban", role: "Graphic Designer", roleAr: "مصمم جرافيك", years: 3, photo: "/team/partheban.jpg", linkedin: "", crew: true, dept: "creative" },
  { name: "Swathi", role: "Performance Marketer", roleAr: "مسوّق أداء", years: 7, photo: "/team/swathi.jpg", linkedin: "", crew: true, dept: "growth" },
  { name: "Mohammad Anas", role: "Design Lead", roleAr: "قائد التصميم", years: 3, photo: "/team/mohammad-anas.jpg", linkedin: "", crew: true, dept: "creative" },
  { name: "Siddharth", role: "Lead Scriptwriter", roleAr: "كاتب سيناريو رئيسي", years: 0, photo: "/team/siddharth.jpg", linkedin: "", crew: true, dept: "creative" },
  { name: "Aswin Sudhakaran", role: "Production Associate", roleAr: "مساعد إنتاج", years: 1, photo: "/team/aswin-sudhakaran.jpg", linkedin: "", crew: true, dept: "production" },
  { name: "Gopikrishnan", role: "Video Editor", roleAr: "مونتير فيديو", years: 4, photo: "/team/gopikrishnan.jpg", linkedin: "", crew: true, dept: "production" },
  { name: "Ninitha Sudhan", role: "Talent Acquisition Manager", roleAr: "مدير استقطاب المواهب", years: 2, photo: "/team/ninitha-sudhan.jpg", linkedin: "", crew: true, dept: "operations" },
  { name: "Shabeer Yoosaf", role: "Business Development Executive", roleAr: "مسؤول تطوير الأعمال", years: 5, photo: "/team/shabeer-yoosaf.jpg", linkedin: "", crew: true, dept: "growth" },
  { name: "Shehneela Mohyadeen", role: "Accountant", roleAr: "محاسب", years: 9, photo: "/team/shehneela-mohyadeen.jpg", linkedin: "", crew: true, dept: "operations" },
];
