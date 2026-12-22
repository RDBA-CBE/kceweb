import Link from "next/link";
import {
  Landmark,
  BookOpen,
  GraduationCap,
  ShieldCheck,
  UserPlus,
  ArrowUpRight,
} from "lucide-react";
import "./QuickLinks.css";

const links = [
  {
    icon: Landmark,
    label: "Vidya Lakshmi Portal",
    sub: "Education Loans",
    href: "https://www.vidyalakshmi.co.in/Students/",
    accent: "#1e5aa8",
    bg: "#eef4fc",
  },
  {
    icon: BookOpen,
    label: "National Digital Library",
    sub: "E-Resources",
    href: "https://ndl.iitkgp.ac.in/",
    accent: "#0f766e",
    bg: "#ebf8f6",
  },
  {
    icon: GraduationCap,
    label: "Student Alumni",
    sub: "Connect & Network",
    href: "http://115.249.154.33/Alumni/",
    accent: "#c34f00",
    bg: "#fff3eb",
  },
  {
    icon: ShieldCheck,
    label: "Anti Ragging Committee",
    sub: "Student Safety",
    href: "/non-statutory/",
    accent: "#4f46e5",
    bg: "#f0effe",
  },
  {
    icon: UserPlus,
    label: "Admission Enquiries",
    sub: "Apply Now",
    href: "https://admission.kce.ac.in/",
    accent: "#be123c",
    bg: "#fff0f3",
  },
];

export default function QuickLinks() {
  return (
    <section className="quicklinks-section">
      <div className="quicklinks-inner">
        <div className="quicklinks-header">
          <h2>Quick Links</h2>
        </div>

        <div className="quicklinks">
          {links.map((item, i) => {
            const Icon = item.icon;
            return (
              <Link
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="quicklink"
                key={i}
                style={{
                  "--ql-accent": item.accent,
                  "--ql-bg": item.bg,
                }}
              >
                <span className="quicklink-arrow" aria-hidden="true">
                  <ArrowUpRight size={16} />
                </span>

                <div className="quicklink-icon-wrap">
                  <Icon size={26} strokeWidth={1.9} />
                </div>

                <div className="quicklink-text">
                  <p>{item.label}</p>
                  <span>{item.sub}</span>
                </div>

                <span className="quicklink-cta" aria-hidden="true">
                  Explore <ArrowUpRight size={14} />
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
