import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { DepartmentHero } from "@/components/departments/DepartmentHero";
import { DepartmentGrid } from "@/components/departments/DepartmentGrid";

export const metadata: Metadata = {
  title: "Departments | IAESTE LC JECRC",
  description:
    "Explore the seven student-run departments powering IAESTE LC JECRC at JECRC University: HR, IT-DA, Incoming Exchange, Outgoing Exchange, Administration, PR, and CRA.",
};

export default function DepartmentsPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <DepartmentHero />
        <DepartmentGrid />
      </main>
      <Footer />
    </>
  );
}
