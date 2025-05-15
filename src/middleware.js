import { NextResponse } from "next/server";

/** @param {import("next/server").NextRequest} request */
export function middleware(request) {
  const { pathname } = request.nextUrl;

  try {
    const userAuthToken = request.cookies.get("authToken");
    const userDataCookie = request.cookies.get("userData");
    const userData = userDataCookie ? JSON.parse(userDataCookie.value) : null;

    console.log("Parsed userData:", userData);

    if (userAuthToken && pathname === "/") {
      return NextResponse.redirect(new URL("/dashboard", request.url));
    }

    if (!userAuthToken && pathname !== "/") {
      return NextResponse.redirect(new URL("/", request.url));
    }

    return NextResponse.next();
  } catch (error) {
    console.error("Middleware error:", error);
    return NextResponse.redirect(new URL("/", request.url));
  }
}

// Middleware matcher configuration
export const config = {
  matcher: [
    "/", // Login page
    "/dashboard", // Restricted dashboard page
    // ----------------- course leads ---------------
    "/course-lead",
    // ------------------ Master Data -----------------
    "/master-data/all-category",
    "/master-data/all-skills",
    // ------------------ Pages -----------------
    "/pages/home",
    "/pages/about-us",
    "/pages/blog-listing",
    "/pages/contact",
    "/pages/course-listing",
    "/pages/privacy-policy",
    "/pages/terms-conditions",
    // ----------------- courses ---------------
    "/course-management/add-new-course",
    "/course-management/all-courses",
    "/course-management/edit-course/[course-ID]",
    "/course-management/add-course-faq",
    "/course-management/all-course-faq",
    "/course-management/edit-course-faq/[course-id]",
    "/course-management/add-new-review",
    "/course-management/all-course-reviews",
    "/course-management/edit-course-review/[course_id]",
    // ------------------ Blog -----------------
    "/blog-management/add-new-blog",
    "/blog-management/all-blogs",
    "/blog-management/edit-blog/[blogID]",
    // ------------------ common section management -----------------
    "/section-management/for-corporate",
    "/section-management/job-assistance-program",
    "/section-management/job-program-support",
    "/section-management/key-features",
    "/section-management/live-free-demo",
    // ------------------ edit Seo management -----------------
    "/seo-management",
    "/seo-management/edit-seo/[pagetype]",
    // ------------------ Settings -----------------
    "/settings",
  ],
};
