export const metadata = {
  title: "REVORG – Super Admin Portal",
  description: "Enterprise administration and corporate gifting management suite for REVORG.",
};

export default function RootAdminLayout({ children }) {
  return (
    <div className="min-h-screen bg-[#F8F3E9] text-[#17251B] antialiased">
      {children}
    </div>
  );
}
