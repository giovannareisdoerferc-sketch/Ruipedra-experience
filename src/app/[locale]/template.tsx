/** Re-mounted on every navigation: soft page entrance (opacity only). */
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="page-in">{children}</div>;
}
