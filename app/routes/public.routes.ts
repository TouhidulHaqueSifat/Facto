import { index, route } from "@react-router/dev/routes";

export const publicRoutes = [
  index("pages/public/Home.tsx"),
  route("about", "pages/public/About.tsx"),
  route("student-management", "pages/public/studentManagement.tsx"),
  route("tutor-management", "pages/public/tutorManagement.tsx"),
  route("class-management", "pages/public/classManagement.tsx"),
  route("student-information", "pages/public/studentInformation.tsx"),
  route("student-details", "pages/public/studentDetails.tsx"),
];
